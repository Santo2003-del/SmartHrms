import React, { lazy, Suspense } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

// Context & Utils
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import ScrollToTop from './utils/ScrollToTop';
import ErrorBoundary from './components/Common/ErrorBoundary';

// Common Components
import Navbar from './components/Common/Navbar';
import Footer from './components/Common/Footer';

// Public
import Home from './pages/Landing/Home';
import About from './pages/Landing/About';
import Services from './pages/Landing/Services';
import Features from './pages/Landing/Features';
import Pricing from './pages/Landing/Pricing';
import Contact from './pages/Landing/Contact';
import Careers from './pages/public/Careers';
import PrivacyPolicy from './pages/Landing/PrivacyPolicy';
import TermsConditions from './pages/Landing/TermsConditions';
import Documentation from './pages/Landing/Documentation';
import NotFound from './pages/Landing/NotFound';

// Auth
import SuperAdminLogin from './pages/Auth/SuperAdminLogin';
import CompanyLogin from './pages/Auth/CompanyLogin';
import AdminLogin from './pages/Auth/AdminLogin';
import EmployeeLogin from './pages/Auth/EmployeeLogin';
import LoginGateway from './pages/Auth/LoginGateway'; // ✅ Imported Gateway
const Register = lazy(() => import('./pages/Auth/Register'));
import CompanyInquiry from './pages/Auth/CompanyInquiry';

// Existing Dashboards (route code-split for faster public load)
const SuperAdminDashboard = lazy(() => import('./pages/SuperAdmin/SuperAdminDashboard'));
const InquiryManagement = lazy(() => import('./pages/SuperAdmin/InquiryManagement'));
const SupportTicketManagement = lazy(() => import("./pages/SuperAdmin/SupportTicketManagement"));

const CompanyDashboard = lazy(() => import('./pages/Company/CompanyDashboard'));
const HRManagement = lazy(() => import('./pages/Company/HRManagement'));
const EmployeeManagement = lazy(() => import('./pages/Company/EmployeeManagement'));
const CompanyExpenditure = lazy(() => import('./pages/Company/CompanyExpenditure'));

const HrAdminDashboard = lazy(() => import('./pages/Admin/HrAdminDashboard'));
const AdminEmployeeView = lazy(() => import('./pages/Admin/HrAdminEmployeeView'));

const EmployeeDashboard = lazy(() => import('./pages/Employee/EmployeeDashboard'));
const Attendance = lazy(() => import('./pages/Employee/Attendance'));
const LeaveRequest = lazy(() => import('./pages/Employee/LeaveRequest'));

// ✅ NEW UX Component
import Unauthorized from "./components/Unauthorized";

// ✅ NEW Tasks
const Tasks = lazy(() => import("./pages/Tasks/Tasks"));

// ✅ NEW Recruitment
const Jobs = lazy(() => import("./pages/Recruitment/Jobs"));
const Applications = lazy(() => import("./pages/Recruitment/Applications"));
const Interviews = lazy(() => import("./pages/Recruitment/Interviews"));

// ✅ NEW Onboarding
const Templates = lazy(() => import("./pages/Onboarding/Templates"));
const Assignments = lazy(() => import("./pages/Onboarding/Assignments"));
const MyOnboarding = lazy(() => import("./pages/Onboarding/MyOnboarding"));

// ✅ NEW Layouts
import CompanyLayout from "./components/Company/CompanyLayout";
import HrLayout from "./components/HR/HrLayout";
import EmployeeLayout from "./components/Employee/EmployeeLayout";
import SuperAdminLayout from "./components/SuperAdmin/SuperAdminLayout";

/* =========================================================
   CONDITIONAL NAVBAR COMPONENT
   ========================================================= */
const ConditionalNavbar = () => {
  const location = useLocation();

  const hideNavbarPrefixes = [
    '/superadmin',
    '/super-admin',
    '/company',
    '/hr',
    '/employee'
  ];

  const shouldHide = hideNavbarPrefixes.some(prefix => location.pathname.startsWith(prefix));
  if (shouldHide) return null;
  return <Navbar />;
};

/* =========================================================
   CONDITIONAL FOOTER COMPONENT
   ========================================================= */
const ConditionalFooter = () => {
  const location = useLocation();

  const hideFooterPrefixes = [
    '/superadmin',
    '/super-admin',
    '/company',
    '/hr',
    '/employee'
  ];

  const shouldHide = hideFooterPrefixes.some(prefix => location.pathname.startsWith(prefix));
  if (shouldHide) return null;
  return <Footer />;
};

