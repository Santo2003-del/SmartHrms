// Backend/controllers/companyController.js
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const Company = require('../models/Company');
const User = require('../models/User');
const Expense = require('../models/Expense');
const Ticket = require('../models/Ticket');
const Inquiry = require('../models/Inquiry');
const sendEmail = require('../utils/sendEmail');
const { invalidateCompanyCache } = require('../middleware/authMiddleware');

/* ---------------- Helpers ---------------- */
const isHrRole = (role) => ['Admin', 'CompanyAdmin', 'SuperAdmin'].includes(role);

const safeJsonParse = (val, fallback = null) => {
  if (val == null) return fallback;
  if (typeof val === 'object') return val;
  if (typeof val !== 'string') return fallback;
  const t = val.trim();
  if (!t) return fallback;
  try { return JSON.parse(t); } catch { return fallback; }
};

const clampStr = (s, max = 300) => {
  if (s == null) return '';
  const t = String(s);
  return t.length > max ? t.slice(0, max) : t;
};

const guardTenant = (req, companyId) => {
  if (req.user?.role === 'SuperAdmin') return true;
  if (!req.user?.companyId) return false;
  return String(req.user.companyId) === String(companyId);
};

/* ================= 1) GET COMPANY DASHBOARD / PROFILE ================= */
const getCompanyProfile = async (req, res) => {
  try {
    if (!isHrRole(req.user?.role)) return res.status(403).json({ message: 'HR Access Required' });

    const companyId = req.user.role === 'SuperAdmin'
      ? (req.query.companyId || req.body.companyId || null)
      : req.user.companyId;

    if (!companyId) return res.status(404).json({ message: "Company not linked." });

    const company = await Company.findById(companyId).lean();
    if (!company) return res.status(404).json({ message: "Company not found" });

    if (!guardTenant(req, companyId)) {
      return res.status(403).json({ message: "Access denied" });
    }

    // Date range for current month
    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const endOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0, 23, 59, 59);

    // ✅ Parallel queries for speed
    const [
      employees,
      hrs,
      totalEmployees,
      totalHRs,
      activeEmployees,
      recentExpenses,
      monthlyExpenseAgg
    ] = await Promise.all([
      User.find({ companyId, role: 'Employee', status: 'Active', isDeleted: { $ne: true } })
        .select('-password -faceDescriptor -faceDescriptorVec')
        .sort({ createdAt: -1 })
        .limit(5)
        .lean(),

      User.find({ companyId, role: 'Admin', status: 'Active', isDeleted: { $ne: true } })
        .select('-password -faceDescriptor -faceDescriptorVec')
        .sort({ createdAt: -1 })
        .limit(10)
        .lean(),

      User.countDocuments({ companyId, role: 'Employee', isDeleted: { $ne: true } }),
      User.countDocuments({ companyId, role: 'Admin', isDeleted: { $ne: true } }),

      // Fetch all active employees to calculate total salary via DB aggregation (scales to thousands of staff)
      User.aggregate([
        {
          $match: {
            companyId: new mongoose.Types.ObjectId(String(companyId)),
            role: 'Employee',
            status: 'Active',
            isDeleted: { $ne: true }
          }
        },
        {
          $group: {
            _id: null,
            totalSalary: {
              $sum: { $ifNull: ['$basicSalary', { $ifNull: ['$salary', 0] }] }
            }
          }
        }
      ]),

      // Fetch recent custom expenses for UI list
      Expense.find({ companyId }).sort({ date: -1 }).limit(20).lean(),

      // Aggregate Total Expenses for Current Month
      Expense.aggregate([
        {
          $match: {
            companyId: new mongoose.Types.ObjectId(String(companyId)),
            date: { $gte: startOfMonth, $lte: endOfMonth }
          }
        },
        { $group: { _id: null, total: { $sum: "$amount" } } }
      ])
    ]);

    const totalSalaryExpense = activeEmployees?.[0]?.totalSalary || 0;

    // Use aggregated result for accuracy
    const totalCustomExpense = monthlyExpenseAgg[0]?.total || 0;

    res.status(200).json({
      company,
      employees,
      hrs,
      customExpenses: recentExpenses,
      stats: {
        totalEmployees,
        totalHRs,
        totalSalaryExpense,
        totalCustomExpense,
        overallExpenditure: totalSalaryExpense + totalCustomExpense
      }
    });
  } catch (error) {
    console.error("getCompanyProfile error:", error);
    res.status(500).json({ message: "Server Error" });
  }
};

