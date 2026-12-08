import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { FaUserShield, FaLock, FaFingerprint, FaCircleNotch, FaKey, FaEye, FaEyeSlash } from "react-icons/fa";
import API from "../../services/api";
import { useAuth } from "../../context/AuthContext";

const normalizeRole = (role = "") => String(role).trim().toUpperCase().replace(/\s+/g, "_");

const SuperAdminLogin = () => {
  const navigate = useNavigate();
  const { setUser } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    if (loading) return;

    const em = email.trim();
    if (!em || !password) return toast.warning("Credentials required");

    setLoading(true);
    try {
      const res = await API.post("/auth/super-admin-login", { email: em, password });
      const { user, token } = res.data || {};

      if (!token || !user) throw new Error("Invalid server response");

      const role = normalizeRole(user.role);
      if (role !== "SUPERADMIN" && role !== "SUPER_ADMIN") {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        toast.error("Unauthorized");
        return;
      }

      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(user));
      setUser(user);

      toast.success("ROOT SESSION INITIALIZED");
      navigate("/superadmin/dashboard");
    } catch (err) {
      toast.error(err?.response?.data?.message || "Access Denied");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page">
      <div className="card">
        <div className="head">
          <div className="ic">
            <FaUserShield />
          </div>
          <h2>Super Admin</h2>
          <p>Secure Control Console</p>
        </div>

        <form onSubmit={handleLogin} className="form">
          <div className="fg">
            <label>ROOT IDENTITY</label>
            <div className="inp">
              <FaFingerprint className="fi" />
              <input
                type="email"
                placeholder="admin@master-system.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={loading}
                required
                autoComplete="username"
              />
            </div>
          </div>

          <div className="fg">
            <label>ACCESS KEY</label>
            <div className="inp">
              <FaLock className="fi" />
              <input
                type={showPass ? "text" : "password"}
                placeholder="••••••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={loading}
                required
                autoComplete="current-password"
              />
              <button
                type="button"
                className="eye"
                onClick={() => setShowPass((s) => !s)}
                disabled={loading}
                aria-label={showPass ? "Hide password" : "Show password"}
              >
                {showPass ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>
          </div>

          <button className="btn" disabled={loading}>
            {loading ? (
              <>
                <FaCircleNotch className="spin" /> VERIFYING...
              </>
            ) : (
              <>
                <FaKey /> UNLOCK SYSTEM
              </>
            )}
          </button>

          <div className="foot">SECURE ENVIRONMENT • IP LOGGED</div>
        </form>
      </div>

      <style>{`
        .page{min-height:88vh;display:flex;align-items:center;justify-content:center;background:#FFF9F5;padding:24px;font-family:var(--sh-font, 'Manrope', sans-serif);color:#172033}
        .card{
          width:100%;max-width:420px;background:#FFFFFF;
          border:1px solid #EAE5E0; border-radius:18px;
          box-shadow:0 20px 44px -12px rgba(23, 32, 51, 0.08);
          padding:36px 32px;
        }
        .head{text-align:center;margin-bottom:24px}
        .ic{
          width:60px;height:60px;border-radius:14px;margin:0 auto 14px;
          background:#FFF1E8; color:#F4510B;
          display:flex;align-items:center;justify-content:center;font-size:26px;
        }
        .head h2{margin:0;font-size:1.5rem;font-weight:800; color: #172033;}
        .head p{margin:6px 0 0;color:#64748B;font-weight:500;font-size:.92rem}
        .form{display:flex;flex-direction:column;gap:18px}
        .fg label{
          display:block;margin-bottom:6px;color:#172033;
          font-weight:700;font-size:.78rem;letter-spacing:0.5px;
        }
        .inp{position:relative}
        .fi{position:absolute;left:14px;top:50%;transform:translateY(-50%);color:#F4510B}
        .inp input{
          width:100%;box-sizing:border-box;padding:13px 44px 13px 42px;border-radius:10px;
          border:1px solid #EAE5E0;outline:none;font-size:.95rem;
          background:#FFFFFF; color: #172033; transition: 0.2s; font-family: inherit;
        }
        .inp input:focus{
          border-color:#F4510B; box-shadow:0 0 0 3px rgba(244, 81, 11, 0.12);
        }
        .eye{
          position:absolute;right:10px;top:50%;transform:translateY(-50%);
          border:none;background:transparent;color:#64748B;cursor:pointer;padding:8px;border-radius:8px;
        }
        .eye:hover{color:#172033; background: #FFF1E8;}
        .btn{
          margin-top:6px;border:none;border-radius:10px;padding:13px;
          background:#F4510B;color:#fff;font-weight:700;cursor:pointer;
          display:flex;align-items:center;justify-content:center;gap:10px;
          transition:.2s; font-family: inherit; font-size:0.96rem;
          box-shadow:0 6px 16px rgba(244, 81, 11, 0.22);
        }
        .btn:hover{ background:#D94306; }
        .btn:disabled{background:#CBD5E1;cursor:not-allowed;box-shadow:none}
        .spin{animation:spin 1s linear infinite}
        @keyframes spin{to{transform:rotate(360deg)}}
        .foot{
          margin-top:6px;text-align:center;color:#64748B;font-weight:700;font-size:.75rem;
          letter-spacing:0.5px;padding-top:12px;border-top:1px solid #EAE5E0;
        }
        @media(max-width:480px){
          .card{padding:28px 20px}
        }
      `}</style>
    </div>
  );
};

export default SuperAdminLogin;
