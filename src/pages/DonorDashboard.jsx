import { useMemo, useState } from 'react';
import {
  Package, CheckCircle2, Clock, Plus, Pencil, Trash2,
  Eye, Check, X, Inbox, Utensils, Search,
} from 'lucide-react';
import { useAuth } from '../lib/auth.jsx';
import { useToast } from '../lib/toast.jsx';
import {
  getDonations, addDonation, updateDonation, deleteDonation,
  getRequests, updateRequest, uid,
} from '../lib/storage.js';
import { expiryStatus, formatDate, initials, isExpired } from '../lib/utils.js';
import Modal from '../components/Modal.jsx';
import EmptyState from '../components/EmptyState.jsx';
import FoodThumb from '../components/FoodThumb.jsx';
import DonationForm from '../components/DonationForm.jsx';

const TABS = [
  { id: 'overview', label: 'Overview' },
  { id: 'donations', label: 'My donations' },
  { id: 'requests', label: 'Requests' },
];

export default function DonorDashboard() {
  const { user } = useAuth();
  const toast = useToast();
  const [tab, setTab] = useState('overview');
  const [donations, setDonations] = useState(getDonations().filter((d) => d.donorId === user.id));
  const [requests, setRequests] = useState(getRequests().filter((r) => r.donorId === user.id));
  const [editing, setEditing] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [viewing, setViewing] = useState(null);
  const [confirmDelete, setConfirmDelete] = useState(null);
  const [search, setSearch] = useState('');

  const refresh = () => {
    setDonations(getDonations().filter((d) => d.donorId === user.id));
    setRequests(getRequests().filter((r) => r.donorId === user.id));
  };

  const myDonations = donations;
  const myReqIds = new Set(myDonations.map((d) => d.id));
  const myRequests = requests.filter((r) => myReqIds.has(r.donationId));

  const stats = useMemo(() => {
    const total = myDonations.length;
    const available = myDonations.filter((d) => d.status === 'available' && !isExpired(d.expiry)).length;
    const completed = myDonations.filter((d) => d.status === 'collected').length;
    const pending = myRequests.filter((r) => r.status === 'pending').length;
    return { total, available, completed, pending };
  }, [myDonations, myRequests]);

  const donationById = (id) => myDonations.find((d) => d.id === id);

  const handleSave = (data) => {
    if (editing && editing.id) {
      updateDonation(editing.id, data);
      toast.success('Donation updated');
    } else {
      addDonation({
        ...data,
        id: uid('d'),
        donorId: user.id,
        donorName: user.org || user.name,
        status: 'available',
        createdAt: new Date().toISOString().slice(0, 10),
      });
      toast.success('Donation listed — receivers can now request it');
    }
    setShowForm(false);
    setEditing(null);
    refresh();
  };

  const handleDelete = () => {
    deleteDonation(confirmDelete.id);
    toast.success('Donation removed');
    setConfirmDelete(null);
    refresh();
  };

  const handleApprove = (req) => {
    const don = donationById(req.donationId);
    if (!don) return;
    if (don.status !== 'available' || isExpired(don.expiry)) {
      toast.error('This donation is no longer available');
      return;
    }
    if (req.quantity > don.quantity) {
      toast.error('Requested quantity exceeds available');
      return;
    }
    updateRequest(req.id, { status: 'approved', approvedAt: new Date().toISOString().slice(0, 10) });
    updateDonation(don.id, { status: 'approved' });
    toast.success(`Request from ${req.receiverName} approved`);
    refresh();
  };

  const handleReject = (req) => {
    updateRequest(req.id, { status: 'rejected' });
    toast.info('Request rejected');
    refresh();
  };

  const handleCollect = (donId) => {
    updateDonation(donId, { status: 'collected', collectedAt: new Date().toISOString().slice(0, 10) });
    getRequests().filter((r) => r.donationId === donId && r.status === 'approved')
      .forEach((r) => updateRequest(r.id, { status: 'collected' }));
    toast.success('Marked as collected — thank you!');
    refresh();
  };

  const filtered = myDonations.filter((d) =>
    d.foodName.toLowerCase().includes(search.toLowerCase()));

  const statusBadge = (d) => {
    if (d.status === 'collected') return <span className="badge badge-gray">Collected</span>;
    if (d.status === 'approved') return <span className="badge badge-blue">Approved</span>;
    if (isExpired(d.expiry)) return <span className="badge badge-red">Expired</span>;
    return <span className="badge badge-green">Available</span>;
  };

  return (
    <div className="page">
      <div className="container">
        <div className="dash-head">
          <div>
            <h1>Donor dashboard</h1>
            <p>Welcome back, {user.name}. Manage your surplus food donations here.</p>
          </div>
          <button className="btn btn-primary" onClick={() => { setEditing(null); setShowForm(true); }}>
            <Plus size={18} /> Add donation
          </button>
        </div>

        {/* Stats */}
        <div className="stat-grid mb-24">
          <div className="stat-card">
            <div className="ic green"><Package size={20} /></div>
            <div className="num">{stats.total}</div>
            <div className="label">Total donations</div>
          </div>
          <div className="stat-card">
            <div className="ic green"><Utensils size={20} /></div>
            <div className="num">{stats.available}</div>
            <div className="label">Available now</div>
          </div>
          <div className="stat-card">
            <div className="ic orange"><Clock size={20} /></div>
            <div className="num">{stats.pending}</div>
            <div className="label">Pending requests</div>
          </div>
          <div className="stat-card">
            <div className="ic blue"><CheckCircle2 size={20} /></div>
            <div className="num">{stats.completed}</div>
            <div className="label">Completed donations</div>
          </div>
        </div>

        {/* Tabs */}
        <div className="dash-tabs">
          {TABS.map((t) => (
            <button key={t.id} className={`dash-tab ${tab === t.id ? 'active' : ''}`} onClick={() => setTab(t.id)}>
              {t.label}
              {t.id === 'requests' && stats.pending > 0 && <span className="count">{stats.pending}</span>}
            </button>
          ))}
        </div>

        {/* OVERVIEW */}
        {tab === 'overview' && (
          <div className="grid" style={{ gridTemplateColumns: '1fr 1fr', gap: 24 }}>
            <div className="panel">
              <div className="panel-head"><h3>Recent donations</h3>
                <button className="btn btn-ghost btn-sm" onClick={() => setTab('donations')}>View all</button>
              </div>
              <div className="panel-body flush">
                {myDonations.length === 0 ? (
                  <EmptyState icon={Package} title="No donations yet" message="List your first surplus food to start receiving requests."
                    action={<button className="btn btn-primary btn-sm" onClick={() => setShowForm(true)}><Plus size={15} /> Add donation</button>} />
                ) : (
                  <table className="table">
                    <tbody>
                      {myDonations.slice(0, 4).map((d) => (
                        <tr key={d.id}>
                          <td><div className="list-info"><span className="title">{d.foodName}</span><span className="sub">{d.quantity} portions · {d.category}</span></div></td>
                          <td style={{ textAlign: 'right' }}>{statusBadge(d)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </div>
            </div>
            <div className="panel">
              <div className="panel-head"><h3>Latest requests</h3>
                <button className="btn btn-ghost btn-sm" onClick={() => setTab('requests')}>View all</button>
              </div>
              <div className="panel-body">
                {myRequests.length === 0 ? (
                  <EmptyState icon={Inbox} title="No requests yet" message="When receivers request your food, they'll show up here." />
                ) : (
                  myRequests.slice(0, 4).map((r) => {
                    const don = donationById(r.donationId);
                    return (
                      <div className="req-row" key={r.id}>
                        <div className="req-info">
                          <div className="req-avatar">{initials(r.receiverName)}</div>
                          <div className="list-info">
                            <span className="title">{r.receiverName}</span>
                            <span className="sub">{don ? don.foodName : 'Removed'} · {r.quantity} portions · {r.status}</span>
                          </div>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          </div>
        )}

        {/* DONATIONS */}
        {tab === 'donations' && (
          <div className="panel">
            <div className="panel-head">
              <h3>My donations</h3>
              <div className="toolbar">
                <div className="search-box" style={{ minWidth: 220 }}>
                  <span className="ic"><Search size={16} /></span>
                  <input className="input" placeholder="Search by food name" value={search}
                    onChange={(e) => setSearch(e.target.value)} />
                </div>
                <button className="btn btn-primary btn-sm" onClick={() => { setEditing(null); setShowForm(true); }}>
                  <Plus size={15} /> Add
                </button>
              </div>
            </div>
            <div className="panel-body flush">
              {filtered.length === 0 ? (
                <EmptyState icon={Package} title={search ? "No matches" : "No donations yet"}
                  message={search ? "Try a different search term." : "List your first surplus food to get started."}
                  action={!search && <button className="btn btn-primary btn-sm" onClick={() => setShowForm(true)}><Plus size={15} /> Add donation</button>} />
              ) : (
                <div className="table-wrap">
                  <table className="table">
                    <thead>
                      <tr><th>Food</th><th>Quantity</th><th>Location</th><th>Expiry</th><th>Status</th><th style={{ textAlign: 'right' }}>Actions</th></tr>
                    </thead>
                    <tbody>
                      {filtered.map((d) => {
                        const es = expiryStatus(d.expiry);
                        return (
                          <tr key={d.id}>
                            <td>
                              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                                <div style={{ width: 40, height: 40, borderRadius: 10, overflow: 'hidden', flexShrink: 0 }}>
                                  <FoodThumb category={d.category} />
                                </div>
                                <div className="list-info"><span className="title">{d.foodName}</span><span className="sub">{d.category}</span></div>
                              </div>
                            </td>
                            <td className="pill-qty">{d.quantity}</td>
                            <td className="cell-soft">{d.location}</td>
                            <td className={es === 'expired' ? 'expired' : es === 'soon' ? 'expiring' : 'cell-soft'}>{formatDate(d.expiry)}</td>
                            <td>{statusBadge(d)}</td>
                            <td>
                              <div className="cell-actions" style={{ justifyContent: 'flex-end' }}>
                                <button className="icon-btn" title="View" onClick={() => setViewing(d)}><Eye size={17} /></button>
                                <button className="icon-btn" title="Edit" disabled={d.status === 'collected'}
                                  onClick={() => { setEditing(d); setShowForm(true); }}><Pencil size={16} /></button>
                                {d.status === 'approved' && (
                                  <button className="icon-btn" title="Mark collected" onClick={() => handleCollect(d.id)}><Check size={17} /></button>
                                )}
                                <button className="icon-btn danger" title="Delete" onClick={() => setConfirmDelete(d)}><Trash2 size={16} /></button>
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        )}

        {/* REQUESTS */}
        {tab === 'requests' && (
          <div className="panel">
            <div className="panel-head"><h3>Incoming requests</h3></div>
            <div className="panel-body">
              {myRequests.length === 0 ? (
                <EmptyState icon={Inbox} title="No requests yet" message="When receivers request your food, their requests will appear here." />
              ) : (
                [...myRequests].sort((a, b) => (a.status === 'pending' ? -1 : 1) - (b.status === 'pending' ? -1 : 1)).map((r) => {
                  const don = donationById(r.donationId);
                  const statusChip = r.status === 'pending' ? <span className="badge badge-orange">Pending</span>
                    : r.status === 'approved' ? <span className="badge badge-blue">Approved</span>
                    : r.status === 'rejected' ? <span className="badge badge-red">Rejected</span>
                    : <span className="badge badge-green">Collected</span>;
                  return (
                    <div className="req-row" key={r.id}>
                      <div className="req-info" style={{ flex: 1, minWidth: 220 }}>
                        <div className="req-avatar">{initials(r.receiverName)}</div>
                        <div style={{ flex: 1 }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
                            <span className="cell-strong">{r.receiverName}</span>
                            {statusChip}
                          </div>
                          <div className="small muted" style={{ marginTop: 2 }}>
                            Requests <strong>{r.quantity}</strong> of <strong>{don ? don.foodName : 'removed donation'}</strong>
                            {don && ` · ${don.quantity} available`}
                          </div>
                          {r.message && <div className="small muted" style={{ marginTop: 4, fontStyle: 'italic' }}>"{r.message}"</div>}
                        </div>
                      </div>
                      <div className="req-actions">
                        {r.status === 'pending' && don && (
                          <>
                            <button className="btn btn-soft btn-sm" onClick={() => handleReject(r)}><X size={15} /> Reject</button>
                            <button className="btn btn-primary btn-sm" onClick={() => handleApprove(r)}><Check size={15} /> Approve</button>
                          </>
                        )}
                        {r.status === 'approved' && don && don.status === 'approved' && (
                          <button className="btn btn-accent btn-sm" onClick={() => handleCollect(don.id)}><Check size={15} /> Mark collected</button>
                        )}
                        {(r.status === 'rejected' || r.status === 'collected' || !don) && (
                          <span className="small muted">{formatDate(r.createdAt)}</span>
                        )}
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        )}
      </div>

      {/* Add / Edit modal */}
      <Modal open={showForm} onClose={() => { setShowForm(false); setEditing(null); }}
        title={editing ? 'Edit donation' : 'Add new donation'} size="lg">
        <DonationForm
          initial={editing}
          onSubmit={handleSave}
          onCancel={() => { setShowForm(false); setEditing(null); }}
          submitLabel={editing ? 'Save changes' : 'List donation'} />
      </Modal>

      {/* View modal */}
      <Modal open={!!viewing} onClose={() => setViewing(null)} title="Donation details">
        {viewing && (
          <div className="stack gap-16">
            <FoodThumb category={viewing.category} large />
            <div>
              <h3 style={{ fontSize: '1.3rem' }}>{viewing.foodName}</h3>
              <div style={{ display: 'flex', gap: 8, marginTop: 8, flexWrap: 'wrap' }}>
                {statusBadge(viewing)}
                <span className="badge badge-gray">{viewing.category}</span>
              </div>
            </div>
            <p className="muted">{viewing.description}</p>
            <div className="grid" style={{ gridTemplateColumns: '1fr 1fr', gap: 14 }}>
              <div className="list-info"><span className="sub">Quantity</span><span className="title">{viewing.quantity} portions</span></div>
              <div className="list-info"><span className="sub">Expiry</span><span className="title">{formatDate(viewing.expiry)}</span></div>
              <div className="list-info"><span className="sub">Pickup area</span><span className="title">{viewing.location}</span></div>
              <div className="list-info"><span className="sub">Address</span><span className="title">{viewing.address || '—'}</span></div>
            </div>
          </div>
        )}
      </Modal>

      {/* Delete confirm */}
      <Modal open={!!confirmDelete} onClose={() => setConfirmDelete(null)} title="Delete donation?"
        footer={<>
          <button className="btn btn-ghost" onClick={() => setConfirmDelete(null)}>Cancel</button>
          <button className="btn btn-danger" onClick={handleDelete}><Trash2 size={15} /> Delete</button>
        </>}>
        <p className="muted">Are you sure you want to permanently remove <strong>{confirmDelete?.foodName}</strong>? Any requests for this donation will also be removed.</p>
      </Modal>
    </div>
  );
}
