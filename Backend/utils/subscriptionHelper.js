/**
 * Compute default subscription duration days per plan or explicit SuperAdmin override.
 */
function getPlanDurationDays(plan, overrideDays) {
  const parsed = Number(overrideDays);
  if (Number.isFinite(parsed) && parsed >= 1) {
    return Math.floor(parsed);
  }
  const normalized = String(plan || "").trim().toLowerCase();
  if (normalized.includes("annual") || normalized.includes("year")) return 365;
  if (normalized.includes("quarter")) return 90;
  if (normalized.includes("trial") || !normalized) return 15;
  return 30;
}

/**
 * Add calendar days to a base Date cleanly.
 */
function computeExpiryDate(durationDays, baseDate = new Date()) {
  const days = Math.max(1, Number(durationDays) || 15);
  const start = new Date(baseDate.getTime());
  const expiry = new Date(start.getTime());
  expiry.setDate(expiry.getDate() + days);
  return { start, expiry, days };
}

module.exports = {
  getPlanDurationDays,
  computeExpiryDate
};
