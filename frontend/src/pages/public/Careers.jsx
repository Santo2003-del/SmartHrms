import React, { useEffect, useMemo, useState } from "react";
import { useParams, useSearchParams } from "react-router-dom";
import API from "../../services/api";
import ApplicationModal from "../../components/Modals/ApplicationModal";
import SeoHead from "../../components/Common/SeoHead";
import { CareersVisual } from "../../components/Landing/VisualShowcase";
import "./Careers.css";
import {
  LuArrowRight,
  LuBriefcase,
  LuBuilding2,
  LuClock,
  LuFilter,
  LuGraduationCap,
  LuHeart,
  LuIndianRupee,
  LuLaptop,
  LuLoader,
  LuMapPin,
  LuRocket,
  LuSearch,
  LuUsers,
  LuX
} from "react-icons/lu";
import { toast } from "react-toastify";

const timeAgo = (iso) => {
  if (!iso) return "Recently";
  const t = new Date(iso).getTime();
  if (!Number.isFinite(t)) return "Recently";
  const diff = Date.now() - t;
  const mins = Math.floor(diff / 60000);
  if (mins < 2) return "Just now";
  if (mins < 60) return `${mins} min ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs} hr ago`;
  const days = Math.floor(hrs / 24);
  if (days < 30) return `${days} day${days > 1 ? "s" : ""} ago`;
  const months = Math.floor(days / 30);
  return `${months} month${months > 1 ? "s" : ""} ago`;
};

const stageClass = (s = "") => {
  const key = String(s || "").toLowerCase();
  if (key.includes("reject")) return "sh-stage-reject";
  if (key.includes("hire")) return "sh-stage-hire";
  if (key.includes("offer")) return "sh-stage-offer";
  if (key.includes("interview") || key.includes("screen")) return "sh-stage-interview";
  return "sh-stage-default";
};

