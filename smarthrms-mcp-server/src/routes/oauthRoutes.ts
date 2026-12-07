import crypto from "node:crypto";
import type { FastifyInstance, FastifyReply } from "fastify";
import {
  buildOAuthProtectedResourceMetadata,
  type OAuthMetadata
} from "@modelcontextprotocol/server";
import * as z from "zod/v4";
import { env } from "../config/env.js";
import { hrmsLogin } from "../services/hrmsApi.js";
import {
  consumeAuthCode,
  createAccessSession,
  createAuthCode,
  ensureOAuthClient,
  registerOAuthClient,
  revokeAccessSession
} from "../services/oauthStore.js";
import { renderLoginPage } from "../views/loginPage.js";

const SCOPES = ["hrms:read"];
const TOKEN_TTL_SECONDS = 3600; // 1 hour

function getOAuthMetadata(): OAuthMetadata {
  return {
    issuer: env.MCP_PUBLIC_URL,
    authorization_endpoint: `${env.MCP_PUBLIC_URL}/oauth/authorize`,
    token_endpoint: `${env.MCP_PUBLIC_URL}/oauth/token`,
    registration_endpoint: `${env.MCP_PUBLIC_URL}/oauth/register`,
    revocation_endpoint: `${env.MCP_PUBLIC_URL}/oauth/revoke`,
    scopes_supported: SCOPES,
    response_types_supported: ["code"],
    grant_types_supported: ["authorization_code"],
    token_endpoint_auth_methods_supported: ["none", "client_secret_post"],
    code_challenge_methods_supported: ["S256"]
  };
}