/* ================= 2) UPDATE COMPANY PROFILE / SETTINGS ================= */
const updateCompanyProfile = async (req, res) => {
  try {
    if (!isHrRole(req.user?.role)) return res.status(403).json({ message: 'HR Access Required' });

    const companyId = req.user.role === 'SuperAdmin'
      ? (req.query.companyId || req.body.companyId || null)
      : req.user.companyId;

    if (!companyId) return res.status(400).json({ message: "Company ID missing" });

    if (!guardTenant(req, companyId)) {
      return res.status(403).json({ message: "Access denied" });
    }

    const updates = { ...(req.body || {}) };

    // ✅ file upload (logo & signature)
    if (req.file) {
      updates.logo = `uploads/images/${req.file.filename}`;
    }
    if (req.files) {
      if (req.files.logo && req.files.logo[0]) {
        updates.logo = `uploads/images/${req.files.logo[0].filename}`;
      }
      if (req.files.signature && req.files.signature[0]) {
        if (!updates.salarySlipSettings || typeof updates.salarySlipSettings !== 'object') {
          updates.salarySlipSettings = typeof updates.salarySlipSettings === 'string'
            ? safeJsonParse(updates.salarySlipSettings, {})
            : {};
        }
        updates.salarySlipSettings.signature = `uploads/images/${req.files.signature[0].filename}`;
      }
    }

    // ✅ parse nested fields (when sent via FormData)
    if (typeof updates.location === 'string') updates.location = safeJsonParse(updates.location, {});
    if (typeof updates.officeTiming === 'string') updates.officeTiming = safeJsonParse(updates.officeTiming, {});
    if (typeof updates.attendancePolicy === 'string') updates.attendancePolicy = safeJsonParse(updates.attendancePolicy, {});
    if (typeof updates.salarySlipSettings === 'string') updates.salarySlipSettings = safeJsonParse(updates.salarySlipSettings, {});

    if (updates.salarySlipSettings && typeof updates.salarySlipSettings === 'object') {
      // Never duplicate company.logo or allow inline base64 strings inside DB
      delete updates.salarySlipSettings.logo;
      const sig = updates.salarySlipSettings.signature;
      if (typeof sig === 'string' && (/^data:/i.test(sig.trim()) || sig.length > 350)) {
        delete updates.salarySlipSettings.signature;
      }
    }

    // Never allow inline base64 data URIs or oversized strings in Company.logo
    if (typeof updates.logo === 'string' && (/^data:/i.test(updates.logo.trim()) || updates.logo.length > 350)) {
      delete updates.logo;
    }

    // 🔒 Security: explicit allowlist (block subscription/plan/status/hrLimit mass assignment)
    const allowedTopLevel = [
      'name',
      'logo',
      'location',
      'officeTiming',
      'attendancePolicy',
      'salarySlipSettings'
    ];
    for (const key of Object.keys(updates)) {
      if (!allowedTopLevel.includes(key)) {
        delete updates[key];
      }
    }

    // ✅ sanitize officeTiming
    if (updates.officeTiming && typeof updates.officeTiming === 'object') {
      const ot = updates.officeTiming;
      if (ot.startTime) ot.startTime = String(ot.startTime).slice(0, 5);
      if (ot.endTime) ot.endTime = String(ot.endTime).slice(0, 5);

      // allow any IANA timezone string (no hard enum here)
      if (ot.timeZone) ot.timeZone = String(ot.timeZone).trim();

      if (ot.workingHours != null) {
        const wh = Number(ot.workingHours);
        ot.workingHours = Number.isFinite(wh) && wh > 0 ? wh : 9;
      }
      updates.officeTiming = ot;
    }

    // ✅ sanitize location
    if (updates.location && typeof updates.location === 'object') {
      const loc = updates.location;
      if (loc.address != null) loc.address = clampStr(loc.address, 300);
      if (loc.lat != null) loc.lat = Number(loc.lat);
      if (loc.lng != null) loc.lng = Number(loc.lng);

      // radius (meters) can only be updated by SuperAdmin ideally,
      // but we allow company owner too if you want - here we block unless SuperAdmin
      if (loc.radius != null && req.user.role !== 'SuperAdmin') {
        delete loc.radius; // keep safe
      } else if (loc.radius != null) {
        const r = Number(loc.radius);
        loc.radius = Number.isFinite(r) && r >= 100 ? r : 3000;
      }
      updates.location = loc;
    }

    // ✅ sanitize attendancePolicy
    if (updates.attendancePolicy && typeof updates.attendancePolicy === 'object') {
      const p = updates.attendancePolicy;

      if (typeof p.requireGps === 'boolean') { /* ok */ }
      if (typeof p.requireFace === 'boolean') { /* ok */ }

      // allowedMethods sanitize
      if (Array.isArray(p.allowedMethods)) {
        const allowed = ['GPS_FACE', 'FACE_ONLY', 'MANUAL_PUNCH', 'QR_FACE', 'WIFI_FACE', 'IP_FACE', 'MANUAL_HR'];
        p.allowedMethods = p.allowedMethods.filter((m) => allowed.includes(m));
        if (!p.allowedMethods.length) p.allowedMethods = ['FACE_ONLY', 'MANUAL_HR'];
      }

      // If requireFace is specifically toggled
      if (typeof p.requireFace === 'boolean') {
        if (!p.requireFace && !p.allowedMethods?.includes('MANUAL_PUNCH')) {
          p.allowedMethods = [...(p.allowedMethods || []), 'MANUAL_PUNCH'];
        }
      }

      if (typeof p.qrSecret === 'string') p.qrSecret = p.qrSecret.trim();
      if (Array.isArray(p.allowedWifiSSIDs)) p.allowedWifiSSIDs = p.allowedWifiSSIDs.map(String).slice(0, 50);
      if (Array.isArray(p.allowedIpRanges)) p.allowedIpRanges = p.allowedIpRanges.map(String).slice(0, 50);
      if (typeof p.requireDeviceBinding === 'boolean') { /* ok */ }

      updates.attendancePolicy = p;
    }

    const company = await Company.findByIdAndUpdate(companyId, updates, { new: true });
    invalidateCompanyCache(companyId);
    res.status(200).json({ message: "Profile & Settings Updated ✅", company });
  } catch (error) {
    console.error("updateCompanyProfile error:", error);
    res.status(500).json({ message: "Update Failed" });
  }
};

