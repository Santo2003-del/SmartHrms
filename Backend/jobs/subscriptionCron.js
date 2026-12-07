const cron = require('node-cron');
const Company = require('../models/Company');
const Inquiry = require('../models/Inquiry');
const User = require('../models/User');
const sendEmail = require('../utils/sendEmail');
const { invalidateCompanyCache } = require('../middleware/authMiddleware');

/**
 * Automatically lock expired trial/paid subscriptions so SuperAdmin must re-activate after offline payment.
 */
async function expireOverdueSubscriptions(now = new Date()) {
  const overdue = await Company.find({
    subscriptionStatus: 'Active',
    subscriptionExpiry: { $lt: now }
  })
    .select('_id')
    .lean();

  if (!overdue.length) return 0;

  const ids = overdue.map((c) => c._id);
  await Company.updateMany(
    { _id: { $in: ids }, subscriptionStatus: 'Active' },
    { $set: { subscriptionStatus: 'Expired' } }
  );

  await Inquiry.updateMany(
    { companyId: { $in: ids }, status: 'Active' },
    { $set: { status: 'Expired' } }
  );

  for (const id of ids) invalidateCompanyCache(id);
  return ids.length;
}

/**
 * Send expiry warning emails 7 days, 3 days, and 1 day before subscription end to BOTH company & owner emails.
 */
async function sendExpiryReminders(daysAhead, now = new Date()) {
  const targetDateStart = new Date(now);
  targetDateStart.setDate(targetDateStart.getDate() + daysAhead);
  targetDateStart.setHours(0, 0, 0, 0);

  const targetDateEnd = new Date(targetDateStart);
  targetDateEnd.setHours(23, 59, 59, 999);

  const expiringCompanies = await Company.find({
    subscriptionStatus: 'Active',
    subscriptionExpiry: {
      $gte: targetDateStart,
      $lte: targetDateEnd
    }
  })
    .select('_id name email subscriptionPlan subscriptionExpiry')
    .lean();

  if (!expiringCompanies.length) return 0;

  const companyIds = expiringCompanies.map((c) => c._id);
  const owners = await User.find({
    companyId: { $in: companyIds },
    role: 'CompanyAdmin',
    isDeleted: { $ne: true }
  })
    .select('companyId name email')
    .lean();

  const ownerByCompany = new Map(owners.map((o) => [String(o.companyId), o]));
  let sentCount = 0;

  await Promise.allSettled(
    expiringCompanies.map(async (company) => {
      const owner = ownerByCompany.get(String(company._id));
      const recipients = Array.from(
        new Set(
          [company.email, owner?.email]
            .map((e) => String(e || '').trim().toLowerCase())
            .filter(Boolean)
        )
      );
      if (!recipients.length) return;

      const recipientName = owner?.name || company.name || 'Partner';
      const expiryStr = new Date(company.subscriptionExpiry).toDateString();
      const planLabel = company.subscriptionPlan || 'Free Trial';

      const msg = `
Dear ${recipientName},

This is an automated reminder that your SmartHRMS ${planLabel} for ${company.name} will expire in ${daysAhead} day(s) on ${expiryStr}.

After expiration, workspace access will automatically pause until an offline renewal payment is confirmed and activated by the SmartHRMS SuperAdmin.

To renew without interruption, please submit your offline renewal request from your Company Dashboard.

Regards,
SmartHRMS Team
      `;

      for (const toEmail of recipients) {
        await sendEmail({
          email: toEmail,
          subject: `Action Required: SmartHRMS Subscription Expiring in ${daysAhead} Day(s)`,
          message: msg
        });
        sentCount += 1;
      }
    })
  );

  return sentCount;
}

const startSubscriptionCron = () => {
  // Enforce automatic expiry every hour
  cron.schedule('0 * * * *', async () => {
    try {
      const expiredCount = await expireOverdueSubscriptions();
      if (expiredCount > 0) {
        console.log(`[SubscriptionCron] Automatically expired ${expiredCount} overdue company workspace(s).`);
      }
    } catch (err) {
      console.error('Subscription auto-expire error:', err);
    }
  });

  // Daily 08:00 AM expiry warnings (7 days, 3 days, 1 day prior)
  cron.schedule('0 8 * * *', async () => {
    console.log('Running daily subscription expiration check job...');
    try {
      await expireOverdueSubscriptions();
      await sendExpiryReminders(7);
      await sendExpiryReminders(3);
      await sendExpiryReminders(1);
    } catch (err) {
      console.error('Subscription cron job error:', err);
    }
  });

  console.log('Subscription auto-expiry & 7-day alert cron jobs scheduled.');
};

startSubscriptionCron.expireOverdueSubscriptions = expireOverdueSubscriptions;
startSubscriptionCron.sendExpiryReminders = sendExpiryReminders;

module.exports = startSubscriptionCron;