function App() {
  return (
    <AuthProvider>
      <ScrollToTop />
      <ToastContainer position="top-right" autoClose={3000} theme="colored" />

      <ConditionalNavbar />

      <main className="main-content">
        <ErrorBoundary>
          <Suspense
            fallback={
              <div style={{ minHeight: '60vh', display: 'grid', placeItems: 'center', color: '#64748B', fontFamily: 'var(--sh-font, sans-serif)' }}>
                Loading SmartHrms...
              </div>
            }
          >
            <Routes>

          {/* PUBLIC */}
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/features" element={<Features />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/terms" element={<TermsConditions />} />
          <Route path="/documentation" element={<Documentation />} />
          <Route path="/partner-with-us" element={<CompanyInquiry />} />

          {/* ✅ CAREERS (Publicly Accessible) */}
          <Route path="/careers" element={<Careers />} />
          <Route path="/careers/:companyId" element={<Careers />} />

          {/* AUTH */}
          <Route path="/login" element={<LoginGateway />} /> {/* ✅ Gateway Route */}
          <Route path="/system-access-gmv2026" element={<SuperAdminLogin />} />
          <Route path="/company-login" element={<CompanyLogin />} />
          <Route path="/admin-login" element={<AdminLogin />} />
          <Route path="/employee-login" element={<EmployeeLogin />} />
          <Route path="/register" element={<Register />} />

          {/* UX */}
          <Route path="/unauthorized" element={<Unauthorized />} />

          {/* SUPER ADMIN */}
          <Route element={<ProtectedRoute allowedRoles={['SuperAdmin']} />}>
            <Route element={<SuperAdminLayout />}>
              <Route path="/superadmin/dashboard" element={<SuperAdminDashboard />} />
              <Route path="/super-admin/inquiries" element={<InquiryManagement />} />
              {/* <Route path="/super-admin/leaves" element={<LeaveManagement />} /> */}
              <Route path="/super-admin/support" element={<SupportTicketManagement />} />
            </Route>
          </Route>

          {/* COMPANY OWNER */}
          <Route element={<ProtectedRoute allowedRoles={['CompanyAdmin']} />}>
            <Route element={<CompanyLayout />}>
              <Route path="/company/dashboard" element={<CompanyDashboard />} />
              <Route path="/company/hr-management" element={<HRManagement />} />
              <Route path="/company/employee-management" element={<EmployeeManagement />} />
              <Route path="/company/expenditure" element={<CompanyExpenditure />} />

              {/* ✅ NEW Tasks */}
              <Route path="/company/tasks" element={<Tasks />} />

              {/* ✅ NEW Recruitment */}
              <Route path="/company/recruitment/jobs" element={<Jobs />} />
              <Route path="/company/recruitment/applications" element={<Applications />} />
              <Route path="/company/recruitment/interviews" element={<Interviews />} />

              {/* ✅ NEW Onboarding */}
              <Route path="/company/onboarding/templates" element={<Templates />} />
              <Route path="/company/onboarding/assignments" element={<Assignments />} />
            </Route>
          </Route>

          {/* HR ADMIN */}
          <Route element={<ProtectedRoute allowedRoles={['Admin']} />}>
            <Route element={<HrLayout />}>
              <Route path="/hr/dashboard" element={<HrAdminDashboard />} />
              <Route path="/hr/view-employee/:userId" element={<AdminEmployeeView />} />

              {/* ✅ NEW Tasks */}
              <Route path="/hr/tasks" element={<Tasks />} />

              {/* ✅ NEW Recruitment */}
              <Route path="/hr/recruitment/jobs" element={<Jobs />} />
              <Route path="/hr/recruitment/applications" element={<Applications />} />
              <Route path="/hr/recruitment/interviews" element={<Interviews />} />

              {/* ✅ NEW Onboarding */}
              <Route path="/hr/onboarding/templates" element={<Templates />} />
              <Route path="/hr/onboarding/assignments" element={<Assignments />} />
            </Route>
          </Route>

          {/* EMPLOYEE */}
          <Route element={<ProtectedRoute allowedRoles={['Employee', 'Admin']} />}>
            <Route element={<EmployeeLayout />}>
              <Route path="/employee/dashboard" element={<EmployeeDashboard />} />
              <Route path="/employee/attendance" element={<Attendance />} />
              <Route path="/employee/leaves" element={<LeaveRequest />} />

              {/* ✅ NEW Tasks & Onboarding */}
              <Route path="/employee/tasks" element={<Tasks />} />
              <Route path="/employee/onboarding" element={<MyOnboarding />} />
            </Route>
          </Route>

          {/* 404 Fallback */}
          <Route path="*" element={<NotFound />} />

            </Routes>
          </Suspense>
        </ErrorBoundary>
      </main>

      <ConditionalFooter />

      <style>{`
        .main-content {
          min-height: 100vh;
        }
      `}</style>

    </AuthProvider>
  );
}

export default App;