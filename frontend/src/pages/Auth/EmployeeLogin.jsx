import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { toast } from "react-toastify";
import { FaEnvelope, FaLock, FaArrowRight, FaLeaf, FaEye, FaEyeSlash } from "react-icons/fa";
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

const EmployeeLogin = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [form, setForm] = useState({ email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!form.email || !form.password) return toast.warning("Please enter email & password");

    setLoading(true);
    try {
      const res = await loginUser(form);
      const { user, token } = extractAuth(res);
      if (!token || !user) throw new Error("Invalid server response");

      const role = normalizeRole(user.role);
      login({ token, user: { ...user, role } });

      toast.success(`Welcome ${(user?.name || "User").split(" ")[0]} 🌱`);

      // ✅ Role-based redirect
      if (role === "SuperAdmin") navigate("/superadmin/dashboard");
      else if (role === "CompanyAdmin") navigate("/company/dashboard");
      else if (role === "Admin") navigate("/hr/dashboard");
      else navigate("/employee/dashboard");
    } catch (err) {
      toast.error(err?.response?.data?.message || "Invalid employee credentials");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="employee-login-page">
      <div className="bg-shape s1"></div>
      <div className="bg-shape s2"></div>

      <div className="employee-card slide-in">
        <div className="employee-header">
          <div className="employee-icon">
            <FaLeaf />
          </div>
          <h2>Employee Portal</h2>
          <p>Simple • Secure • Smart Work Access</p>
        </div>

        <form onSubmit={handleLogin} className="employee-form">
          <div className="emp-input">
            <FaEnvelope className="emp-icon" />
            <input type="email" name="email" placeholder="Work email" onChange={handleChange} value={form.email} required autoComplete="username" />
          </div>

          <div className="emp-input" style={{ position: "relative" }}>
            <FaLock className="emp-icon" />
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

          <button className="emp-btn" disabled={loading}>
            {loading ? "Signing you in..." : "Login to Work"}
          </button>
        </form>

        <div className="employee-footer">
          <p>
            New here?
            <Link to="/register">
              Register <FaArrowRight size={11} />
            </Link>
          </p>

          <p className="hr-link">
            HR / Admin?
            <Link to="/admin-login"> Login here</Link>
          </p>
        </div>
      </div>

      <style>{`
        .employee-login-page {
          min-height: 88vh; display:flex; justify-content:center; align-items:center;
          background: #FFF9F5; padding: 24px;
          position: relative; font-family: var(--sh-font, 'Manrope', sans-serif);
        }
        .bg-shape { display: none; }
        .employee-card {
          width: 100%; max-width: 430px; background: #FFFFFF; border-radius: 18px;
          padding: 40px 34px; border: 1px solid #EAE5E0;
          box-shadow: 0 20px 44px -12px rgba(23, 32, 51, 0.08);
          position: relative; z-index: 10;
        }
        .employee-header { text-align:center; margin-bottom: 28px; }
        .employee-icon {
          width: 60px; height: 60px; border-radius: 14px;
          background: #FFF1E8; color: #F4510B;
          display:flex; align-items:center; justify-content:center;
          margin: 0 auto 14px; font-size:26px;
        }
        .employee-header h2 { margin:0; font-size:1.6rem; font-weight:800; color:#172033; }
        .employee-header p { margin-top:6px; font-size:.94rem; color:#64748B; }
        .employee-form { display:flex; flex-direction: column; gap: 16px; }
        .emp-input{ position:relative; }
        .emp-icon{
          position:absolute; left:14px; top:50%; transform: translateY(-50%);
          color:#F4510B; font-size:.95rem; z-index: 2;
        }
        .emp-input input{
          width:100%; box-sizing:border-box;
          padding: 13px 14px 13px 44px; border-radius:10px;
          border: 1px solid #EAE5E0; font-size:.95rem;
          background: #FFFFFF; color: #172033; outline:none; transition:.2s;
          font-family: inherit;
        }
        .emp-input input:focus{
          border-color:#F4510B;
          box-shadow: 0 0 0 3px rgba(244, 81, 11, 0.12);
        }
        .emp-btn{
          margin-top: 6px; padding: 13px; border-radius:10px; border:none;
          background: #F4510B; color:#FFFFFF; font-weight:700; font-size:0.98rem;
          cursor:pointer; transition:.2s; font-family: inherit;
          box-shadow: 0 6px 16px rgba(244, 81, 11, 0.22);
        }
        .emp-btn:hover{ background: #D94306; }
        .emp-btn:disabled{ background:#CBD5E1; box-shadow:none; cursor:not-allowed; }
        .employee-footer{ margin-top: 24px; text-align:center; font-size:.9rem; color:#64748B; }
        .employee-footer a{
          margin-left:6px; color:#F4510B; font-weight:700; text-decoration:none;
          display:inline-flex; align-items:center; gap:6px;
        }
        .hr-link{ margin-top: 10px; font-size:.85rem; }
        @media(max-width:480px){
          .employee-card{ padding: 30px 20px; }
        }
      `}</style>
    </div>
  );
};

export default EmployeeLogin;