/* ================= 3) REGISTER HR (LIMIT SAFE) ================= */
const registerHR = async (req, res) => {
  try {
    if (!isHrRole(req.user?.role)) return res.status(403).json({ message: 'HR Access Required' });

    const companyId = req.user.companyId;
    if (!companyId) return res.status(400).json({ message: "Company missing" });

    const { name, email, mobile, password, designation } = req.body || {};
    if (!name || !email || !password) return res.status(400).json({ message: "name, email, password required" });

    const company = await Company.findById(companyId);
    if (!company) return res.status(404).json({ message: "Company not found" });

    // Check current HR count
    const currentHRs = await User.countDocuments({ companyId, role: 'Admin', isDeleted: { $ne: true } });

    if (company.maxHrAdmins && currentHRs >= company.maxHrAdmins) {
      return res.status(400).json({ message: `HR Limit Reached (${company.maxHrAdmins}). Request upgrade from Dashboard.` });
    }

    const existing = await User.findOne({ email: String(email).toLowerCase().trim() });
    if (existing) return res.status(409).json({ message: "User email already exists" });

    await User.create({
      name: String(name).trim(),
      email: String(email).toLowerCase().trim(),
      mobile: mobile ? String(mobile).trim() : "0000000000",
      password: String(password),
      role: 'Admin',
      companyId,
      designation: designation ? String(designation) : "HR Manager",
      status: 'Active',
      isApproved: true,
      createdBy: req.user._id
    });

    res.status(201).json({ message: "HR Created Successfully ✅" });
  } catch (error) {
    console.error("registerHR error:", error);
    res.status(500).json({ message: "Error creating HR" });
  }
};

/* ================= 4) REQUEST HR LIMIT UPGRADE ================= */
const requestHrLimit = async (req, res) => {
  try {
    if (!isHrRole(req.user?.role)) return res.status(403).json({ message: 'HR Access Required' });
    const companyId = req.user.companyId;
    if (!companyId) return res.status(400).json({ message: "Company missing" });

    const company = await Company.findById(companyId);
    if (!company) return res.status(404).json({ message: "Company not found" });

    // 1. Create a Support Ticket for Super Admin
    const ticketId = `TKT-${Date.now()}`;
    await Ticket.create({
      ticketId,
      companyName: company.name,
      contactPerson: req.user.name,
      email: company.email,
      issueType: 'HR_LIMIT_INCREASE',
      description: `Request for HR limit increase from ${company.name}. Current limit: ${company.maxHrAdmins || 0}`,
      status: 'Open'
    });

    // 2. Send email to Super Admin (if SMTP configured)
    const adminEmail = process.env.SUPER_ADMIN_EMAIL || 'support@smarthrms.com';
    await sendEmail({
      email: adminEmail,
      subject: `HR Limit Increase Request: ${company.name}`,
      message: `Company ${company.name} has requested an HR limit increase.\n\nCompany Email: ${company.email}\nCurrent Limit: ${company.maxHrAdmins || 0}\n\nPlease review this on your Super Admin panel.`
    });

    // 3. Mark the company request as pending
    await Company.findByIdAndUpdate(companyId, { hrLimitRequest: 'Pending' });

    res.json({ message: "Request sent to Super Admin. Ticket created and Email sent ✅" });
  } catch (e) {
    console.error("requestHrLimit error:", e);
    res.status(500).json({ message: "Request Failed" });
  }
};

