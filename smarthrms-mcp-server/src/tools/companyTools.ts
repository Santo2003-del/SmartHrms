import type { McpServer } from "@modelcontextprotocol/server";
import * as z from "zod/v4";
import { hrmsGet } from "../services/hrmsApi.js";
import type { HrmsCompanyProfileResponse, HrmsUser } from "../types/hrms.js";

// Logged-in HR ka SmartHRMS JWT session se nikalta hai (no global token!)
function getHrmsJwt(ctx: any): string {
  const hrmsJwt = ctx?.http?.authInfo?.extra?.hrmsJwt;
  if (typeof hrmsJwt !== "string" || !hrmsJwt) {
    throw new Error("Please sign in with your SmartHRMS HR account first.");
  }
  return hrmsJwt;
}

function textResult(data: unknown) {
  return {
    content: [{ type: "text" as const, text: JSON.stringify(data, null, 2) }]
  };
}

function errorResult(error: unknown) {
  return {
    isError: true,
    content: [
      {
        type: "text" as const,
        text: error instanceof Error ? error.message : "HRMS tool failed."
      }
    ]
  };
}

export function registerCompanyTools(server: McpServer) {
  // TOOL 1: Logged-in HR ki apni company ka overview & employee count
  server.registerTool(
    "get_my_company_overview",
    {
      description:
        "Get the logged-in HR user's own company details and employee statistics.",
      inputSchema: z.object({})
    },
    async (_args, ctx) => {
      try {
        const hrmsJwt = getHrmsJwt(ctx);
        const data = await hrmsGet<HrmsCompanyProfileResponse>(
          "/api/company/profile",
          hrmsJwt
        );

        return textResult({
          company: {
            name: data.company?.name,
            status: data.company?.status,
            subscriptionPlan: data.company?.subscriptionPlan,
            subscriptionStatus: data.company?.subscriptionStatus,
            subscriptionExpiry: data.company?.subscriptionExpiry
          },
          statistics: {
            totalEmployees: data.stats?.totalEmployees ?? 0,
            totalHRs: data.stats?.totalHRs ?? 0
          }
        });
      } catch (error) {
        return errorResult(error);
      }
    }
  );

  // TOOL 2: Logged-in HR ki company ke employees ki safe list (salary hide karke)
  server.registerTool(
    "list_company_employees",
    {
      description:
        "List employees from the logged-in HR user's company (safe fields only).",
      inputSchema: z.object({
        limit: z.number().int().min(1).max(20).default(10)
      })
    },
    async ({ limit }, ctx) => {
      try {
        const hrmsJwt = getHrmsJwt(ctx);
        const employees = await hrmsGet<HrmsUser[]>(
          "/api/company/employees",
          hrmsJwt
        );

        if (!Array.isArray(employees)) {
          throw new Error("Unexpected response from HRMS employees API.");
        }

        const safeList = employees.slice(0, limit).map((emp) => ({
          id: emp._id,
          name: emp.name,
          email: emp.email,
          designation: emp.designation,
          department: emp.department,
          employeeCode: emp.employeeCode,
          status: emp.status,
          joiningDate: emp.joiningDate
        }));

        return textResult({ totalReturned: safeList.length, employees: safeList });
      } catch (error) {
        return errorResult(error);
      }
    }
  );
}
