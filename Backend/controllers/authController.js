const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const crypto = require('crypto');
const path = require('path');
const mongoose = require('mongoose');

const User = require('../models/User');
const Company = require('../models/Company');
const Inquiry = require('../models/Inquiry');
const { getPlanDurationDays, computeExpiryDate } = require('../utils/subscriptionHelper');
const { invalidateCompanyCache } = require('../middleware/authMiddleware');

/* ================= JWT HELPER ================= */
const generateToken = (payload) => {
  return jwt.sign(payload, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES || '7d'
  });
};

const normalizeEmail = (email) => String(email || '').trim().toLowerCase();

const parseDescriptorToFloat32 = (raw) => {
  if (!raw) return null;
  let arr = raw;
  try {
    if (Array.isArray(raw)) arr = raw;
    else if (typeof raw === 'string') {
      const t = raw.trim();
      arr = t.startsWith('[') ? JSON.parse(t) : t.split(',').map(Number);
    }
  } catch {
    return null;
  }
  if (!Array.isArray(arr) || arr.length < 32) return null;
  const f = new Float32Array(arr.map(Number));
  return f;
};

const float32ToBuffer = (f32) => {
  if (!f32 || !(f32 instanceof Float32Array) || f32.length === 0) return null;
  return Buffer.from(f32.buffer.slice(0));
};

const relUploadPath = (absPath) => {
  // convert absolute path to relative URL-like path
  const rel = path.relative(process.cwd(), absPath).split(path.sep).join('/');
  return rel;
};