/* ================= 4.1) ADD CUSTOM EXPENSE ================= */
const addExpense = async (req, res) => {
  try {
    if (!isHrRole(req.user?.role)) return res.status(403).json({ message: 'HR Access Required' });
    const companyId = req.user.companyId;
    if (!companyId) return res.status(400).json({ message: "Company missing" });

    const { title, amount, category, date, description } = req.body;
    if (!title || !amount) return res.status(400).json({ message: "Title and Amount are required" });

    const newExpense = await Expense.create({
      companyId,
      title,
      amount: Number(amount),
      category: category || 'General',
      date: date || new Date(),
      description
    });

    res.status(201).json({ message: "Expense added successfully ✅", expense: newExpense });
  } catch (e) {
    console.error("addExpense error:", e);
    res.status(500).json({ message: "Failed to add expense" });
  }
};

/* ================= 5) GET ALL EMPLOYEES (Company Admin) ================= */
const getAllEmployees = async (req, res) => {
  try {
    if (!isHrRole(req.user?.role)) return res.status(403).json({ message: 'HR Access Required' });

    const companyId = req.user.role === 'SuperAdmin'
      ? (req.query.companyId || req.body.companyId || null)
      : req.user.companyId;

    if (!companyId) return res.status(400).json({ message: "Company missing" });
    if (!guardTenant(req, companyId)) return res.status(403).json({ message: "Access denied" });

    const employees = await User.find({ companyId, role: 'Employee', isDeleted: { $ne: true } })
      .select('-password -faceDescriptor -faceDescriptorVec')
      .sort({ createdAt: -1 })
      .limit(500)
      .lean();

    res.json(employees);
  } catch (e) {
    console.error("getAllEmployees error:", e);
    res.status(500).json({ message: "Fetch Failed" });
  }
};

/* ================= 6) GET ALL HRs (Company wise) ================= */
const getCompanyHRs = async (req, res) => {
  try {
    if (!isHrRole(req.user?.role)) return res.status(403).json({ message: 'HR Access Required' });

    const companyId = req.user.role === 'SuperAdmin'
      ? (req.query.companyId || req.body.companyId || null)
      : req.user.companyId;

    if (!companyId) return res.status(400).json({ message: "Company missing" });
    if (!guardTenant(req, companyId)) return res.status(403).json({ message: "Access denied" });

    const hrs = await User.find({ companyId, role: 'Admin', isDeleted: { $ne: true } })
      .select('-password -faceDescriptor -faceDescriptorVec')
      .sort({ createdAt: -1 })
      .limit(200)
      .lean();

    res.json(hrs);
  } catch (e) {
    console.error("getCompanyHRs error:", e);
    res.status(500).json({ message: "Fetch Failed" });
  }
};

/* ================= 7) UPDATE USER (HR/Employee) + optional password reset ================= */
const updateCompanyUser = async (req, res) => {
  try {
    if (!isHrRole(req.user?.role)) return res.status(403).json({ message: 'HR Access Required' });

    const { userId } = req.params;
    const { name, email, mobile, password, designation } = req.body || {};

    const userToCheck = await User.findById(userId);
    if (!userToCheck || userToCheck.isDeleted) return res.status(404).json({ message: "User not found" });

    if (!guardTenant(req, userToCheck.companyId)) {
      return res.status(403).json({ message: "Access denied" });
    }

    // Security: HR (Admin) cannot modify or reset passwords of CompanyAdmin / SuperAdmin
    if (
      req.user.role !== 'SuperAdmin' &&
      req.user.role !== 'CompanyAdmin' &&
      ['CompanyAdmin', 'SuperAdmin'].includes(userToCheck.role)
    ) {
      return res.status(403).json({ message: "Only SuperAdmin or Owner can modify this account" });
    }

    if (name) userToCheck.name = String(name).trim();
    if (email) userToCheck.email = String(email).toLowerCase().trim();
    if (mobile) userToCheck.mobile = String(mobile).trim();
    if (designation) userToCheck.designation = String(designation).trim();

    // Password reset (optional)
    if (password && String(password).trim().length >= 6) {
      userToCheck.password = String(password);
      userToCheck.passwordChangedAt = new Date();
    }

    await userToCheck.save();

    res.json({
      message: "User details updated successfully",
      user: userToCheck.toJSON()
    });
  } catch (error) {
    console.error("updateCompanyUser error:", error);
    res.status(500).json({ message: "Update Failed" });
  }
};

