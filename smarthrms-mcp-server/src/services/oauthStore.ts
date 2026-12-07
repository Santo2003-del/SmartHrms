import crypto from "node:crypto";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import type { HrmsUser } from "../types/hrms.js";

export interface OAuthClient {
  clientId: string;
  clientName: string;
  redirectUris: string[];
}

export interface PendingAuthCode {
  code: string;
  clientId: string;
  redirectUri: string;
  codeChallenge: string;
  scope: string;
  hrmsJwt: string;
  user: HrmsUser;
  expiresAt: number;
}

export interface McpSession {
  accessToken: string;
  refreshToken: string;
  clientId: string;
  scope: string;
  hrmsJwt: string;
  user: HrmsUser;
  expiresAt: number;
}

// Temp folder mein save karte hain taaki server restart par clients/sessions delete na hon
const STORE_FILE = path.join(os.tmpdir(), "smarthrms-mcp-oauth-store.json");

const clients = new Map<string, OAuthClient>();
const authCodes = new Map<string, PendingAuthCode>();
const sessions = new Map<string, McpSession>();

function randomToken(bytes = 24): string {
  return crypto.randomBytes(bytes).toString("base64url");
}

function loadStore() {
  try {
    if (!fs.existsSync(STORE_FILE)) return;
    const saved = JSON.parse(fs.readFileSync(STORE_FILE, "utf8")) as {
      clients?: [string, OAuthClient][];
      sessions?: [string, McpSession][];
    };
    for (const [k, v] of saved.clients || []) clients.set(k, v);
    for (const [k, v] of saved.sessions || []) {
      if (Date.now() <= v.expiresAt) sessions.set(k, v);
    }
  } catch {
    // Ignore invalid cache file on startup
  }
}

function saveStore() {
  try {
    const data = {
      clients: Array.from(clients.entries()),
      sessions: Array.from(sessions.entries())
    };
    fs.writeFileSync(STORE_FILE, JSON.stringify(data), "utf8");
  } catch {
    // Non-fatal in demo mode
  }
}

loadStore();

// Step A: Naya AI Client (Claude/Gemini/Inspector) register karna
export function registerOAuthClient(
  clientName: string | undefined,
  redirectUris: string[]
): OAuthClient {
  const client: OAuthClient = {
    clientId: `smarthrms_client_${randomToken(12)}`,
    clientName: clientName || "External AI Client",
    redirectUris
  };
  clients.set(client.clientId, client);
  saveStore();
  return client;
}

// Restart ke baad agar client purana ID bheje, toh safe redirect URI ke saath restore karna
export function ensureOAuthClient(
  clientId: string,
  redirectUri: string
): OAuthClient | null {
  const existing = clients.get(clientId);
  if (existing) return existing;

  if (clientId.startsWith("smarthrms_client_")) {
    const restored: OAuthClient = {
      clientId,
      clientName: "MCP Client",
      redirectUris: [redirectUri]
    };
    clients.set(clientId, restored);
    saveStore();
    return restored;
  }

  return null;
}

// Step B: HR login hone par 5-minute ka one-time login code banana
export function createAuthCode(data: Omit<PendingAuthCode, "code" | "expiresAt">) {
  const record: PendingAuthCode = {
    ...data,
    code: `code_${randomToken(20)}`,
    expiresAt: Date.now() + 5 * 60 * 1000
  };
  authCodes.set(record.code, record);
  return record;
}

// Code sirf ek baar use ho sakta hai — padhte hi delete ho jata hai
export function consumeAuthCode(code: string): PendingAuthCode | null {
  const record = authCodes.get(code);
  if (!record) return null;
  authCodes.delete(code);
  return Date.now() <= record.expiresAt ? record : null;
}

// Step C: Har HR user ka alag MCP access token + refresh token session save karna
export function createAccessSession(
  data: Omit<McpSession, "accessToken" | "refreshToken" | "expiresAt">,
  ttlSeconds = 3600
): McpSession {
  const session: McpSession = {
    ...data,
    accessToken: `mcp_tok_${randomToken(32)}`,
    refreshToken: `mcp_ref_${randomToken(32)}`,
    expiresAt: Date.now() + ttlSeconds * 1000
  };
  sessions.set(session.accessToken, session);
  saveStore();
  return session;
}

// Google Gemini jaise clients refresh_token bhej kar naya access_token lete hain
export function refreshAccessSession(
  refreshToken: string,
  clientId: string,
  ttlSeconds = 3600
): McpSession | null {
  for (const [oldToken, session] of sessions.entries()) {
    if (session.refreshToken === refreshToken && session.clientId === clientId) {
      sessions.delete(oldToken);
      return createAccessSession(
        {
          clientId: session.clientId,
          scope: session.scope,
          hrmsJwt: session.hrmsJwt,
          user: session.user
        },
        ttlSeconds
      );
    }
  }
  return null;
}

export function getAccessSession(accessToken: string): McpSession | null {
  const session = sessions.get(accessToken);
  if (!session) return null;
  if (Date.now() > session.expiresAt) {
    sessions.delete(accessToken);
    saveStore();
    return null;
  }
  return session;
}

export function revokeAccessSession(token: string): boolean {
  let removed = sessions.delete(token);
  if (!removed) {
    for (const [key, session] of sessions.entries()) {
      if (session.refreshToken === token) {
        removed = sessions.delete(key);
        break;
      }
    }
  }
  if (removed) saveStore();
  return removed;
}
