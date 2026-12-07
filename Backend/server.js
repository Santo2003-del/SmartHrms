"use strict";
const dns = require("dns");
// Force IPv4 first to avoid ECONNREFUSED on IPv6 addresses like 2404:6800:...
try {
  dns.setDefaultResultOrder("ipv4first");
} catch (e) {
  // Ignore in older node versions
}

// Global crash resilience: Prevent unhandled errors from terminating Node server
process.on("uncaughtException", (err) => {
  console.error("CRITICAL UNCAUGHT EXCEPTION PREVENTED:", err);
});
process.on("unhandledRejection", (reason, promise) => {
  console.error("CRITICAL UNHANDLED REJECTION PREVENTED:", reason);
});

const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const path = require("path");
const fs = require("fs");
require("dotenv").config();
// ✅ Security middleware
const rateLimit = require("express-rate-limit");
const compression = require("compression");

const connectDB = require("./config/db");
const { notFound, errorHandler } = require("./middleware/errorMiddleware");
const { multerErrorHandler } = require("./middleware/uploadMiddleware");
const { sanitizeNoSQL, stripXSS } = require("./utils/securityHelpers");

// Routes
const authRoutes = require("./routes/authRoutes");
const attendanceRoutes = require("./routes/attendanceRoutes");
const leaveRoutes = require("./routes/leaveRoutes");
const employeeRoutes = require("./routes/employeeRoutes");
const companyRoutes = require("./routes/companyRoutes");
const hrRoutes = require("./routes/hrRoutes");
const superAdminRoutes = require("./routes/superAdminRoutes");
const taskRoutes = require("./routes/taskRoutes");
const recruitmentRoutes = require("./routes/recruitmentRoutes");
const onboardingRoutes = require("./routes/onboardingRoutes");

const app = express();
app.set("trust proxy", 1);

// ═══════════════════════════════════════════════
//  SECURITY MIDDLEWARE LAYER
// ═══════════════════════════════════════════════

// 1. Helmet — secure HTTP headers
app.use(
  helmet({
    crossOriginResourcePolicy: false,
    contentSecurityPolicy: false,
    xContentTypeOptions: true,          // nosniff
    frameguard: { action: "deny" },     // clickjacking prevention
    referrerPolicy: { policy: "strict-origin-when-cross-origin" },
  })
);

// 2. CORS — dynamic origin whitelist
const ALLOWED_ORIGINS = [
  "https://smarthrms.cloud",
  "https://www.smarthrms.cloud",
];
app.use(cors({
  origin: (origin, cb) => {
    if (!origin) return cb(null, true);
    if (ALLOWED_ORIGINS.includes(origin)) return cb(null, true);
    if (/^http:\/\/localhost(:\d+)?$/.test(origin)) return cb(null, true);
    return cb(new Error("CORS blocked: " + origin));
  },
  credentials: true,
}));

// 3. Body parsers
app.use(express.json({ limit: "15mb" }));
app.use(express.urlencoded({ limit: "15mb", extended: true }));

// 4. NoSQL Injection & XSS Prevention (shared helpers; preserves Express 5 read-only req.query)
app.use((req, res, next) => {
  if (req.body) req.body = stripXSS(sanitizeNoSQL(req.body));
  if (req.params) req.params = stripXSS(sanitizeNoSQL(req.params));
  next();
});

// 6. Global Rate Limiter & Strict Public Form Limiters
const globalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5000, // relaxed for SPA dashboards while still capping bursts
  standardHeaders: true,
  legacyHeaders: false,
  message: { message: "Too many requests, please try again later." },
});
app.use("/api", globalLimiter);

const publicSubmitLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 30,
  standardHeaders: true,
  legacyHeaders: false,
  message: { message: "Too many requests from this IP. Please try again later." },
});
app.use("/api/support/ticket", publicSubmitLimiter);
app.use("/api/recruitment/public", publicSubmitLimiter);

// 7. Compression — gzip responses
app.use(compression());

// 8. Static files — ONLY expose safe raster images (/uploads/images); task files & resumes require authenticated routes
app.use("/uploads/tasks", (_req, res) => res.status(403).json({ message: "Direct access denied. Use authenticated download endpoint." }));
app.use(
  "/uploads/images",
  express.static(path.join(process.cwd(), "uploads/images"), {
    setHeaders: (res, filePath) => {
      res.setHeader("X-Content-Type-Options", "nosniff");
      if (filePath.toLowerCase().endsWith(".svg")) {
        res.setHeader("Content-Disposition", "attachment");
      }
    }
  })
);

// Serve React production build if available
const frontendBuild = path.join(__dirname, "../frontend/build");
if (fs.existsSync(frontendBuild)) {
  app.use(express.static(frontendBuild));
}

// ═══════════════════════════════════════════════
//  API ROUTES
// ═══════════════════════════════════════════════
app.use("/api/auth", authRoutes);
app.use("/api/attendance", attendanceRoutes);
app.use("/api/leaves", leaveRoutes);
app.use("/api/employee", employeeRoutes);
app.use("/api/company", companyRoutes);
app.use("/api/hr", hrRoutes);
app.use("/api/superadmin", superAdminRoutes);
app.use("/api/tasks", taskRoutes);
app.use("/api/recruitment", recruitmentRoutes);
app.use("/api/onboarding", onboardingRoutes);
app.use("/api/support", require("./routes/supportRoutes"));

// ═══════════════════════════════════════════════
//  SPA FRONTEND FALLBACK (Serve index.html for non-API routes)
// ═══════════════════════════════════════════════
app.use((req, res, next) => {
  if (req.method !== "GET" || req.originalUrl.startsWith("/api") || req.originalUrl.startsWith("/uploads")) {
    return next();
  }
  const indexPath = path.join(frontendBuild, "index.html");
  if (fs.existsSync(indexPath)) {
    return res.sendFile(indexPath);
  }
  next();
});

// ═══════════════════════════════════════════════
//  ERROR HANDLING
// ═══════════════════════════════════════════════
app.use(multerErrorHandler);
app.use(notFound);
app.use(errorHandler);

const startSubscriptionCron = require('./jobs/subscriptionCron');
const { runDbHygiene } = require('./utils/dbHygiene');

const PORT = process.env.PORT || 5000;
const start = async () => {
  await connectDB();
  await runDbHygiene();
  startSubscriptionCron();
  app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
};
start();
