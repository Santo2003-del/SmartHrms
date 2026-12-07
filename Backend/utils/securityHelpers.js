const crypto = require("crypto");

/**
 * Escape user input before building RegExp / $regex queries to prevent ReDoS.
 */
function escapeRegex(value) {
  return String(value || "").replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

/**
 * Strip MongoDB operator keys ($) from objects recursively.
 */
function sanitizeNoSQL(obj) {
  if (typeof obj !== "object" || obj === null) return obj;
  if (Array.isArray(obj)) return obj.map(sanitizeNoSQL);

  const clean = {};
  for (const [k, v] of Object.entries(obj)) {
    const cleanKey = k.startsWith("$") ? k.substring(1) : k;
    clean[cleanKey] = sanitizeNoSQL(v);
  }
  return clean;
}

/**
 * Recursively strip `<` and `>` from request strings to prevent reflected/stored XSS payloads.
 */
function stripXSS(obj) {
  if (typeof obj === "string") return obj.replace(/[<>]/g, "");
  if (Array.isArray(obj)) return obj.map(stripXSS);
  if (obj && typeof obj === "object") {
    const clean = {};
    for (const [k, v] of Object.entries(obj)) clean[k] = stripXSS(v);
    return clean;
  }
  return obj;
}

/**
 * Accept only scalar string query params (blocks `{ $ne: ... }` query operator injection in Express 5).
 */
function cleanScalar(value, maxLen = 200) {
  if (typeof value !== "string") return "";
  const trimmed = value.trim();
  if (!trimmed || trimmed.startsWith("$")) return "";
  return trimmed.slice(0, maxLen);
}

/**
 * Cryptographically strong random password generator for provisioned company owners.
 */
function generateSecurePassword(length = 14) {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789!@#$%";
  const bytes = crypto.randomBytes(length);
  let out = "";
  for (let i = 0; i < length; i++) {
    out += alphabet[bytes[i] % alphabet.length];
  }
  return out;
}

/**
 * Validate base64 data URI and decoded image magic bytes (JPG, PNG, WEBP only; blocks SVG/HTML).
 */
function decodeSafeBase64Image(dataUri, maxBytes = 6 * 1024 * 1024) {
  if (typeof dataUri !== "string") return null;
  const match = dataUri.match(/^data:image\/(jpeg|jpg|png|webp);base64,([A-Za-z0-9+/=\r\n]+)$/i);
  if (!match) return null;

  const raw = match[2].replace(/[\r\n]/g, "");
  const buf = Buffer.from(raw, "base64");
  if (!buf.length || buf.length > maxBytes) return null;

  const isJpg = buf.length >= 3 && buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff;
  const isPng =
    buf.length >= 8 &&
    buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4e && buf[3] === 0x47 &&
    buf[4] === 0x0d && buf[5] === 0x0a && buf[6] === 0x1a && buf[7] === 0x0a;
  const isWebp =
    buf.length >= 12 &&
    buf.slice(0, 4).toString("ascii") === "RIFF" &&
    buf.slice(8, 12).toString("ascii") === "WEBP";

  if (!isJpg && !isPng && !isWebp) return null;
  return { buffer: buf, ext: isPng ? "png" : isWebp ? "webp" : "jpg" };
}

module.exports = {
  escapeRegex,
  sanitizeNoSQL,
  stripXSS,
  cleanScalar,
  generateSecurePassword,
  decodeSafeBase64Image
};
