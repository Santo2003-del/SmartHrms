// Simple TypeScript types for data returned by SmartHRMS Backend APIs

export interface HrmsUser {
  _id: string;
  name: string;
  email: string;
  role: "Admin" | "CompanyAdmin" | "SuperAdmin" | "Employee" | string;
  companyId: string | null;
  status?: string;
  designation?: string;
  department?: string;
  employeeCode?: string;
  joiningDate?: string;
}

export interface HrmsLoginResponse {
  token: string;
  user: HrmsUser;
}

export interface HrmsCompanyProfileResponse {
  company?: {
    name?: string;
    status?: string;
    subscriptionPlan?: string;
    subscriptionStatus?: string;
    subscriptionExpiry?: string;
  };
  stats?: {
    totalEmployees?: number;
    totalHRs?: number;
  };
}
