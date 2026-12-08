import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { toast } from "react-toastify";
import { FaBuilding, FaEnvelope, FaLock, FaArrowRight, FaShieldAlt, FaEye, FaEyeSlash } from "react-icons/fa";
import { loginUser } from "../../services/api";
import { useAuth } from "../../context/AuthContext";

const normalizeRole = (role = "") => {
  const r = String(role || "").trim().toLowerCase();
  if (!r) return "";
  if (r === "companyowner" || r === "companyadmin") return "CompanyAdmin";
  if (r === "hr" || r === "hradmin" || r === "admin") return "Admin";
  if (r === "employee") return "Employee";
  if (r === "superadmin" || r === "super-admin") return "SuperAdmin";
  return role;
};

const extractAuth = (res) => {
  const d = res?.data;
  const token = d?.token || d?.accessToken || d?.data?.token || d?.data?.accessToken;
  const user = d?.user || d?.data?.user || d?.profile || d?.data?.profile;
  return { token, user };
};

const CompanyLogin = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [form, setForm] = useState({ email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!form.email || !form.password) return toast.warning("Please enter email and password");

    setLoading(true);
    try {
      const res = await loginUser(form);
      const { user, token } = extractAuth(res);
      if (!token || !user) throw new Error("Invalid server response");

      const role = normalizeRole(user.role);

      // 🔐 STRICT BUSINESS OWNER CHECK (CompanyAdmin/CompanyOwner)
      if (role !== "CompanyAdmin") {
        toast.error("Access denied. Business Owner account required.");
        return;
      }

      login({ token, user: { ...user, role } });

      toast.success(`Welcome ${(user?.name || "Owner").split(" ")[0]} 👔`);
      navigate("/company/dashboard");
    } catch (err) {
      toast.error(err?.response?.data?.message || "Invalid business credentials");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="company-login-page">
      <div className="company-card float-in">
        <div className="company-header">
          <div className="company-icon">
            <FaBuilding />
          </div>
          <h2>Business Portal</h2>
          <p>Login to manage your organization</p>
        </div>

        <form onSubmit={handleLogin} className="company-form">
          <div className="company-input">
            <FaEnvelope className="field-icon" />
            <input type="email" name="email" placeholder="Owner email address" onChange={handleChange} value={form.email} required autoComplete="username" />
          </div>

          <div className="company-input" style={{ position: "relative" }}>
            <FaLock className="field-icon" />
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="Password"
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

          <button className="company-btn" disabled={loading}>
            {loading ? "Verifying Access..." : "Login to Dashboard"}
          </button>
        </form>

        <div className="company-footer">
          <p>
            Are you an HR Admin?
            <Link to="/admin-login">
              HR Login <FaArrowRight size={11} />
            </Link>
          </p>

          <div className="security-note">
            <FaShieldAlt /> Secure Business Access
          </div>
        </div>
      </div>

      <style>{`
        .company-login-page {
          min-height: 88vh; display:flex; align-items:center; justify-content:center;
          background: #FFF9F5; padding: 24px;
          color: #172033; font-family: var(--sh-font, 'Manrope', sans-serif);
        }
        .company-card{
          width:100%; max-width:440px; background:#FFFFFF; border-radius:18px;
          padding: 42px 34px;
          border: 1px solid #EAE5E0;
          box-shadow: 0 20px 44px -12px rgba(23, 32, 51, 0.08);
        }
        .company-header{ text-align:center; margin-bottom:28px; }
        .company-icon{
          width:60px; height:60px; border-radius:14px;
          background: #FFF1E8; color: #F4510B;
          display:flex; align-items:center; justify-content:center;
          margin: 0 auto 14px; font-size:26px;
        }
        .company-header h2{ margin:0; font-size:1.6rem; font-weight:800; color:#172033; }
        .company-header p{ margin-top:6px; font-size:.94rem; color:#64748B; }
        .company-form{ display:flex; flex-direction:column; gap: 16px; }
        .company-input{ position:relative; }
        .field-icon{
          position:absolute; left:15px; top:50%; transform: translateY(-50%);
          color:#F4510B; font-size:.95rem;
        }
        .company-input input{
          width:100%; box-sizing:border-box;
          padding: 13px 14px 13px 44px; border-radius:10px;
          border: 1px solid #EAE5E0; font-size:.95rem;
          background:#FFFFFF; color: #172033; outline:none; transition:.2s;
          font-family: inherit;
        }
        .company-input input:focus{
          border-color:#F4510B;
          box-shadow: 0 0 0 3px rgba(244, 81, 11, 0.12);
        }
        .company-btn{
          margin-top: 6px; padding: 13px; border-radius: 10px; border:none;
          background: #F4510B; color:#fff; font-weight:700; font-size:0.98rem;
          cursor:pointer; transition:.2s; font-family: inherit;
          box-shadow: 0 6px 16px rgba(244, 81, 11, 0.22);
        }
        .company-btn:hover{ background: #D94306; }
        .company-btn:disabled{ background:#CBD5E1; box-shadow:none; cursor:not-allowed; }
        .company-footer{ margin-top: 24px; text-align:center; font-size:.9rem; color:#64748B; }
        .company-footer a{
          margin-left:6px; color:#F4510B; font-weight:700; text-decoration:none;
          display:inline-flex; align-items:center; gap:6px;
        }
        .security-note{
          margin-top: 14px; font-size:.78rem; color:#64748B;
          display:flex; justify-content:center; align-items:center; gap:6px; font-weight:600;
        }
        @media (max-width:480px){
          .company-card{ padding: 30px 20px; }
        }
      `}</style>
    </div>
  );
};

export default CompanyLogin;