const approveEmployee = async (req, res) => {
  try {
    const { employeeId } = req.body;
    if (!employeeId) return res.status(400).json({ message: "Employee ID required" });

    // Validate HR access
    const actorCompanyId = req.user.role === 'SuperAdmin' ? null : req.user.companyId;

    const user = await User.findById(employeeId);
    if (!user) return res.status(404).json({ message: "User not found" });

    // Ensure within same company (unless SuperAdmin)
    if (actorCompanyId && String(user.companyId) !== String(actorCompanyId)) {
      return res.status(403).json({ message: "Unauthorized access to this employee" });
    }

    user.status = 'Active';
    user.isApproved = true;
    await user.save();

    res.json({ message: "Employee approved successfully", user });
  } catch (error) {
    console.error("approveEmployee error:", error);
    res.status(500).json({ message: "Approval Failed" });
  }
};

const requestRenewal = async (req, res) => {
  try {
    const companyId = req.user.companyId;
    const { plan, paymentRef, notes } = req.body || {};

    if (!companyId) return res.status(400).json({ message: "Company ID required" });
    if (!plan) return res.status(400).json({ message: "Plan is required" });

    const company = await Company.findById(companyId);
    if (!company) return res.status(404).json({ message: "Company not found" });

    const owner = await User.findOne({ companyId, role: 'CompanyAdmin' });
    const cleanRef = paymentRef ? clampStr(paymentRef, 120) : '';
    const nextStatus = cleanRef ? 'Payment Under Verification' : 'Renewal Requested';

    // Check if there is already a pending renewal inquiry
    let inq = await Inquiry.findOne({
      companyId,
      status: { $in: ['Renewal Requested', 'Payment Requested', 'Payment Under Verification'] }
    });

    if (!inq) {
      inq = new Inquiry({
        companyName: company.name,
        contactPerson: owner ? owner.name : 'Owner',
        email: company.email,
        mobile: owner ? owner.mobile : '0000000000',
        companyId: company._id,
        plan: clampStr(plan, 60),
        paymentRef: cleanRef || undefined,
        notes: clampStr(notes || 'Offline renewal request', 500),
        status: nextStatus
      });
      await inq.save();
    } else {
      inq.plan = clampStr(plan, 60);
      if (cleanRef) inq.paymentRef = cleanRef;
      if (notes) inq.notes = clampStr(notes, 500);
      inq.status = nextStatus;
      await inq.save();
    }

    res.json({
      message: cleanRef
        ? "Offline payment reference submitted. Awaiting SuperAdmin confirmation."
        : "Renewal request submitted. Complete offline payment so SuperAdmin can activate your plan.",
      status: nextStatus
    });
  } catch (err) {
    console.error("requestRenewal error:", err);
    res.status(500).json({ message: "Failed to submit renewal request" });
  }
};

const changeOwnPassword = async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body || {};
    const cur = String(currentPassword || '');
    const nextPwd = String(newPassword || '');

    if (!cur || !nextPwd) {
      return res.status(400).json({ message: 'Current password and new password are required.' });
    }
    if (nextPwd.length < 6) {
      return res.status(400).json({ message: 'New password must be at least 6 characters long.' });
    }
    if (cur === nextPwd) {
      return res.status(400).json({ message: 'New password must be different from your current password.' });
    }

    const user = await User.findById(req.user._id);
    if (!user || user.isDeleted) {
      return res.status(404).json({ message: 'User account not found.' });
    }

    const isMatch = await bcrypt.compare(cur, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: 'Current password is incorrect.' });
    }

    user.password = nextPwd;
    user.passwordChangedAt = new Date();
    await user.save();

    const freshToken = jwt.sign(
      { id: user._id, role: user.role, companyId: user.companyId || null },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES || '7d' }
    );

    return res.json({
      message: 'Password updated successfully ✅',
      token: freshToken
    });
  } catch (err) {
    console.error('changeOwnPassword error:', err);
    return res.status(500).json({ message: 'Failed to update password' });
  }
};

module.exports = {
  getCompanyProfile,
  updateCompanyProfile,
  registerHR,
  requestHrLimit,
  getAllEmployees,
  getCompanyHRs,
  updateCompanyUser,
  approveEmployee,
  addExpense,
  requestRenewal,
  changeOwnPassword
};
