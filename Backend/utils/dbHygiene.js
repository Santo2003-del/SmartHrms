"use strict";
const Company = require("../models/Company");
const Inquiry = require("../models/Inquiry");
const User = require("../models/User");

/**
 * Strips inline base64 data URLs and redundant duplicate/sensitive fields
 * so MongoDB stores only lean, essential metadata and safe relative file paths.
 */
async function runDbHygiene() {
  try {
    const [
      inqRes,
      compDupLogoRes,
      compBase64LogoRes,
      compBase64SigRes,
      userImgRes,
      userFaceRes,
    ] = await Promise.all([
      // 1. Remove leftover password hashes from already provisioned/closed inquiries
      Inquiry.updateMany(
        {
          status: { $in: ["Approved", "Active", "Rejected"] },
          password: { $exists: true, $ne: null },
        },
        { $unset: { password: "" } }
      ),
      // 2. Remove redundant duplicate logo inside salarySlipSettings (Company.logo is single source)
      Company.updateMany(
        { "salarySlipSettings.logo": { $exists: true, $ne: "" } },
        { $unset: { "salarySlipSettings.logo": "" } }
      ),
      // 3. Reject/clean any unwanted base64/data URI stored in Company.logo
      Company.updateMany(
        { logo: { $regex: "^data:", $options: "i" } },
        { $set: { logo: "" } }
      ),
      // 4. Reject/clean any unwanted base64/data URI stored in salarySlipSettings.signature
      Company.updateMany(
        { "salarySlipSettings.signature": { $regex: "^data:", $options: "i" } },
        { $set: { "salarySlipSettings.signature": "" } }
      ),
      // 5. Reject/clean inline base64 images stored in User.profileImage
      User.updateMany(
        { profileImage: { $regex: "^data:", $options: "i" } },
        { $set: { profileImage: "" } }
      ),
      // 6. Deduplicate biometric storage: clear verbose JSON faceDescriptor when compact binary faceDescriptorVec exists
      User.updateMany(
        {
          faceDescriptorVec: { $exists: true, $ne: null },
          faceDescriptor: { $nin: ["[]", "", null] },
        },
        { $set: { faceDescriptor: "[]" } }
      ),
    ]);

    const cleanedCount =
      (inqRes.modifiedCount || 0) +
      (compDupLogoRes.modifiedCount || 0) +
      (compBase64LogoRes.modifiedCount || 0) +
      (compBase64SigRes.modifiedCount || 0) +
      (userImgRes.modifiedCount || 0) +
      (userFaceRes.modifiedCount || 0);

    if (cleanedCount > 0) {
      console.log(`[DB Hygiene] Cleaned ${cleanedCount} bloated/redundant database fields.`);
    }
  } catch (err) {
    console.error("[DB Hygiene] Non-fatal cleanup error:", err?.message || err);
  }
}

module.exports = { runDbHygiene };
