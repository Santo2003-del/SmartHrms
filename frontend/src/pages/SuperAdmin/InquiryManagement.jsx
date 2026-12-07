import React, { useState, useEffect, useMemo } from 'react';
import API from '../../services/api';
import { toast } from 'react-toastify';
import {
  FaSearch, FaFilter, FaSync,
  FaEnvelope, FaPhone, FaMapMarkerAlt, FaTrash, FaEdit, FaSave, FaBan,
  FaSpinner, FaCheck, FaBuilding, FaClipboardList, FaMoneyBillWave, FaPlay
} from 'react-icons/fa';

const STATUS_COLORS = {
  'Pending Review': 'orange',
  'Approved': '#10b981',
  'Payment Requested': '#3b82f6',
  'Payment Under Verification': '#8b5cf6',
  'Active': '#10b981',
  'Rejected': '#ef4444',
  'Renewal Requested': '#f59e0b',
  'Expired': '#64748b',
  'Suspended': '#ef4444',
  'Pending': 'orange'
};

const InquiryManagement = () => {
  const [inquiries, setInquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('All');

  // Modal State
  const [showManage, setShowManage] = useState(false);
  const [selected, setSelected] = useState(null);
  const [manageForm, setManageForm] = useState({});

  useEffect(() => { fetchInquiries(); }, []);

  const fetchInquiries = async () => {
    try {
      setLoading(true);
      const res = await API.get('/superadmin/inquiries'); // Use dedicated endpoint
      const data = res.data.inquiries || (Array.isArray(res.data) ? res.data : []);
      setInquiries(data);
    } catch (err) {
      console.error("Fetch Inquiries Error:", err);
      toast.error('Sync failed');
    } finally {
      setLoading(false);
    }
  };

  const defaultDaysForPlan = (plan = '') => {
    const p = String(plan).toLowerCase();
    if (p.includes('annual')) return 365;
    if (p.includes('quarter')) return 90;
    if (p.includes('trial') || !p) return 15;
    return 30;
  };

  const handleManage = (inq) => {
    const initialPlan = inq.plan || 'Free Trial';
    setSelected(inq);
    setManageForm({
      plan: initialPlan,
      notes: inq.notes || '',
      paymentRef: inq.paymentRef || '',
      paymentAmount: inq.paymentAmount || '',
      paymentDate: inq.paymentDate || new Date().toISOString().substring(0, 10),
      durationDays: defaultDaysForPlan(initialPlan)
    });
    setShowManage(true);
  };

  const handleUpdateStatus = async (statusId, actionData = {}) => {
    try {
      await API.post(`/superadmin/inquiry/${selected._id}/action`, { status: statusId, ...actionData });
      toast.success("Inquiry updated successfully ✅");
      setShowManage(false);
      fetchInquiries();
    } catch (err) {
      toast.error(err?.response?.data?.message || "Action Failed");
    }
  };

  const submitProvision = async () => {
    try {
      await API.post(`/superadmin/inquiry/${selected._id}/provision`, { 
        plan: manageForm.plan,
        durationDays: manageForm.durationDays 
      });
      toast.success("Company provisioned successfully ✅");
      setShowManage(false);
      fetchInquiries();
    } catch (err) {
      toast.error(err?.response?.data?.message || "Provisioning Failed");
    }
  };

  const filteredData = useMemo(() => {
    return inquiries.filter((item) => {
      const company = (item.companyName || '').toLowerCase();
      const email = (item.email || '').toLowerCase();
      const status = (item.status || 'Pending');

      const matchesSearch = company.includes(searchTerm.toLowerCase()) || email.includes(searchTerm.toLowerCase());
      const matchesFilter = filterStatus === 'All' ? true : status === filterStatus;

      return matchesSearch && matchesFilter;
    });
  }, [inquiries, searchTerm, filterStatus]);

  return (
    <div className="sa-content">
      <div className="sa-page-head">
        <div>
          <h2>Partner Inquiries &amp; Subscriptions</h2>
          <p>Review free-trial requests, offline payments, and workspace activations</p>
        </div>
      </div>

      <div className="sa-card">
        {/* CONTROLS */}
        <div style={{ display: 'flex', gap: '16px', marginBottom: '24px', flexWrap: 'wrap' }}>
          <div style={{ flex: 1, position: 'relative', minWidth: '200px' }}>
            <FaSearch style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
            <input
              placeholder="Search by company or email..."
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              style={{ width: '100%', padding: '10px 10px 10px 35px', borderRadius: '8px', border: '1px solid #e2e8f0', outline: 'none' }}
            />
          </div>
          <div style={{ position: 'relative', minWidth: '150px' }}>
            <FaFilter style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
            <select
              value={filterStatus}
              onChange={e => setFilterStatus(e.target.value)}
              style={{ width: '100%', padding: '10px 10px 10px 35px', borderRadius: '8px', border: '1px solid #e2e8f0', outline: 'none', background: 'white' }}
            >
              <option value="All">All Status</option>
              {Object.keys(STATUS_COLORS).map(st => <option key={st} value={st}>{st}</option>)}
            </select>
          </div>
          <button className="sa-btn sa-btn-outline" onClick={fetchInquiries}>
            <FaSync className={loading ? "spin" : ""} /> Refresh
          </button>
        </div>

        {/* LIST */}
        <div className="sad-table-wrap">
          {loading ? (
            <div style={{ textAlign: 'center', padding: '40px', color: '#94a3b8' }}><FaSpinner className="spin" /> Loading...</div>
          ) : filteredData.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '40px', color: '#94a3b8' }}>No records found.</div>
          ) : (
            <table className="sa-table" style={{ minWidth: '760px' }}>
              <thead>
                <tr>
                  <th>Company</th>
                  <th>Plan</th>
                  <th>Contact</th>
                  <th>Date</th>
                  <th>Status</th>
                  <th style={{ textAlign: 'right' }}>Action</th>
                </tr>
              </thead>
              <tbody>
                {filteredData.map(inq => (
                  <tr key={inq._id}>
                    <td style={{ fontWeight: '600' }}>{inq.companyName}</td>
                    <td>
                      <span style={{ background: '#fff1e8', color: '#f4510b', padding: '4px 10px', borderRadius: '6px', fontSize: '0.82rem', fontWeight: 600, whiteSpace: 'nowrap' }}>
                        {inq.plan || 'Free Trial'}
                      </span>
                    </td>
                    <td style={{ color: '#475569' }}>
                      <div>{inq.contactPerson}</div>
                      <div style={{ fontSize: '0.8rem', color: '#94a3b8' }}>{inq.email}</div>
                    </td>
                    <td style={{ color: '#475569', whiteSpace: 'nowrap' }}>{new Date(inq.createdAt).toLocaleDateString()}</td>
                    <td>
                      <span style={{
                        background: `${STATUS_COLORS[inq.status] || 'grey'}20`,
                        color: STATUS_COLORS[inq.status] || 'grey',
                        padding: '4px 10px', borderRadius: '999px', fontSize: '0.8rem', fontWeight: '600', whiteSpace: 'nowrap'
                      }}>
                        {inq.status}
                      </span>
                    </td>
                    <td style={{ textAlign: 'right' }}>
                      <button className="sa-btn sa-btn-outline" style={{ padding: '6px 12px', fontSize: '0.85rem' }} onClick={() => handleManage(inq)}>
                        Manage
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>

      {/* MANAGE MODAL */}
      {showManage && selected && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100 }}>
          <div className="sa-card" style={{ width: '90%', maxWidth: '550px', maxHeight: '90vh', overflowY: 'auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h3 style={{ margin: 0 }}>Manage Subscription: {selected.companyName}</h3>
              <button onClick={() => setShowManage(false)} style={{ background: 'none', border: 'none', fontSize: '1.2rem', cursor: 'pointer' }}>&times;</button>
            </div>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginBottom: '20px', fontSize: '0.9rem', color: '#475569' }}>
              <div><strong>Email:</strong> {selected.email}</div>
              <div><strong>Phone:</strong> {selected.mobile}</div>
              <div><strong>Current Status:</strong> {selected.status}</div>
              <div><strong>Requested Plan:</strong> {selected.plan || 'Free Trial'}</div>
            </div>

            <div style={{ borderTop: '1px solid #e2e8f0', margin: '20px 0' }}></div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '20px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.9rem', marginBottom: '4px', fontWeight: '600' }}>Override Plan</label>
                <select
                  value={manageForm.plan}
                  onChange={e => {
                    const nextPlan = e.target.value;
                    setManageForm({
                      ...manageForm,
                      plan: nextPlan,
                      durationDays: defaultDaysForPlan(nextPlan)
                    });
                  }}
                  style={{ width: '100%', padding: '8px', borderRadius: '6px', border: '1px solid #e2e8f0', outline: 'none' }}
                >
                  <option value="Free Trial">Free Trial (15 Days)</option>
                  <option value="Quarterly Plan">Quarterly Plan (90 Days)</option>
                  <option value="Annual Plan">Annual Plan (365 Days)</option>
                  <option value="Enterprise">Enterprise (Custom Days)</option>
                </select>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.9rem', marginBottom: '4px', fontWeight: '600' }}>Admin Notes (Reason for change)</label>
                <textarea rows="2" value={manageForm.notes} onChange={e => setManageForm({ ...manageForm, notes: e.target.value })} style={{ width: '100%', padding: '8px', borderRadius: '6px', border: '1px solid #e2e8f0', outline: 'none' }} placeholder="Notes visible to admins only"></textarea>
              </div>

              {(selected.status === 'Pending Review' || selected.status === 'Pending') && (
                <div style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
                  <button className="sa-btn sa-btn-outline" style={{ flex: 1, borderColor: '#ef4444', color: '#ef4444' }} onClick={() => handleUpdateStatus('Rejected', { notes: manageForm.notes })}>Reject</button>
                  <button className="sa-btn sa-btn-primary" style={{ flex: 1 }} onClick={() => handleUpdateStatus('Payment Requested', { plan: manageForm.plan, notes: manageForm.notes })}>Approve & Request Payment</button>
                  <button className="sa-btn" style={{ flex: 1, background: '#10b981', color: '#fff' }} onClick={() => handleUpdateStatus('Approved', { plan: manageForm.plan, notes: manageForm.notes })}>Approve (No Payment)</button>
                </div>
              )}

              {(selected.status === 'Payment Requested' || selected.status === 'Payment Under Verification' || selected.status === 'Renewal Requested') && (
                <div style={{ background: '#fff9f5', padding: '15px', borderRadius: '8px', border: '1px solid #eae5e0' }}>
                  <h4 style={{ margin: '0 0 10px 0', fontSize: '0.95rem', color: '#172033' }}><FaMoneyBillWave /> Confirm Offline Payment</h4>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '10px', marginBottom: '10px' }}>
                    <input placeholder="Offline Ref / UTR" value={manageForm.paymentRef} onChange={e => setManageForm({ ...manageForm, paymentRef: e.target.value })} style={{ padding: '8px', borderRadius: '4px', border: '1px solid #ccc' }} />
                    <input placeholder="Amount (₹)" type="number" value={manageForm.paymentAmount} onChange={e => setManageForm({ ...manageForm, paymentAmount: e.target.value })} style={{ padding: '8px', borderRadius: '4px', border: '1px solid #ccc' }} />
                    <input placeholder="Valid Days" type="number" min="1" value={manageForm.durationDays} onChange={e => setManageForm({ ...manageForm, durationDays: e.target.value })} style={{ padding: '8px', borderRadius: '4px', border: '1px solid #ccc' }} />
                  </div>
                  <button
                    className="sa-btn sa-btn-primary"
                    style={{ width: '100%' }}
                    onClick={() =>
                      handleUpdateStatus(selected.companyId ? 'Active' : 'Approved', {
                        plan: manageForm.plan,
                        paymentRef: manageForm.paymentRef,
                        paymentAmount: manageForm.paymentAmount,
                        durationDays: manageForm.durationDays,
                        notes: manageForm.notes
                      })
                    }
                  >
                    {selected.companyId
                      ? `Confirm Offline Payment & Activate (${manageForm.durationDays} Days)`
                      : 'Verify Offline Payment & Approve'}
                  </button>
                </div>
              )}

              {selected.status === 'Approved' && (
                <div style={{ background: '#eff6ff', padding: '15px', borderRadius: '8px', border: '1px solid #bfdbfe' }}>
                  <h4 style={{ margin: '0 0 10px 0', fontSize: '0.95rem', color: '#1e40af' }}><FaPlay /> Provision Company</h4>
                  <p style={{ fontSize: '0.85rem', color: '#3b82f6', marginBottom: '15px' }}>Free Trial defaults to 15 days. Provision the account to activate and email credentials.</p>
                  <div style={{ marginBottom: '10px' }}>
                    <label style={{ display: 'block', fontSize: '0.85rem', marginBottom: '4px' }}>Subscription Duration (Days)</label>
                    <input type="number" min="1" value={manageForm.durationDays} onChange={e => setManageForm({ ...manageForm, durationDays: e.target.value })} style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ccc' }} />
                  </div>
                  <button className="sa-btn" style={{ width: '100%', background: '#10b981', color: '#fff' }} onClick={submitProvision}>
                    Provision Account Now ({manageForm.durationDays} Days)
                  </button>
                </div>
              )}

              {(selected.status === 'Active' || selected.status === 'Expired' || selected.status === 'Suspended') && (
                <div style={{ display: 'grid', gap: '10px', marginTop: '10px' }}>
                  {(selected.status === 'Expired' || selected.status === 'Suspended') && (
                    <div style={{ background: '#fff9f5', padding: '12px', borderRadius: '8px', border: '1px solid #eae5e0' }}>
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', marginBottom: '8px' }}>
                        <input placeholder="Offline Ref / UTR" value={manageForm.paymentRef} onChange={e => setManageForm({ ...manageForm, paymentRef: e.target.value })} style={{ padding: '8px', borderRadius: '4px', border: '1px solid #ccc' }} />
                        <input placeholder="Activate Days" type="number" min="1" value={manageForm.durationDays} onChange={e => setManageForm({ ...manageForm, durationDays: e.target.value })} style={{ padding: '8px', borderRadius: '4px', border: '1px solid #ccc' }} />
                      </div>
                      <button
                        className="sa-btn sa-btn-primary"
                        style={{ width: '100%' }}
                        onClick={() =>
                          handleUpdateStatus('Active', {
                            plan: manageForm.plan,
                            paymentRef: manageForm.paymentRef,
                            paymentAmount: manageForm.paymentAmount,
                            durationDays: manageForm.durationDays,
                            notes: manageForm.notes
                          })
                        }
                      >
                        Confirm Offline Payment & Reactivate ({manageForm.durationDays} Days)
                      </button>
                    </div>
                  )}
                  {selected.status !== 'Suspended' && (
                    <button className="sa-btn sa-btn-outline" style={{ borderColor: '#ef4444', color: '#ef4444' }} onClick={() => handleUpdateStatus('Suspended')}>
                      Suspend Access
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default InquiryManagement;