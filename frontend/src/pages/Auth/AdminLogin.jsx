import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { toast } from "react-toastify";
import { FaUserTie, FaEnvelope, FaLock, FaArrowRight, FaBuilding, FaCircleNotch, FaEye, FaEyeSlash } from "react-icons/fa";
import { loginUser, clearAuthStorage } from "../../services/api";
import { useAuth } from "../../context/AuthContext";

const canonRole = (role = "") => {
  const r = String(role || "").trim().toLowerCase();
  if (!r) return "";
  if (["companyowner", "companyadmin", "company_admin", "company-admin"].includes(r)) return "CompanyAdmin";
  if (["hr", "hradmin", "hr_admin", "hr-admin", "admin", "manager"].includes(r)) return "Admin";
  if (["employee"].includes(r)) return "Employee";
  if (["superadmin", "super-admin", "super_admin", "root"].includes(r)) return "SuperAdmin";
  return role;
};

const extractAuth = (res) => {
  const d = res?.data;
  const token = d?.token || d?.accessToken || d?.data?.token || d?.data?.accessToken;
  const user = d?.user || d?.data?.user || d?.profile || d?.data?.profile;
  return { token, user };
};

const AdminLogin = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [form, setForm] = useState({ email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!form.email || !form.password) return toast.warning("Please fill all fields");

    setLoading(true);
    try {
      // ✅ very important: remove old session before new login
      clearAuthStorage();

      const res = await loginUser(form);
      const { user, token } = extractAuth(res);

      if (!token || !user) throw new Error("Invalid response from server");

      const role = canonRole(user.role);

      if (role !== "Admin") {
        clearAuthStorage();
        toast.error("Access denied. HR/Admin credentials required.");
        return;
      }

      login({ token, user: { ...user, role } });

      const first = (user?.name || "HR").split(" ")[0];
      toast.success(`Welcome HR ${first} 👨‍💼`);
      navigate("/hr/dashboard");
    } catch (err) {
      const msg = err?.response?.data?.message || "Invalid HR credentials";
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="hr-login-page">
      <div className="bg-circle c1"></div>
      <div className="bg-circle c2"></div>

      <div className="hr-card slide-in">
        <div className="hr-header">
          <div className="icon-wrapper">
            <div className="hr-icon">
              <FaUserTie />
            </div>
            {/* Neon Ring */}
            <div className="icon-ring"></div>
          </div>
          <h2>HR Admin Portal</h2>
          <p>Secure access for HR & Managers</p>
        </div>

        <form onSubmit={handleLogin} className="hr-form">
          <div className="input-group">
            <label>Official Email</label>
            <div className="hr-input-wrapper">
              <FaEnvelope className="field-icon" />
              <input type="email" name="email" placeholder="hr@company.com" onChange={handleChange} value={form.email} required autoComplete="username" />
            </div>
          </div>

          <div className="input-group">
            <label>Password</label>
            <div className="hr-input-wrapper" style={{ position: "relative" }}>
              <FaLock className="field-icon" />
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="••••••••"
                onChange={handleChange}
                value={form.password}
                required
                autoComplete="current-password"
                style={{ paddingRight: "44px" }}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                style={{
                  position: "absolute",
                  right: "14px",
                  top: "50%",
                  transform: "translateY(-50%)",
                  background: "transparent",
                  border: "none",
                  color: "#94a3b8",
                  cursor: "pointer",
                  padding: "4px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "1rem"
                }}
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>
          </div>

          <button className="hr-btn" disabled={loading}>
            {loading ? (
              <>
                <FaCircleNotch className="spin" /> Verifying...
              </>
            ) : (
              "Login as HR"
            )}
          </button>
        </form>

        <div className="hr-footer">
          <p>
            Are you a Company Owner?
            <Link to="/company-login">
              <FaBuilding /> Owner Login <FaArrowRight size={11} />
            </Link>
          </p>
        </div>
      </div>
      <style>{`
        .hr-login-page {
          min-height: 88vh; display:flex; align-items:center; justify-content:center;
          background: #FFF9F5; position: relative; font-family: var(--sh-font, 'Manrope', sans-serif); padding: 24px;
        }
        .bg-circle { display: none; }
        .hr-card {
          width: 100%; max-width: 440px; background: #FFFFFF; border-radius: 18px;
          padding: 40px 34px; border: 1px solid #EAE5E0;
          box-shadow: 0 20px 44px -12px rgba(23, 32, 51, 0.08);
          z-index:10; position:relative;
        }
        .hr-header { text-align:center; margin-bottom: 28px; }
        .icon-wrapper { position: relative; width: 64px; height:64px; margin: 0 auto 14px; display:flex; align-items:center; justify-content:center; }
        .hr-icon {
          width: 60px; height: 60px; border-radius: 14px;
          background: #FFF1E8; color: #F4510B;
          display:flex; align-items:center; justify-content:center; font-size: 26px;
        }
        .icon-ring { display: none; }
        .hr-header h2 { margin:0; font-size:1.6rem; font-weight: 800; color: #172033; }
        .hr-header p { color: #64748B; font-size: .92rem; margin-top: 6px; }
        .hr-form { display:flex; flex-direction: column; gap: 16px; }
        .input-group label { display:block; font-size: .85rem; font-weight: 700; color: #172033; margin: 0 0 6px; }
        .hr-input-wrapper { position: relative; }
        .field-icon { position:absolute; left: 14px; top: 50%; transform: translateY(-50%); color: #F4510B; font-size:1rem; z-index:2; }
        .hr-input-wrapper input{
          width:100%; box-sizing:border-box; padding: 13px 14px 13px 44px;
          border-radius: 10px; border: 1px solid #EAE5E0; background: #FFFFFF;
          font-size: .95rem; outline:none; transition:.2s; color: #172033; font-family: inherit;
        }
        .hr-input-wrapper input:focus{
          border-color: #F4510B; box-shadow: 0 0 0 3px rgba(244, 81, 11, 0.12);
        }
        .hr-btn{
          margin-top: 6px; padding: 13px; border:none; border-radius: 10px;
          background: #F4510B; color: #FFFFFF; font-weight: 700; font-size:0.98rem;
          cursor:pointer; transition:.2s; font-family: inherit;
          box-shadow: 0 6px 16px rgba(244, 81, 11, 0.22);
          display:flex; align-items:center; justify-content:center; gap:10px;
        }
        .hr-btn:hover { background: #D94306; }
        .hr-btn:disabled { background: #CBD5E1; box-shadow:none; cursor:not-allowed; }
        .spin { animation: spin 1s linear infinite; }
        @keyframes spin { to { transform: rotate(360deg);} }
        .hr-footer { margin-top: 24px; text-align:center; font-size:.9rem; color: #64748B; }
        .hr-footer a{
          display:inline-flex; align-items:center; gap:6px; margin-left:6px;
          color: #F4510B; font-weight: 700; text-decoration:none;
        }
        @media (max-width:480px){
          .hr-card{ padding: 30px 20px; }
        }
      `}</style>
    </div>
  );
};

export default AdminLogin;