/* ================= 1) LOGIN USER ================= */
const loginUser = async (req, res) => {
  try {
    if (!process.env.JWT_SECRET) {
      return res.status(500).json({ message: 'Server misconfigured: JWT_SECRET missing' });
    }

    const { email, password } = req.body || {};
    const e = normalizeEmail(email);

    if (!e || !password) {
      return res.status(400).json({ message: 'Email and password required' });
    }

    const user = await User.findOne({ email: e });
    if (!user || user.isDeleted) {
      // ✅ Check Inquiry collection for pending/rejected status
      const inquiry = await Inquiry.findOne({ email: e });
      if (inquiry) {
        const isMatch = await bcrypt.compare(password, inquiry.password);
        if (isMatch) {
          if (inquiry.status === 'Pending') {
            return res.status(403).json({ message: 'Your request is under review. Our team will verify your details and approve your access soon.' });
          } else if (inquiry.status === 'Rejected') {
            return res.status(403).json({ message: 'Your inquiry has been rejected. Please contact support.' });
          }
        }
      }

      return res.status(401).json({ message: 'User not found with this email' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid Credentials (Password Incorrect)' });
    }

    // SaaS active & subscription check (keep tenant data preserved when blocked/expired)
    if (user.role !== 'SuperAdmin' && user.companyId) {
      const company = await Company.findById(user.companyId);
      if (!company || company.status !== 'Active' || company.subscriptionStatus === 'Suspended') {
        return res.status(403).json({
          errorType: 'COMPANY_BLOCKED',
          message: 'Access Blocked: Your company account is suspended or deactivated. Contact SuperAdmin.'
        });
      }

      if (company.subscriptionExpiry && new Date() > new Date(company.subscriptionExpiry)) {
        if (company.subscriptionStatus === 'Active') {
          await Company.updateOne(
            { _id: company._id, subscriptionStatus: 'Active' },
            { $set: { subscriptionStatus: 'Expired' } }
          );
          await Inquiry.updateMany(
            { companyId: company._id, status: 'Active' },
            { $set: { status: 'Expired' } }
          );
          invalidateCompanyCache(company._id);
        }
        return res.status(403).json({
          errorType: 'SUBSCRIPTION_REQUIRED',
          message: 'Your 15-Day Free Trial / Subscription has expired. Contact SuperAdmin to approve & reactivate your account.'
        });
      }

      if (company.subscriptionStatus !== 'Active') {
        return res.status(403).json({
          errorType: 'SUBSCRIPTION_REQUIRED',
          message: 'Subscription inactive or expired. Contact SuperAdmin to approve & reactivate your account.'
        });
      }
    }

    const token = generateToken({
      id: user._id,
      role: user.role,
      companyId: user.companyId || null
    });

    res.status(200).json({
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        companyId: user.companyId,
        status: user.status,
        designation: user.designation,
        profileImage: user.profileImage,
        isWfhActive: user.isWfhActive
      },
      token
    });
  } catch (err) {
    res.status(500).json({ message: 'Login failed due to server error' });
  }
};

/* ================= 2) SUPER ADMIN LOGIN (ENV ONLY) ================= */
const superAdminLogin = async (req, res) => {
  try {
    if (!process.env.JWT_SECRET) {
      return res.status(500).json({ message: 'Server misconfigured: JWT_SECRET missing' });
    }

    const { email, password } = req.body || {};

    const envEmail = process.env.SUPER_ADMIN_EMAIL;
    const envPass = process.env.SUPER_ADMIN_PASSWORD;

    if (!envEmail || !envPass) {
      return res.status(500).json({ message: 'Super Admin not configured on server.' });
    }

    // ✅ Timing-safe comparison to prevent timing attacks
    const emailMatch = email && envEmail
      ? crypto.timingSafeEqual(
        Buffer.from(String(email).padEnd(256)),
        Buffer.from(String(envEmail).padEnd(256))
      )
      : false;

    const passMatch = password && envPass
      ? crypto.timingSafeEqual(
        Buffer.from(String(password).padEnd(256)),
        Buffer.from(String(envPass).padEnd(256))
      )
      : false;

    if (!emailMatch || !passMatch) {
      return res.status(401).json({ message: 'Invalid Super Admin credentials' });
    }

    const token = generateToken({
      role: 'SuperAdmin',
      isRoot: true,
      id: 'super_admin_root_id'
    });

    res.json({
      user: { role: 'SuperAdmin', email: envEmail, name: 'System Root' },
      token
    });
  } catch {
    res.status(500).json({ message: 'Super Admin login failed' });
  }
};

/* ================= 3) EMPLOYEE REGISTRATION (PUBLIC) ================= */
const registerEmployee = async (req, res) => {
  try {
    const { name, email, mobile, password, designation, companyId, faceDescriptor } = req.body || {};
    const e = normalizeEmail(email);

    if (req.fileValidationError) {
      return res.status(400).json({ message: req.fileValidationError });
    }

    if (!name || !e || !password || !companyId) {
      return res.status(400).json({ message: 'Name, email, password, companyId required' });
    }

    // ✅ Validate ObjectId format to prevent NoSQL injection
    if (!mongoose.Types.ObjectId.isValid(companyId)) {
      return res.status(400).json({ message: 'Invalid Company ID format.' });
    }

    const company = await Company.findById(companyId);
    if (!company) return res.status(400).json({ message: 'Invalid Company ID. Please select a valid company.' });
    if (company.status !== 'Active') return res.status(403).json({ message: 'Registration not allowed. Company is inactive.' });

    // global unique email (current system)
    const userExists = await User.findOne({ email: e });
    if (userExists) return res.status(400).json({ message: 'User already exists with this email.' });

    // profile image path (never store inline base64 in MongoDB)
    let imagePath = '';
    if (req.file?.path) {
      imagePath = relUploadPath(req.file.path);
    }

    const f32 = parseDescriptorToFloat32(faceDescriptor);
    const vecBuf = float32ToBuffer(f32);

    const user = await User.create({
      name: String(name).trim(),
      email: e,
      mobile: mobile || '0000000000',
      password,
      designation: designation || 'Staff',
      companyId,
      role: 'Employee',
      status: 'Pending',
      isApproved: false,
      profileImage: imagePath,
      // Store compact 512-byte Buffer instead of duplicating ~2.6KB JSON text
      faceDescriptor: vecBuf ? '[]' : (faceDescriptor || '[]'),
      faceDescriptorVec: vecBuf
    });

    res.status(201).json({
      message: 'Registration successful! You can login now, but salary calculation starts after HR approval.',
      userId: user._id
    });
  } catch (error) {
    res.status(500).json({ message: 'Server Error during registration' });
  }
};

/* ================= 4) PUBLIC: GET ACTIVE COMPANIES ================= */
const getActiveCompanies = async (req, res) => {
  try {
    const companies = await Company.find({ status: 'Active' }).select('_id name attendancePolicy');
    res.json(companies);
  } catch {
    res.status(500).json({ message: 'Failed to load companies' });
  }
};

/* ================= HR ONLY middleware (kept) ================= */
const hrOnly = (req, res, next) => {
  if (req.user && (req.user.role === 'Admin' || req.user.role === 'CompanyAdmin' || req.user.role === 'SuperAdmin')) {
    return next();
  }
  return res.status(403).json({ message: 'HR Access Required' });
};

/* ================= 5) SUBMIT INQUIRY (radius + officeTiming + timezone) =================
   ✅ Fixes:
   - handles duplicate email (11000) -> 409
   - handles validation error -> 400
   - supports officeTiming as string JSON OR object
   - supports old fields AND new fields (officeStartTime/officeEndTime)
   - avoids spreading req.body into DB (prevents unexpected fields)
*/
const submitInquiry = async (req, res) => {
  try {
    const body = req.body || {};

    // Required fields (keep schema aligned)
    const companyName = String(body.companyName || '').trim();
    const contactPerson = String(body.contactPerson || '').trim();
    const email = normalizeEmail(body.email);
    const mobile = String(body.mobile || '').trim();
    const address = String(body.address || '').trim();

    // lat/lng are optional — default to 0 if not provided (admin will update later via dashboard)
    const latRaw = Number.parseFloat(body.lat);
    const lngRaw = Number.parseFloat(body.lng);
    const lat = Number.isFinite(latRaw) ? latRaw : 0;
    const lng = Number.isFinite(lngRaw) ? lngRaw : 0;

    if (!companyName || !contactPerson || !email || !mobile) {
      return res.status(400).json({ message: 'Please fill all required fields (Company Name, Contact Person, Email, Mobile).' });
    }

    const rawPassword = String(body.password || '');
    if (!rawPassword || rawPassword.length < 6) {
      return res.status(400).json({ message: 'Password is required (minimum 6 characters).' });
    }

    const requestedPlan = String(body.plan || 'Free Trial').trim().slice(0, 60) || 'Free Trial';
    const isFreeTrial = requestedPlan.toLowerCase().includes('trial');

    const [existingCompany, existingUser, existingInquiry] = await Promise.all([
      Company.findOne({ email }).select('_id').lean(),
      User.findOne({ email }).select('_id').lean(),
      Inquiry.findOne({ email }).select('_id').lean()
    ]);

    if (existingCompany || existingUser || existingInquiry) {
      return res.status(409).json({ message: 'An organization or user with this email already exists.' });
    }

    // radius validation (keep old logic but safe)
    let radius = body.radius !== undefined ? Number(body.radius) : 3000;
    if (!Number.isFinite(radius)) radius = 3000;
    radius = Math.max(100, Math.min(radius, 50000));

    // officeTiming may come as JSON string (FormData) OR object
    let officeTiming = body.officeTiming;

    if (typeof officeTiming === 'string') {
      try { officeTiming = JSON.parse(officeTiming); } catch { officeTiming = undefined; }
    }

    // Backward support: accept separate fields (old/new UI)
    // - old: startTime/endTime/timeZone
    // - new: officeStartTime/officeEndTime/timeZone
    if (!officeTiming) {
      const startTime = body.startTime || body.officeStartTime;
      const endTime = body.endTime || body.officeEndTime;
      const timeZone = body.timeZone;

      if (startTime || endTime || timeZone) {
        officeTiming = {
          startTime: startTime || '09:30',
          endTime: endTime || '18:30',
          workingHours: Number(body.workingHours) || 9,
          timeZone: timeZone || 'Asia/Kolkata'
        };
      }
    }

    // Free Trial activates immediately without SuperAdmin approval; paid plans await offline payment review
    if (isFreeTrial) {
      const { start, expiry, days } = computeExpiryDate(getPlanDurationDays('Free Trial'));

      const companyDoc = await Company.create({
        name: companyName,
        email,
        location: {
          address: address || 'N/A',
          lat,
          lng,
          radius
        },
        officeTiming: officeTiming && typeof officeTiming === 'object' ? officeTiming : undefined,
        status: 'Active',
        subscriptionPlan: 'Free Trial',
        subscriptionStatus: 'Active',
        subscriptionStart: start,
        subscriptionExpiry: expiry,
        paymentStatus: 'None'
      });

      const ownerUser = new User({
        name: contactPerson,
        email,
        mobile,
        password: rawPassword,
        role: 'CompanyAdmin',
        designation: 'Owner',
        status: 'Active',
        isApproved: true,
        approvedAt: new Date(),
        companyId: companyDoc._id
      });
      await ownerUser.save();

      const inquiry = await Inquiry.create({
        companyName,
        contactPerson,
        email,
        mobile,
        address,
        city: String(body.city || '').trim(),
        state: String(body.state || '').trim(),
        industryType: String(body.industryType || '').trim(),
        employeeCount: String(body.employeeCount || '').trim(),
        website: String(body.website || '').trim(),
        gstin: String(body.gstin || '').trim(),
        lat,
        lng,
        radius,
        officeTiming: officeTiming && typeof officeTiming === 'object' ? officeTiming : undefined,
        plan: 'Free Trial',
        message: String(body.message || '').trim(),
        companyId: companyDoc._id,
        status: 'Active'
      });

      // Notify company admin & SuperAdmin (non-blocking)
      try {
        const sendEmail = require('../utils/sendEmail');
        const loginUrl = `${process.env.FRONTEND_URL || 'http://localhost:3000'}/company-login`;
        await sendEmail({
          email,
          subject: 'Your 15-Day Free Trial is Active - SmartHRMS',
          message: `Dear ${contactPerson},\n\nYour SmartHRMS 15-Day Free Trial workspace for ${companyName} is now active!\n\nLogin URL: ${loginUrl}\nEmail: ${email}\nPassword: (Use the password you created during registration)\nValid for: ${days} days (until ${expiry.toDateString()})\n\nRegards,\nSmartHRMS Team`
        }).catch(() => {});

        if (process.env.SUPER_ADMIN_EMAIL) {
          await sendEmail({
            email: process.env.SUPER_ADMIN_EMAIL,
            subject: `New 15-Day Free Trial Activated - ${companyName}`,
            message: `${companyName} (${email}) activated a 15-Day Free Trial automatically until ${expiry.toDateString()}.`
          }).catch(() => {});
        }
      } catch {}

      return res.status(201).json({
        autoActivated: true,
        message: '15-Day Free Trial activated! Log in now with your email and password.',
        companyId: companyDoc._id,
        inquiryId: inquiry._id,
        subscriptionExpiry: expiry
      });
    }

    // Paid Plans: queue for SuperAdmin offline confirmation using partner-submitted password
    const payload = {
      companyName,
      contactPerson,
      email,
      mobile,
      address,
      city: String(body.city || '').trim(),
      state: String(body.state || '').trim(),
      industryType: String(body.industryType || '').trim(),
      employeeCount: String(body.employeeCount || '').trim(),
      website: String(body.website || '').trim(),
      gstin: String(body.gstin || '').trim(),
      lat,
      lng,
      radius,
      officeTiming: officeTiming && typeof officeTiming === 'object' ? officeTiming : undefined,
      plan: requestedPlan,
      message: String(body.message || '').trim(),
      status: 'Pending',
      password: await bcrypt.hash(rawPassword, 10)
    };

    const inquiry = await Inquiry.create(payload);

    // Send email notification to Super Admin (non-blocking - don't fail submission if email fails)
    try {
      const sendEmail = require('../utils/sendEmail');
      const emailBody = `A new company has submitted a Partner With Us inquiry.\n\n` +
        `Company: ${companyName}\n` +
        `Contact: ${contactPerson}\n` +
        `Email: ${email}\n` +
        `Mobile: ${mobile}\n` +
        `Address: ${address || 'Not provided'}\n` +
        `City: ${payload.city || 'N/A'}\n` +
        `Industry: ${payload.industryType || 'N/A'}\n` +
        `Employees: ${payload.employeeCount || 'N/A'}\n` +
        `Plan Requested: ${requestedPlan}\n` +
        `Message: ${body.message || 'None'}\n\n` +
        `Please login to Super Admin dashboard to review and approve:\n${process.env.FRONTEND_URL || 'http://localhost:3000'}/superadmin/dashboard`;

      const emailTargets = new Set([
        process.env.SUPER_ADMIN_EMAIL
      ].filter(Boolean));

      for (const target of emailTargets) {
        await sendEmail({
          email: target,
          subject: `New Partner Inquiry - ${companyName} (${requestedPlan})`,
          message: emailBody
        }).catch(e => console.error('Email send failed to', target, e));
      }
    } catch (emailErr) {
      console.error('Email notification error (non-fatal):', emailErr);
    }

    return res.status(201).json({
      autoActivated: false,
      message: 'Your request is under review. Once SuperAdmin confirms offline payment, you can log in with the email and password you set.',
      inquiryId: inquiry._id
    });
  } catch (err) {
    console.error('submitInquiry error:', err);

    // ✅ Duplicate email unique key
    if (err?.code === 11000) {
      return res.status(409).json({ message: 'This email already submitted an inquiry.' });
    }

    // ✅ Validation errors from schema
    if (err?.name === 'ValidationError') {
      return res.status(400).json({ message: err.message });
    }

    return res.status(500).json({ message: 'Submission Failed' });
  }
};

module.exports = {
  loginUser,
  hrOnly,
  superAdminLogin,
  registerEmployee,
  getActiveCompanies,
  submitInquiry
};