function setCors(reply: FastifyReply) {
  reply.header("Access-Control-Allow-Origin", "*");
  reply.header("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  reply.header("Access-Control-Allow-Headers", "Content-Type, Authorization");
}

// Security: Sirf HTTPS ya local callback URLs hi allow karte hain
function isAllowedRedirectUri(uri: string): boolean {
  try {
    const parsed = new URL(uri);
    if (parsed.protocol === "https:") return true;
    return (
      parsed.protocol === "http:" &&
      (parsed.hostname === "localhost" || parsed.hostname === "127.0.0.1")
    );
  } catch {
    return false;
  }
}

// Client aur redirect_uri dono ko ek saath validate karne ka common helper
function validateClientRedirect(clientId: string, redirectUri: string) {
  if (!isAllowedRedirectUri(redirectUri)) return null;
  const client = ensureOAuthClient(clientId, redirectUri);
  if (!client || !client.redirectUris.includes(redirectUri)) return null;
  return client;
}

// PKCE check: client ke code_verifier ka SHA-256 hash login challenge se match hona chahiye
function verifyPkce(codeVerifier: string, expectedChallenge: string): boolean {
  const hash = crypto.createHash("sha256").update(codeVerifier).digest("base64url");
  const a = Buffer.from(hash);
  const b = Buffer.from(expectedChallenge);
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

const RegisterSchema = z.object({
  client_name: z.string().trim().min(1).max(120).optional(),
  redirect_uris: z.array(z.string().url()).min(1).max(10)
});

const AuthQuerySchema = z.object({
  client_id: z.string().min(1),
  redirect_uri: z.string().url(),
  response_type: z.literal("code"),
  code_challenge: z.string().min(43).max(128),
  code_challenge_method: z.literal("S256").default("S256"),
  state: z.string().optional().default(""),
  scope: z.string().optional().default("hrms:read")
});

const AuthFormSchema = AuthQuerySchema.omit({
  response_type: true,
  code_challenge_method: true
}).extend({
  email: z.string().email(),
  password: z.string().min(1)
});

const TokenSchema = z.object({
  grant_type: z.literal("authorization_code"),
  code: z.string().min(1),
  redirect_uri: z.string().url(),
  client_id: z.string().min(1),
  code_verifier: z.string().min(43).max(128)
});

export function registerOAuthRoutes(app: FastifyInstance) {
  // HTML form aur OAuth token form-urlencoded body ko parse karne ke liye
  if (!app.hasContentTypeParser("application/x-www-form-urlencoded")) {
    app.addContentTypeParser(
      "application/x-www-form-urlencoded",
      { parseAs: "string" },
      (_req, body, done) => {
        done(null, Object.fromEntries(new URLSearchParams(String(body))));
      }
    );
  }

  const authMetadata = getOAuthMetadata();
  const resourceMetadata = buildOAuthProtectedResourceMetadata({
    oauthMetadata: authMetadata,
    resourceServerUrl: new URL(`${env.MCP_PUBLIC_URL}/mcp`),
    scopesSupported: SCOPES,
    resourceName: "SmartHRMS MCP Server",
    dangerouslyAllowInsecureIssuerUrl: env.IS_LOCAL_HTTP
  });

  // 1. OAuth Discovery endpoints (AI client inhe padh kar login URL dhoondhta hai)
  app.get("/.well-known/oauth-protected-resource/mcp", async (_req, reply) => {
    setCors(reply);
    return resourceMetadata;
  });

  app.get("/.well-known/oauth-protected-resource", async (_req, reply) => {
    setCors(reply);
    return resourceMetadata;
  });

  app.get("/.well-known/oauth-authorization-server", async (_req, reply) => {
    setCors(reply);
    return authMetadata;
  });

  app.options("/.well-known/*", async (_req, reply) => {
    setCors(reply);
    return reply.code(204).send();
  });

  app.options("/oauth/*", async (_req, reply) => {
    setCors(reply);
    return reply.code(204).send();
  });

  // 2. Dynamic Client Registration (AI Client khud ko register karta hai)
  app.post("/oauth/register", async (request, reply) => {
    setCors(reply);
    const parsed = RegisterSchema.safeParse(request.body);
    if (!parsed.success || !parsed.data.redirect_uris.every(isAllowedRedirectUri)) {
      return reply.code(400).send({
        error: "invalid_client_metadata",
        error_description: "Valid HTTPS or localhost redirect_uris required."
      });
    }

    const client = registerOAuthClient(
      parsed.data.client_name,
      parsed.data.redirect_uris
    );

    return reply.code(201).send({
      client_id: client.clientId,
      client_name: client.clientName,
      redirect_uris: client.redirectUris,
      grant_types: ["authorization_code"],
      response_types: ["code"],
      token_endpoint_auth_method: "none"
    });
  });

  // 3. Browser mein HR Login page dikhana
  app.get("/oauth/authorize", async (request, reply) => {
    const parsed = AuthQuerySchema.safeParse(request.query);
    if (!parsed.success) {
      return reply.code(400).send({
        error: "invalid_request",
        error_description: "Invalid OAuth authorize query parameters."
      });
    }

    const q = parsed.data;
    const client = validateClientRedirect(q.client_id, q.redirect_uri);
    if (!client) {
      return reply.code(400).send({
        error: "invalid_client",
        error_description: "Unknown client_id or invalid redirect_uri."
      });
    }

    const html = renderLoginPage({
      clientName: client.clientName,
      clientId: client.clientId,
      redirectUri: q.redirect_uri,
      codeChallenge: q.code_challenge,
      state: q.state,
      scope: q.scope
    });

    return reply.type("text/html; charset=utf-8").send(html);
  });

  // 4. HR login form submit hone par SmartHRMS Backend se verify karna
  app.post("/oauth/authorize", async (request, reply) => {
    const parsed = AuthFormSchema.safeParse(request.body);
    if (!parsed.success) {
      return reply.code(400).send({
        error: "invalid_request",
        error_description: "Please provide valid email and password."
      });
    }

    const form = parsed.data;
    const client = validateClientRedirect(form.client_id, form.redirect_uri);
    if (!client) {
      return reply.code(400).send({
        error: "invalid_client",
        error_description: "Unknown client_id or invalid redirect_uri."
      });
    }

    try {
      // Existing SmartHRMS /api/auth/login se credentials verify karte hain
      const login = await hrmsLogin(form.email, form.password);

      const authCode = createAuthCode({
        clientId: client.clientId,
        redirectUri: form.redirect_uri,
        codeChallenge: form.code_challenge,
        scope: form.scope,
        hrmsJwt: login.token,
        user: login.user
      });

      const redirectUrl = new URL(form.redirect_uri);
      redirectUrl.searchParams.set("code", authCode.code);
      if (form.state) redirectUrl.searchParams.set("state", form.state);

      return reply.redirect(redirectUrl.toString());
    } catch (error) {
      const html = renderLoginPage({
        clientName: client.clientName,
        clientId: client.clientId,
        redirectUri: form.redirect_uri,
        codeChallenge: form.code_challenge,
        state: form.state,
        scope: form.scope,
        prefillEmail: form.email,
        errorMessage: error instanceof Error ? error.message : "Login failed."
      });
      return reply.code(401).type("text/html; charset=utf-8").send(html);
    }
  });

  // 5. One-time code ko per-user MCP access token mein badalna
  app.post("/oauth/token", async (request, reply) => {
    setCors(reply);
    const parsed = TokenSchema.safeParse(request.body);
    if (!parsed.success) {
      return reply.code(400).send({
        error: "invalid_request",
        error_description: "Missing required OAuth token parameters."
      });
    }

    const req = parsed.data;
    const record = consumeAuthCode(req.code);

    if (
      !record ||
      record.clientId !== req.client_id ||
      record.redirectUri !== req.redirect_uri ||
      !verifyPkce(req.code_verifier, record.codeChallenge)
    ) {
      return reply.code(400).send({
        error: "invalid_grant",
        error_description: "Invalid, expired, or mismatched authorization code."
      });
    }

    const session = createAccessSession(
      {
        clientId: record.clientId,
        scope: record.scope,
        hrmsJwt: record.hrmsJwt,
        user: record.user
      },
      TOKEN_TTL_SECONDS
    );

    return reply.code(200).send({
      access_token: session.accessToken,
      token_type: "Bearer",
      expires_in: TOKEN_TTL_SECONDS,
      scope: session.scope
    });
  });

  // 6. Logout / Token revoke
  app.post("/oauth/revoke", async (request, reply) => {
    setCors(reply);
    const token = (request.body as Record<string, unknown> | undefined)?.token;
    if (typeof token === "string" && token) revokeAccessSession(token);
    return reply.code(200).send({ revoked: true });
  });
}
