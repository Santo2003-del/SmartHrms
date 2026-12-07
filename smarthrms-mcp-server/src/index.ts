import "dotenv/config";

import { createMcpFastifyApp } from "@modelcontextprotocol/fastify";
import { toNodeHandler } from "@modelcontextprotocol/node";
import {
  createMcpHandler,
  getOAuthProtectedResourceMetadataUrl,
  McpServer,
  type AuthInfo
} from "@modelcontextprotocol/server";

import { env } from "./config/env.js";
import { registerOAuthRoutes } from "./routes/oauthRoutes.js";
import { getAccessSession } from "./services/oauthStore.js";
import { registerCompanyTools } from "./tools/companyTools.js";
import { registerConnectionTool } from "./tools/connectionTool.js";

// Har request par naya McpServer instance banta hai taaki alag-alag HR users isolate rahein
const mcpHandler = createMcpHandler(() => {
  const server = new McpServer({
    name: "smarthrms-mcp-server",
    version: "1.0.0"
  });

  registerConnectionTool(server);
  registerCompanyTools(server);

  return server;
});

// Fastify app setup (local + live subdomain mcphrms.smarthrms.cloud dono allow hain)
const app = createMcpFastifyApp({
  host: env.HOST,
  allowedHosts: env.ALLOWED_HOSTS,
  allowedOrigins: env.ALLOWED_ORIGINS
});

// Safe request/response logger (403/400/401/200 debug karne ke liye, bina koi secret ya query token print kiye)
app.addHook("onResponse", (request, reply, done) => {
  const pathOnly = request.url.split("?")[0];
  const origin = request.headers.origin || "-";
  console.log(`[HTTP] ${request.method} ${pathOnly} -> ${reply.statusCode} (origin=${origin})`);
  done();
});

// OAuth 2.1 Discovery, Login, aur Token endpoints attach karein
registerOAuthRoutes(app);

const nodeHandler = toNodeHandler(mcpHandler);
const resourceMetadataUrl = getOAuthProtectedResourceMetadataUrl(
  new URL(`${env.MCP_PUBLIC_URL}/mcp`)
);

// Protected MCP endpoint: bina valid OAuth token ke 401 bhejta hai (jisse AI login popup kholta hai)
app.all("/mcp", (request, reply) => {
  if (request.method === "OPTIONS") {
    return reply
      .code(204)
      .header("Access-Control-Allow-Origin", "*")
      .header("Access-Control-Allow-Methods", "GET, POST, DELETE, OPTIONS")
      .header(
        "Access-Control-Allow-Headers",
        "Content-Type, Authorization, Mcp-Session-Id, MCP-Protocol-Version"
      )
      .send();
  }

  const authHeader = request.headers.authorization;
  const token = authHeader?.startsWith("Bearer ")
    ? authHeader.slice(7).trim()
    : "";

  const session = token ? getAccessSession(token) : null;

  if (!session) {
    return reply
      .code(401)
      .header(
        "WWW-Authenticate",
        `Bearer resource_metadata="${resourceMetadataUrl}"`
      )
      .send({
        error: "unauthorized",
        message: "Sign in with your SmartHRMS HR account to access MCP tools."
      });
  }

  // Verified HR user ka HRMS JWT sirf isi request ke context mein attach hota hai
  const authInfo: AuthInfo = {
    token: session.accessToken,
    clientId: session.clientId,
    scopes: session.scope.split(" ").filter(Boolean),
    expiresAt: Math.floor(session.expiresAt / 1000),
    extra: { hrmsJwt: session.hrmsJwt, user: session.user }
  };

  (request.raw as { auth?: AuthInfo }).auth = authInfo;
  return nodeHandler(request.raw, reply.raw, request.body);
});

// Simple health check
app.get("/health", async () => ({
  status: "ok",
  service: "smarthrms-mcp-server"
}));

async function startServer() {
  try {
    await app.listen({ port: env.PORT, host: env.HOST });
    console.log(`SmartHRMS MCP Server running at ${env.MCP_PUBLIC_URL}`);
    console.log(`MCP endpoint: ${env.MCP_PUBLIC_URL}/mcp`);
  } catch (error) {
    console.error("MCP startup failed:", error);
    process.exit(1);
  }
}

void startServer();
