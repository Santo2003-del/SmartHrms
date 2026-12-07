import { env } from "../config/env.js";
import type { HrmsLoginResponse } from "../types/hrms.js";

const ALLOWED_HR_ROLES = ["Admin", "CompanyAdmin", "SuperAdmin"];

// 1. Existing SmartHRMS login API ko call karke HR ko verify karta hai
export async function hrmsLogin(
  email: string,
  password: string
): Promise<HrmsLoginResponse> {
  const response = await fetch(`${env.HRMS_API_BASE_URL}/api/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({ email, password }),
    signal: AbortSignal.timeout(15000)
  });

  const data = (await response.json().catch(() => null)) as any;

  if (!response.ok || !data?.token || !data?.user) {
    throw new Error(data?.message || "Invalid email or password.");
  }

  // Normal Employees ko HR MCP tools access nahi karne denge
  if (!ALLOWED_HR_ROLES.includes(data.user.role)) {
    throw new Error(
      `Access denied for role '${data.user.role}'. Only HR / Company Admin can login.`
    );
  }

  return { token: data.token, user: data.user };
}

// 2. Logged-in HR ke JWT token se SmartHRMS ka koi bhi GET API call karta hai
export async function hrmsGet<T = any>(
  endpoint: string,
  hrmsJwt: string
): Promise<T> {
  if (!hrmsJwt) {
    throw new Error("SmartHRMS session missing. Please sign in again.");
  }

  const response = await fetch(`${env.HRMS_API_BASE_URL}${endpoint}`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${hrmsJwt}`,
      Accept: "application/json"
    },
    signal: AbortSignal.timeout(15000)
  });

  const data = (await response.json().catch(() => null)) as any;

  if (!response.ok) {
    if (response.status === 401) {
      throw new Error(
        data?.message
          ? `HRMS session error: ${data.message}`
          : "HRMS session expired. Please login again."
      );
    }
    if (response.status === 403) {
      throw new Error(
        data?.message || "Access denied by SmartHRMS (role or subscription issue)."
      );
    }
    throw new Error(data?.message || `HRMS API error (${response.status})`);
  }

  return data as T;
}
