import "dotenv/config";

// Helper: comma-separated .env text ko clean array mein badalta hai
function parseCsvList(value: string | undefined, fallback: string): string[] {
  return (value || fallback)
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

const hrmsBaseUrl = process.env.HRMS_API_BASE_URL;
if (!hrmsBaseUrl) {
  throw new Error("HRMS_API_BASE_URL is missing in .env");
}

const port = Number(process.env.PORT || 3333);
const publicUrl = (
  process.env.MCP_PUBLIC_URL || `http://127.0.0.1:${port}`
).replace(/\/+$/, "");

// Trusted AI client / Google OAuth domains jo hamesha allow rahenge
const DEFAULT_AI_ORIGINS = [
  "127.0.0.1",
  "localhost",
  "gemini.google.com",
  "oauth-redirect.googleusercontent.com",
  "accounts.google.com",
  "claude.ai",
  "chatgpt.com"
];

export const env = {
  PORT: port,
  HOST: process.env.HOST || "127.0.0.1",
  HRMS_API_BASE_URL: hrmsBaseUrl.replace(/\/+$/, ""),
  MCP_PUBLIC_URL: publicUrl,
  ALLOWED_HOSTS: parseCsvList(process.env.ALLOWED_HOSTS, "127.0.0.1,localhost"),
  ALLOWED_ORIGINS: Array.from(
    new Set([
      ...parseCsvList(process.env.ALLOWED_ORIGINS, "127.0.0.1,localhost"),
      ...DEFAULT_AI_ORIGINS
    ])
  ),
  // Local HTTP sirf dev/testing ke liye allow hota hai; live mein HTTPS use hoga
  IS_LOCAL_HTTP:
    publicUrl.startsWith("http://127.0.0.1") ||
    publicUrl.startsWith("http://localhost")
};