const Careers = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedJob, setSelectedJob] = useState(null);

  const { companyId } = useParams();
  const [searchParams] = useSearchParams();
  const queryCompanyId = searchParams.get("companyId");
  const targetCompanyId = companyId || queryCompanyId;

  const [showStatusModal, setShowStatusModal] = useState(false);
  const [statusForm, setStatusForm] = useState({ email: "", applicationId: "" });
  const [statusLoading, setStatusLoading] = useState(false);
  const [statusResult, setStatusResult] = useState(null);

  const [filters, setFilters] = useState({
    types: new Set(),
    remoteOnly: false,
    dept: new Set(),
    sort: "newest"
  });

  useEffect(() => {
    fetchPublicJobs();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [targetCompanyId]);

  const fetchPublicJobs = async () => {
    try {
      setLoading(true);
      const url = targetCompanyId
        ? `/recruitment/public/jobs?companyId=${targetCompanyId}`
        : `/recruitment/public/jobs`;

      const res = await API.get(url);
      setJobs(Array.isArray(res.data) ? res.data : []);
    } catch (error) {
      console.error("Failed to load jobs", error);
    } finally {
      setLoading(false);
    }
  };

  const handleApplied = (payload) => {
    if (!payload?.trackId) return;
    setStatusForm({ email: payload.email || "", applicationId: payload.trackId });
    setStatusResult(null);
    setShowStatusModal(true);
  };

  useEffect(() => {
    if (!showStatusModal) return;
    try {
      const saved = JSON.parse(localStorage.getItem("last_application_track") || "null");
      if (saved?.trackId) {
        setStatusForm((p) => ({
          email: p.email || saved.email || "",
          applicationId: p.applicationId || saved.trackId || ""
        }));
      }
    } catch (_) {}
  }, [showStatusModal]);

  const handleCheckStatus = async (e) => {
    e.preventDefault();
    try {
      setStatusLoading(true);
      const res = await API.post("/recruitment/public/check-status", statusForm);
      setStatusResult(res.data);
    } catch (e2) {
      toast.error(e2.response?.data?.message || "Invalid details or Application not found.");
      setStatusResult(null);
    } finally {
      setStatusLoading(false);
    }
  };

  const departments = useMemo(() => {
    const set = new Set();
    jobs.forEach((j) => {
      const d = String(j.department || "").trim();
      if (d) set.add(d);
    });
    return Array.from(set).sort((a, b) => a.localeCompare(b));
  }, [jobs]);

  const employmentTypes = useMemo(() => {
    const set = new Set();
    jobs.forEach((j) => {
      const t = String(j.employmentType || "").trim();
      if (t) set.add(t);
    });
    return Array.from(set);
  }, [jobs]);

  const filteredJobs = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();

    const list = jobs.filter((job) => {
      const title = String(job.title || "").toLowerCase();
      const dept = String(job.department || "").toLowerCase();
      const loc = String(job.location || "").toLowerCase();
      const company = String(job.companyId?.name || job.companyId?.companyName || "").toLowerCase();

      const matchesTerm =
        !term ||
        title.includes(term) ||
        dept.includes(term) ||
        loc.includes(term) ||
        company.includes(term);

      if (!matchesTerm) return false;
      if (filters.types.size > 0 && !filters.types.has(String(job.employmentType || ""))) return false;
      if (filters.remoteOnly) {
        const isRemote = loc.includes("remote") || loc.includes("work from home") || loc.includes("wfh");
        if (!isRemote) return false;
      }
      if (filters.dept.size > 0 && !filters.dept.has(String(job.department || ""))) return false;
      return true;
    });

    list.sort((a, b) => {
      const da = new Date(a.createdAt || 0).getTime();
      const db = new Date(b.createdAt || 0).getTime();
      return filters.sort === "oldest" ? da - db : db - da;
    });

    return list;
  }, [jobs, searchTerm, filters]);

  const toggleSet = (key, value) => {
    setFilters((p) => {
      const next = new Set(p[key]);
      if (next.has(value)) next.delete(value);
      else next.add(value);
      return { ...p, [key]: next };
    });
  };

  const resetFilters = () => {
    setSearchTerm("");
    setFilters({ types: new Set(), remoteOnly: false, dept: new Set(), sort: "newest" });
  };

  return (
    <div className="career-page-wrapper">
      <SeoHead
        title="Careers & Open Positions"
        description="Explore open positions on SmartHrms Careers, submit applications with resume upload, and track application status in real time."
        path="/careers"
      />

      {/* HERO */}
      <section className="careers-hero">
        <div className="careers-container hero-split">
          <div>
            <span className="sh-eyebrow">Careers</span>
            <h1 className="sh-h1" style={{ marginTop: 14 }}>
              Build Your Career <span className="sh-accent">With Us</span>
            </h1>
            <p className="sh-lead" style={{ marginTop: 14 }}>
              Discover open roles across participating organizations, apply with your resume, and follow your application progress via Track ID.
            </p>

            <div className="search-hero-box">
              <LuSearch size={18} color="#64748B" />
              <input
                type="search"
                aria-label="Search open jobs"
                placeholder="Search job title, department, location, or company..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <button
                type="button"
                className="sh-btn-secondary"
                style={{ padding: "8px 14px", fontSize: "0.84rem" }}
                onClick={() => setShowStatusModal(true)}
              >
                Track Application
              </button>
            </div>
          </div>

          <CareersVisual />
        </div>
      </section>

      {/* JOB DIRECTORY */}
      <section className="careers-container">
        <div className="careers-main-grid">
          <aside className="filter-sidebar" aria-label="Job filters">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ display: "inline-flex", alignItems: "center", gap: 7, fontWeight: 800, color: "#172033" }}>
                <LuFilter size={16} color="#F4510B" /> Filters
              </span>
              <button
                type="button"
                onClick={resetFilters}
                style={{ background: "none", border: "none", color: "#F4510B", fontWeight: 700, cursor: "pointer", fontSize: "0.82rem" }}
              >
                Reset
              </button>
            </div>

            <div className="filter-group">
              <div style={{ fontSize: "0.82rem", fontWeight: 700, color: "#64748B", marginBottom: 8 }}>Work Mode</div>
              <label>
                <input
                  type="checkbox"
                  checked={filters.remoteOnly}
                  onChange={(e) => setFilters((p) => ({ ...p, remoteOnly: e.target.checked }))}
                />
                Remote / WFH Only
              </label>
            </div>

            {employmentTypes.length > 0 && (
              <div className="filter-group">
                <div style={{ fontSize: "0.82rem", fontWeight: 700, color: "#64748B", marginBottom: 8 }}>Job Type</div>
                {employmentTypes.map((type) => (
                  <label key={type}>
                    <input
                      type="checkbox"
                      checked={filters.types.has(type)}
                      onChange={() => toggleSet("types", type)}
                    />
                    {type}
                  </label>
                ))}
              </div>
            )}

            {departments.length > 0 && (
              <div className="filter-group">
                <div style={{ fontSize: "0.82rem", fontWeight: 700, color: "#64748B", marginBottom: 8 }}>Department</div>
                {departments.map((d) => (
                  <label key={d}>
                    <input
                      type="checkbox"
                      checked={filters.dept.has(d)}
                      onChange={() => toggleSet("dept", d)}
                    />
                    {d}
                  </label>
                ))}
              </div>
            )}

            <div className="filter-group">
              <div style={{ fontSize: "0.82rem", fontWeight: 700, color: "#64748B", marginBottom: 8 }}>Sort By</div>
              <select
                value={filters.sort}
                onChange={(e) => setFilters((p) => ({ ...p, sort: e.target.value }))}
                style={{ width: "100%", padding: "8px 10px", borderRadius: 8, border: "1px solid #EAE5E0", fontFamily: "inherit" }}
              >
                <option value="newest">Newest First</option>
                <option value="oldest">Oldest First</option>
              </select>
            </div>
          </aside>

          <div>
            <div style={{ marginBottom: 16, fontSize: "0.9rem", color: "#64748B", fontWeight: 600 }}>
              Showing <strong style={{ color: "#172033" }}>{filteredJobs.length}</strong> open position{filteredJobs.length === 1 ? "" : "s"}
            </div>

            {loading ? (
              <div className="sh-card" style={{ padding: 48, textAlign: "center", color: "#64748B" }}>
                <LuLoader size={28} color="#F4510B" />
                <p style={{ marginTop: 12 }}>Loading open positions...</p>
              </div>
            ) : filteredJobs.length === 0 ? (
              <div className="sh-card" style={{ padding: 48, textAlign: "center" }}>
                <LuBriefcase size={36} color="#F4510B" style={{ margin: "0 auto 12px" }} />
                <h2 className="sh-h3">No open positions match your current criteria</h2>
                <p style={{ color: "#64748B", margin: "8px 0 20px" }}>
                  There are currently no matching vacancies listed. Try clearing filters or check back soon.
                </p>
                {(searchTerm || filters.remoteOnly || filters.types.size > 0 || filters.dept.size > 0) && (
                  <button type="button" className="sh-btn-secondary" onClick={resetFilters}>
                    Clear All Filters
                  </button>
                )}
              </div>
            ) : (
              <div className="job-grid">
                {filteredJobs.map((job) => (
                  <article key={job._id} className="job-card-modern">
                    <div className="job-head">
                      <div className="company-logo-box">
                        {(job.companyId?.name || job.companyId?.companyName || "C").charAt(0)}
                      </div>
                      <div>
                        <h2 className="job-title-text">{job.title}</h2>
                        <p className="job-company-text">
                          <LuBuilding2 size={13} />
                          {job.companyId?.name || job.companyId?.companyName || "Hiring Organization"}
                        </p>
                      </div>
                      {job.employmentType && <span className="job-type-tag">{job.employmentType}</span>}
                    </div>

                    <div className="job-details-row">
                      <span className="detail-item"><LuBriefcase size={13} /> {job.experience || "Fresher"}</span>
                      <span className="detail-item"><LuMapPin size={13} /> {job.location || "Remote"}</span>
                      <span className="detail-item"><LuIndianRupee size={13} /> {job.salaryRange || "Competitive"}</span>
                      {job.passingYear && (
                        <span className="detail-item"><LuGraduationCap size={13} /> Batch {job.passingYear}</span>
                      )}
                    </div>

                    <p className="job-desc">{(job.description || "").substring(0, 150)}...</p>

                    {Array.isArray(job.skills) && job.skills.length > 0 && (
                      <div className="job-tags">
                        {job.skills.slice(0, 4).map((skill, i) => (
                          <span key={i} className="tag-pill">{skill}</span>
                        ))}
                      </div>
                    )}

                    <div className="job-footer-row">
                      <span className="posted-date"><LuClock size={13} /> {timeAgo(job.createdAt)}</span>
                      <button type="button" className="sh-btn-primary" style={{ padding: "8px 14px", fontSize: "0.85rem" }} onClick={() => setSelectedJob(job)}>
                        Apply Now <LuArrowRight size={14} />
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* WHY JOIN US */}
      <section className="why-join-section">
        <div className="careers-container">
          <div style={{ textAlign: "center", maxWidth: 600, margin: "0 auto" }}>
            <h2 className="sh-h2">Why Work With Us</h2>
            <p className="sh-lead" style={{ marginTop: 8 }}>Transparent hiring, structured onboarding, and collaborative teams.</p>
          </div>
          <div className="benefits-grid">
            {[
              { icon: LuRocket, title: "Meaningful Work", desc: "Contribute to real software and operational impact." },
              { icon: LuHeart, title: "People-First Culture", desc: "Supportive policies built around fairness and clarity." },
              { icon: LuUsers, title: "Collaborative Teams", desc: "Work closely with engineering, HR, and product teams." },
              { icon: LuLaptop, title: "Flexible Balance", desc: "Structured leave and WFH workflows backed by clear expectations." }
            ].map((b) => {
              const Icon = b.icon;
              return (
                <div key={b.title} className="benefit-card">
                  <span style={{ width: 40, height: 40, borderRadius: 10, background: "#FFF1E8", display: "grid", placeItems: "center" }}>
                    <Icon size={18} color="#F4510B" />
                  </span>
                  <h3>{b.title}</h3>
                  <p>{b.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* STATUS MODAL */}
      {showStatusModal && (
        <div className="careers-modal-backdrop" onClick={() => setShowStatusModal(false)}>
          <div className="careers-modal-card" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
              <h3 className="sh-h3">Track Application Status</h3>
              <button
                type="button"
                onClick={() => setShowStatusModal(false)}
                aria-label="Close modal"
                style={{ background: "none", border: "none", cursor: "pointer", color: "#64748B" }}
              >
                <LuX size={20} />
              </button>
            </div>
            <form onSubmit={handleCheckStatus} style={{ display: "grid", gap: 14 }}>
              <div>
                <label style={{ display: "block", fontSize: "0.84rem", fontWeight: 700, marginBottom: 5 }}>Registered Email</label>
                <input
                  type="email"
                  required
                  placeholder="candidate@example.com"
                  value={statusForm.email}
                  onChange={(e) => setStatusForm({ ...statusForm, email: e.target.value })}
                  style={{ width: "100%", padding: "10px 12px", borderRadius: 10, border: "1px solid #EAE5E0", fontFamily: "inherit" }}
                />
              </div>
              <div>
                <label style={{ display: "block", fontSize: "0.84rem", fontWeight: 700, marginBottom: 5 }}>Track ID</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. APP-123456-78"
                  value={statusForm.applicationId}
                  onChange={(e) => setStatusForm({ ...statusForm, applicationId: e.target.value })}
                  style={{ width: "100%", padding: "10px 12px", borderRadius: 10, border: "1px solid #EAE5E0", fontFamily: "inherit" }}
                />
              </div>
              <button type="submit" className="sh-btn-primary" disabled={statusLoading}>
                {statusLoading ? "Checking..." : "Check Status"}
              </button>
            </form>

            {statusResult && (
              <div style={{ marginTop: 18, padding: 14, borderRadius: 12, background: "#FFF9F5", border: "1px solid #EAE5E0" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <strong style={{ color: "#172033" }}>{statusResult.jobTitle}</strong>
                  <span className={`sh-stage-pill ${stageClass(statusResult.stage)}`}>{statusResult.stage}</span>
                </div>
                <div style={{ fontSize: "0.8rem", color: "#64748B", marginTop: 6 }}>
                  Last Updated: {new Date(statusResult.updatedAt).toLocaleDateString()}
                </div>
                {statusResult.feedback && (
                  <div style={{ fontSize: "0.88rem", color: "#334155", marginTop: 8 }}>{statusResult.feedback}</div>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {selectedJob && (
        <ApplicationModal
          job={selectedJob}
          onClose={() => setSelectedJob(null)}
          onApplied={handleApplied}
        />
      )}
    </div>
  );
};

export default Careers;
