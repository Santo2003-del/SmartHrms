import React, { useState, useEffect, useRef, useMemo } from "react";
import Webcam from "react-webcam";
import * as faceapi from "face-api.js";
import { toast } from "react-toastify";
import { registerEmployee, getActiveCompanies } from "../../services/api";
import { useNavigate, Link } from "react-router-dom";
import {
  FaCamera,
  FaCheckCircle,
  FaRedo,
  FaIdCard,
  FaUserTie,
  FaLock,
  FaBuilding,
  FaSpinner,
  FaSyncAlt,
  FaArrowRight,
  FaBriefcase,
  FaEnvelope,
  FaPhone,
  FaImage,
  FaEye,
  FaEyeSlash
} from "react-icons/fa";
import { readEnv } from "../../utils/env";
import BrandLogo from "../../components/Common/BrandLogo";

const Register = () => {
  const navigate = useNavigate();
  const webcamRef = useRef(null);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobile: "",
    password: "",
    designation: "",
    companyId: "",
  });

  const [companies, setCompanies] = useState([]);
  const [companiesLoading, setCompaniesLoading] = useState(true);

  const [profileImage, setProfileImage] = useState(null);
  const [showPassword, setShowPassword] = useState(false);

  const [modelsLoaded, setModelsLoaded] = useState(false);
  const [modelLoading, setModelLoading] = useState(true);

  const [faceDescriptor, setFaceDescriptor] = useState(null);
  const [isCameraOpen, setIsCameraOpen] = useState(false);
  const [scannedImage, setScannedImage] = useState(null);

  const [facingMode, setFacingMode] = useState("user");
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState(1);

  const selectedCompany = useMemo(() => {
    return companies.find((c) => String(c._id || c.id) === String(formData.companyId));
  }, [companies, formData.companyId]);

  const isFaceRequired = useMemo(() => {
    if (!selectedCompany) return true;
    const pol = selectedCompany.attendancePolicy;
    if (!pol) return true;
    if (pol.requireFace === false) return false;
    if (pol.method === "MANUAL_PUNCH") return false;
    if (Array.isArray(pol.allowedMethods) && pol.allowedMethods.includes("MANUAL_PUNCH") && !pol.requireFace) return false;
    return true;
  }, [selectedCompany]);

  const MODEL_URL = useMemo(() => {
    return (
      readEnv("VITE_FACE_MODEL_URL") ||
      readEnv("REACT_APP_FACE_MODEL_URL") ||
      "https://justadudewhohacks.github.io/face-api.js/models"
    );
  }, []);

  const videoConstraints = useMemo(() => ({ facingMode }), [facingMode]);

  const loadModels = async () => {
    setModelLoading(true);
    setModelsLoaded(false);
    try {
      await Promise.all([
        faceapi.nets.ssdMobilenetv1.loadFromUri(MODEL_URL),
        faceapi.nets.faceLandmark68Net.loadFromUri(MODEL_URL),
        faceapi.nets.faceRecognitionNet.loadFromUri(MODEL_URL),
      ]);
      setModelsLoaded(true);
    } catch (err) {
      console.error(err);
      toast.error("Face models failed to load. Check your internet connection.");
      setModelsLoaded(false);
    } finally {
      setModelLoading(false);
    }
  };

  const loadCompanies = async () => {
    setCompaniesLoading(true);
    try {
      const res = await getActiveCompanies();
      const data = res?.data;

      const list =
        Array.isArray(data) ? data :
          Array.isArray(data?.companies) ? data.companies :
            Array.isArray(data?.data) ? data.data : [];

      setCompanies(list);
    } catch (err) {
      console.error(err);
      toast.error("Unable to load companies list.");
      setCompanies([]);
    } finally {
      setCompaniesLoading(false);
    }
  };

  useEffect(() => {
    loadModels();
    loadCompanies();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [MODEL_URL]);

  const setField = (key, value) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) setProfileImage(file);
  };

  const handleFaceScan = async () => {
    if (!modelsLoaded) return toast.warning("Models are loading. Please wait.");
    if (!webcamRef.current) return;

    const imageSrc = webcamRef.current.getScreenshot();
    if (!imageSrc) return toast.error("Camera capture failed");

    const img = new Image();
    img.src = imageSrc;

    img.onload = async () => {
      try {
        const detection = await faceapi
          .detectSingleFace(img)
          .withFaceLandmarks()
          .withFaceDescriptor();

        if (!detection) {
          toast.error("No face detected. Keep your face centered in good lighting.");
          return;
        }

        setFaceDescriptor(Array.from(detection.descriptor));
        setScannedImage(imageSrc);
        setIsCameraOpen(false);
        toast.success("Biometrics Captured Successfully");

        // Auto-advance to next step
        setTimeout(() => setStep(2), 800);
      } catch (e) {
        toast.error("Face scan error. Please try again.");
      }
    };
  };

  const resetFace = () => {
    setScannedImage(null);
    setFaceDescriptor(null);
    setIsCameraOpen(true);
  };

  const validate = () => {
    if (!formData.companyId) return toast.warning("Please select your Organization"), false;
    if (isFaceRequired && !faceDescriptor) return toast.warning("Face Scan is mandatory for your organization"), false;
    if (!profileImage) return toast.warning("Profile Photo is required"), false;

    if ((formData.password || "").length < 6) {
      toast.warning("Password must be at least 6 characters");
      return false;
    }

    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (loading) return;
    if (!validate()) return;

    setLoading(true);
    try {
      const data = new FormData();
      Object.entries(formData).forEach(([k, v]) => data.append(k, v));

      data.append("image", profileImage);
      data.append("faceDescriptor", faceDescriptor ? JSON.stringify(faceDescriptor) : "[]");

      await registerEmployee(data);

      toast.success("Registration Successful! Please Login.");
      navigate("/employee-login");
    } catch (err) {
      toast.error(err?.response?.data?.message || "Registration Failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="dark-reg-page">
      {/* Background ambient shapes */}
      <div className="background-shapes">
        <div className="shape shape-1"></div>
        <div className="shape shape-2"></div>
        <div className="shape shape-3"></div>
      </div>

      <div className="dark-reg-container slide-up">

        {/* LEFT PANEL */}
        <div className="left-panel">
          <div className="panel-content">
            <div style={{ display: "inline-flex", background: "#FFFFFF", padding: "8px 14px", borderRadius: 12, marginBottom: 22 }}>
              <BrandLogo variant="compact" size={28} />
            </div>
            <h1>Join the Future of Work</h1>
            <p>
              Experience seamless onboarding with our secure biometric registration system.
              Empowering your organization with advanced identity verification.
            </p>

            <div className="feature-list" style={{ marginBottom: '40px' }}>
              <div className="f-item"><FaCheckCircle /> <span>AI-Powered Face Recognition</span></div>
              <div className="f-item"><FaCheckCircle /> <span>Secure Profile Management</span></div>
              <div className="f-item"><FaCheckCircle /> <span>Automated Attendance</span></div>
            </div>

            <div
              style={{
                background: "rgba(255,255,255,0.14)",
                border: "1px solid rgba(255,255,255,0.28)",
                borderRadius: 14,
                padding: 16,
                fontSize: "0.9rem",
                color: "#FFF1E8"
              }}
            >
              <strong style={{ display: "block", color: "#FFFFFF", marginBottom: 6 }}>
                2-Step Onboarding Verification
              </strong>
              1. Enroll face template (when required by company policy)
              <br />
              2. Complete profile details for HR approval
            </div>
          </div>
        </div>

        {/* RIGHT PANEL (Form) */}
        <div className="right-panel">
          <div className="form-header">
            <h2>Employee Registration</h2>
            <p>Complete your profile to finish onboarding.</p>
          </div>

          <div className="stepper">
            <div className={`step ${step >= 1 ? 'active' : ''}`} onClick={() => setStep(1)}>
              <div className="step-circle">1</div>
              <span>{formData.companyId && !isFaceRequired ? "Biometrics (Optional)" : "Biometrics"}</span>
            </div>
            <div className="step-line"></div>
            <div
              className={`step ${step >= 2 ? 'active' : ''}`}
              onClick={() => {
                if (isFaceRequired && !faceDescriptor) {
                  return toast.warn("Complete Biometrics first (required by company)");
                }
                setStep(2);
              }}
            >
              <div className="step-circle">2</div>
              <span>Details</span>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="form-content">
            {/* Quick Organization Selector */}
            <div className="field-group" style={{ marginBottom: '16px' }}>
              <label>Select Organization <span className="req">*</span></label>
              <div className="input-wrap">
                <FaBuilding className="field-icon" />
                <select
                  name="companyId"
                  value={formData.companyId}
                  onChange={(e) => {
                    setField("companyId", e.target.value);
                    const sel = companies.find((c) => String(c._id || c.id) === String(e.target.value));
                    if (sel && sel?.attendancePolicy?.requireFace === false) {
                      toast.info("This organization allows manual attendance! Face scan is not required.");
                    }
                  }}
                  required
                  disabled={companiesLoading}
                >
                  <option value="">{companiesLoading ? "Loading organizations..." : "Choose Organization"}</option>
                  {companies.map((c) => (
                    <option key={c._id || c.id} value={c._id || c.id}>
                      {c.name || c.companyName} {c?.attendancePolicy?.requireFace === false ? "— (Manual Attendance)" : ""}
                    </option>
                  ))}
                </select>
              </div>

              {formData.companyId && (
                <div style={{ marginTop: '8px', fontSize: '12.5px', fontWeight: 600 }}>
                  {!isFaceRequired ? (
                    <div style={{ color: '#10b981', display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: 'rgba(16,185,129,0.1)', padding: '6px 12px', borderRadius: '8px', border: '1px solid rgba(16,185,129,0.2)' }}>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <FaCheckCircle /> Manual Attendance Enabled — Face scan is NOT required
                      </span>
                      {step === 1 && (
                        <button
                          type="button"
                          onClick={() => setStep(2)}
                          style={{
                            background: '#10b981',
                            color: '#fff',
                            border: 'none',
                            borderRadius: '6px',
                            padding: '4px 10px',
                            fontSize: '11px',
                            fontWeight: 700,
                            cursor: 'pointer'
                          }}
                        >
                          Skip to Details ➔
                        </button>
                      )}
                    </div>
                  ) : (
                    <div style={{ color: '#60a5fa', display: 'flex', alignItems: 'center', gap: '6px', background: 'rgba(59,130,246,0.1)', padding: '6px 12px', borderRadius: '8px', border: '1px solid rgba(59,130,246,0.2)' }}>
                      <FaCamera /> Face Biometrics Mandatory for this Organization
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* STEP 1: Biometrics */}
            <div className={`step-content fade-in ${step === 1 ? 'active' : 'hidden'}`}>
              <div className="form-section">
                <h3 className="section-title">Facial Verification</h3>
                <p className="section-sub">
                  {formData.companyId && !isFaceRequired
                    ? "Face scan is optional for your company. You can skip directly to details or capture face for profile."
                    : "Ensure your face is clearly visible to register your biometrics securely."}
                </p>

                <div className="camera-box">
                  {modelLoading ? (
                    <div className="loading-state">
                      <FaSpinner className="spin" />
                      <span>Initializing AI Models...</span>
                    </div>
                  ) : !modelsLoaded ? (
                    <div className="error-state">
                      <p>Failed to load AI models. Please check your connection.</p>
                      <button type="button" className="btn-secondary" onClick={loadModels}>Retry</button>
                    </div>
                  ) : scannedImage ? (
                    <div className="scanned-result">
                      <div className="image-ring">
                        <img src={scannedImage} alt="Scanned Profile" />
                        <div className="success-badge"><FaCheckCircle /></div>
                      </div>
                      <p className="success-text">Identity Captured Successfully</p>
                      <div className="action-buttons">
                        <button type="button" className="btn-secondary" onClick={resetFace}>
                          <FaRedo /> Retake
                        </button>
                        <button type="button" className="submit-btn" style={{ margin: 0, width: 'auto' }} onClick={() => setStep(2)}>
                          Continue <FaArrowRight />
                        </button>
                      </div>
                    </div>
                  ) : isCameraOpen ? (
                    <div className="active-camera text-center">
                      <div className="camera-frame">
                        <Webcam
                          ref={webcamRef}
                          audio={false}
                          screenshotFormat="image/jpeg"
                          className="webcam-feed"
                          videoConstraints={videoConstraints}
                        />
                        <div className="scan-overlay"></div>
                      </div>
                      <div className="camera-controls">
                        <button type="button" className="btn-camera-switch" onClick={() => setFacingMode((m) => (m === "user" ? "environment" : "user"))}>
                          <FaSyncAlt />
                        </button>
                        <button type="button" className="btn-capture" onClick={handleFaceScan}>
                          <div className="capture-inner"></div>
                        </button>
                      </div>
                      <p className="cam-hint">Position your face within the frame</p>
                    </div>
                  ) : (
                    <div className="start-camera-state">
                      <div className="icon-wrapper">
                        <FaCamera />
                      </div>
                      <h4>Provide Face Biometrics</h4>
                      <p>
                        {formData.companyId && !isFaceRequired
                          ? "Optional: Your company supports manual attendance without face scan."
                          : "Used for daily attendance and secure access."}
                      </p>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '16px', alignItems: 'center' }}>
                        <button type="button" className="submit-btn" onClick={() => setIsCameraOpen(true)}>
                          Start Camera
                        </button>
                        {formData.companyId && !isFaceRequired && (
                          <button
                            type="button"
                            className="btn-secondary"
                            onClick={() => setStep(2)}
                            style={{ background: '#10b981', color: '#fff', border: 'none', padding: '10px 20px', borderRadius: '10px', fontWeight: 700 }}
                          >
                            Skip Face Scan & Continue to Details ➔
                          </button>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* STEP 2: Details */}
            <div className={`step-content slide-up ${step === 2 ? 'active' : 'hidden'}`}>
              <div className="form-section">
                <h3 className="section-title">Personal Details</h3>

                <div className="field-group" style={{ marginBottom: '18px' }}>
                  <label>Select Organization <span className="req">*</span></label>
                  <div className="input-wrap">
                    <FaBuilding className="field-icon" />
                    <select
                      name="companyId"
                      value={formData.companyId}
                      onChange={(e) => setField("companyId", e.target.value)}
                      required
                      disabled={companiesLoading}
                    >
                      <option value="">{companiesLoading ? "Loading..." : "Choose Organization"}</option>
                      {companies.map((c) => (
                        <option key={c._id || c.id} value={c._id || c.id}>{c.name || c.companyName}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="input-row">
                  <div className="field-group">
                    <label>Full Name <span className="req">*</span></label>
                    <div className="input-wrap">
                      <FaUserTie className="field-icon" />
                      <input type="text" placeholder="John Doe" value={formData.name} onChange={e => setField("name", e.target.value)} required />
                    </div>
                  </div>
                  <div className="field-group">
                    <label>Official Email <span className="req">*</span></label>
                    <div className="input-wrap">
                      <FaEnvelope className="field-icon" />
                      <input type="email" placeholder="john@company.com" value={formData.email} onChange={e => setField("email", e.target.value)} required />
                    </div>
                  </div>
                </div>

                <div className="input-row">
                  <div className="field-group">
                    <label>Mobile Number <span className="req">*</span></label>
                    <div className="input-wrap">
                      <FaPhone className="field-icon" />
                      <input type="tel" placeholder="+91 " value={formData.mobile} onChange={e => setField("mobile", e.target.value)} required />
                    </div>
                  </div>
                  <div className="field-group">
                    <label>Designation <span className="req">*</span></label>
                    <div className="input-wrap">
                      <FaBriefcase className="field-icon" />
                      <input type="text" placeholder="Software Engineer" value={formData.designation} onChange={e => setField("designation", e.target.value)} required />
                    </div>
                  </div>
                </div>

                <div className="field-group" style={{ marginBottom: '18px' }}>
                  <label>Password <span className="req">*</span></label>
                  <div className="input-wrap" style={{ position: "relative" }}>
                    <FaLock className="field-icon" />
                    <input
                      type={showPassword ? "text" : "password"}
                      placeholder="••••••••"
                      value={formData.password}
                      onChange={e => setField("password", e.target.value)}
                      required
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

                <div className="field-group">
                  <label>Profile Photo <span className="req">*</span></label>
                  <div className="file-upload-wrapper">
                    <input type="file" id="profile-upload" accept="image/*" onChange={handleFileChange} required className="hidden-input" />
                    <label htmlFor="profile-upload" className="file-upload-box">
                      {profileImage ? (
                        <span className="file-selected"><FaCheckCircle className="text-green" style={{ marginRight: '8px' }} /> {profileImage.name}</span>
                      ) : (
                        <span><FaImage style={{ marginRight: '8px', color: '#10b981' }} /> Select a photo for your ID card</span>
                      )}
                    </label>
                  </div>
                </div>

                <div className="form-actions mt-6" style={{ display: 'flex', gap: '15px', marginTop: '25px' }}>
                  <button type="button" className="btn-secondary" style={{ flex: 0.3 }} onClick={() => setStep(1)}>
                    Back
                  </button>
                  <button type="submit" className="submit-btn" style={{ margin: 0, flex: 1 }} disabled={loading}>
                    {loading ? <><FaSpinner className="spin" /> Processing...</> : "Complete Registration"}
                  </button>
                </div>

              </div>
            </div>

          </form>

          <p className="login-link text-center" style={{ marginTop: '25px', color: '#94a3b8', fontSize: '0.95rem' }}>
            Already have an account? <Link to="/employee-login" style={{ color: '#10b981', fontWeight: 600, textDecoration: 'none' }}>Sign in here</Link>
          </p>

        </div>
      </div>

      <style>{`
        :root {
          --primary-color: #F4510B;
          --primary-dark: #D94306;
          --bg-color: #FFF9F5;
          --glass-bg: #FFFFFF;
          --glass-border: #EAE5E0;
          --text-dark: #172033;
          --text-light: #64748B;
        }

        .hidden { display: none !important; }
        .spin { animation: spin 1s linear infinite; }
        @keyframes spin { 100% { transform: rotate(360deg); } }

        .dark-reg-page {
          min-height: 100vh;
          background: #FFF9F5;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 48px 20px 64px;
          position: relative;
          overflow: hidden;
          font-family: var(--sh-font, 'Manrope', sans-serif);
        }

        .background-shapes { display: none; }

        .dark-reg-container {
          display: flex;
          width: 100%;
          max-width: 1080px;
          background: #FFFFFF;
          border-radius: 20px;
          box-shadow: 0 20px 44px -12px rgba(23, 32, 51, 0.08);
          border: 1px solid #EAE5E0;
          overflow: hidden;
          z-index: 10;
        }

        .left-panel {
          flex: 0.85;
          background: linear-gradient(155deg, #F4510B 0%, #FF7A32 100%);
          color: #FFFFFF;
          padding: 44px 36px;
          display: flex;
          flex-direction: column;
          justify-content: center;
          position: relative;
        }
        .panel-content { position: relative; z-index: 2; }
        .brand-logo { font-size: 1.5rem; font-weight: 800; display: flex; align-items: center; gap: 10px; margin-bottom: 24px; color: #FFFFFF; }
        .left-panel h1 { font-size: 2.2rem; line-height: 1.15; margin-bottom: 14px; font-weight: 800; color: #FFFFFF; }
        .left-panel p { font-size: 1rem; line-height: 1.6; margin-bottom: 28px; color: #FFF1E8; }
        .feature-list .f-item { display: flex; align-items: center; gap: 10px; margin-bottom: 12px; font-size: 0.96rem; font-weight: 600; color: #FFFFFF; }
        .feature-list .f-item span { color: #FFF1E8; }
        .splash-img { width: 100%; border-radius: 14px; border: 1px solid rgba(255,255,255,0.25); margin-top: 12px; }

        .right-panel {
          flex: 1.25;
          padding: 40px 36px;
          overflow-y: auto;
          max-height: 85vh;
        }

        .form-header { margin-bottom: 24px; text-align: center; }
        .form-header h2 { font-size: 1.65rem; font-weight: 800; color: #172033; margin: 0 0 6px; }
        .form-header p { color: #64748B; margin: 0; font-size: 0.94rem; }

        .stepper { display: flex; align-items: center; justify-content: space-between; margin-bottom: 28px; padding: 0 8%; }
        .step { display: flex; flex-direction: column; align-items: center; gap: 6px; cursor: pointer; opacity: 0.45; }
        .step.active { opacity: 1; }
        .step-circle {
          width: 34px; height: 34px; border-radius: 50%;
          background: #FFF9F5; color: #64748B; border: 1px solid #EAE5E0;
          display: flex; align-items: center; justify-content: center; font-weight: 700; font-size: 0.9rem;
        }
        .step.active .step-circle { background: #FFF1E8; color: #F4510B; border-color: #F4510B; }
        .step span { font-weight: 700; font-size: 0.84rem; color: #172033; }
        .step-line { flex: 1; height: 2px; background: #EAE5E0; margin: 0 16px; position: relative; top: -10px; }

        .form-section { margin-bottom: 24px; }
        .section-title { font-size: 0.95rem; color: #F4510B; border-bottom: 1px solid #EAE5E0; padding-bottom: 8px; margin-bottom: 8px; text-transform: uppercase; letter-spacing: 0.5px; font-weight: 800; }
        .section-sub { color: #64748B; font-size: 0.92rem; margin-bottom: 18px; }

        .camera-box {
          background: #FFF9F5; border: 1.5px dashed #EAE5E0; border-radius: 16px;
          padding: 24px; min-height: 300px; display: flex; align-items: center; justify-content: center; flex-direction: column;
        }
        .start-camera-state { text-align: center; }
        .icon-wrapper {
          width: 64px; height: 64px; background: #FFF1E8; border-radius: 16px;
          display: flex; align-items: center; justify-content: center; font-size: 1.8rem; color: #F4510B;
          margin: 0 auto 14px;
        }
        .start-camera-state h4 { font-size: 1.08rem; font-weight: 700; margin: 0 0 4px 0; color: #172033; }
        .start-camera-state p { font-size: 0.9rem; color: #64748B; margin: 0; }

        .active-camera { width: 100%; display: flex; flex-direction: column; align-items: center; }
        .camera-frame { position: relative; width: 230px; height: 230px; border-radius: 50%; overflow: hidden; border: 3px solid #F4510B; margin-bottom: 14px; }
        .webcam-feed { width: 100%; height: 100%; object-fit: cover; }
        .scan-overlay { position: absolute; inset: 0; background: linear-gradient(180deg, transparent 0%, rgba(244, 81, 11, 0.16) 50%, transparent 100%); animation: scan 2s linear infinite; }
        @keyframes scan { 0% { transform: translateY(-100%); } 100% { transform: translateY(100%); } }

        .camera-controls { display: flex; align-items: center; gap: 14px; margin-bottom: 10px; }
        .btn-capture { width: 58px; height: 58px; border-radius: 50%; background: #FFFFFF; border: 2px solid #F4510B; padding: 4px; cursor: pointer; }
        .capture-inner { width: 100%; height: 100%; border-radius: 50%; background: #F4510B; }
        .btn-camera-switch { width: 42px; height: 42px; border-radius: 50%; background: #FFFFFF; border: 1px solid #EAE5E0; color: #172033; display: flex; align-items: center; justify-content: center; cursor: pointer; }
        .cam-hint { font-size: 0.85rem; color: #64748B; font-weight: 500; }

        .scanned-result { text-align: center; }
        .image-ring { position: relative; width: 136px; height: 136px; margin: 0 auto 12px; }
        .image-ring img { width: 100%; height: 100%; border-radius: 50%; object-fit: cover; border: 3px solid #059669; }
        .success-badge { position: absolute; bottom: 2px; right: 2px; background: #FFFFFF; border-radius: 50%; width: 30px; height: 30px; display: flex; align-items: center; justify-content: center; font-size: 1.1rem; color: #059669; border: 1px solid #EAE5E0; }
        .success-text { font-weight: 700; color: #059669; font-size: 1rem; margin-bottom: 14px; }
        .action-buttons { display: flex; gap: 10px; justify-content: center; }

        .input-row { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-bottom: 16px; }
        .field-group { display: flex; flex-direction: column; gap: 6px; width: 100%; }
        label { font-size: 0.86rem; font-weight: 700; color: #172033; }
        .req { color: #DC2626; }
        .input-wrap { position: relative; }
        .input-wrap input, .input-wrap select {
          width: 100%; padding: 11px 14px 11px 40px; border: 1px solid #EAE5E0; border-radius: 10px;
          font-size: 0.94rem; color: #172033; background: #FFFFFF; font-family: inherit; box-sizing: border-box;
        }
        .input-wrap input:focus, .input-wrap select:focus {
          border-color: #F4510B; box-shadow: 0 0 0 3px rgba(244, 81, 11, 0.12); outline: none;
        }
        .field-icon { position: absolute; left: 13px; top: 50%; transform: translateY(-50%); color: #F4510B; font-size: 1rem; pointer-events: none; }

        .hidden-input { display: none; }
        .file-upload-box {
          display: flex; align-items: center; justify-content: center; padding: 13px;
          background: #FFF9F5; border: 1px dashed #EAE5E0; border-radius: 10px; cursor: pointer;
          font-size: 0.9rem; font-weight: 600; color: #64748B;
        }
        .file-upload-box:hover { border-color: #F4510B; color: #172033; }
        .file-selected { display: flex; align-items: center; color: #172033; }

        .submit-btn {
          width: 100%; padding: 13px; background: #F4510B; color: #FFFFFF; font-size: 0.98rem;
          font-weight: 700; border: none; border-radius: 10px; cursor: pointer; font-family: inherit;
          display: flex; align-items: center; justify-content: center; gap: 8px;
          box-shadow: 0 6px 16px rgba(244, 81, 11, 0.22);
        }
        .submit-btn:hover { background: #D94306; }
        .submit-btn:disabled { background: #CBD5E1; box-shadow: none; cursor: not-allowed; }

        .btn-secondary {
          background: #FFFFFF; color: #172033; padding: 11px 18px; border: 1px solid #EAE5E0;
          border-radius: 10px; font-weight: 700; font-size: 0.92rem; cursor: pointer; font-family: inherit;
          display: flex; align-items: center; justify-content: center; gap: 8px;
        }
        .btn-secondary:hover { border-color: #F4510B; color: #F4510B; }

        @media (max-width: 900px) {
          .dark-reg-container { flex-direction: column; max-width: 580px; }
          .left-panel { padding: 32px 24px; }
          .right-panel { padding: 28px 20px; max-height: none; }
          .input-row { grid-template-columns: 1fr; }
        }
      `}</style>
    </div>
  );
};

export default Register;
