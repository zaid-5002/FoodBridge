import { useMemo, useState } from 'react';
import {
  Users, Package, Clock, CheckCircle2, Eye, ShieldCheck, Activity,
  Utensils, HeartHandshake,
} from 'lucide-react';
import { useAuth } from '../lib/auth.jsx';
import { getDonations, getRequests, getUsers } from '../lib/storage.js';
import { formatDate, expiryStatus, initials } from '../lib/utils.js';
import Modal from '../components/Modal.jsx';
import EmptyState from '../components/EmptyState.jsx';
import FoodThumb from '../components/FoodThumb.jsx';

const TABS = [
  { id: 'overview', label: 'Overview' },
  { id: 'users', label: 'Users' },
  { id: 'donations', label: 'Donations' },
  { id: 'requests', label: 'Requests' },
];

const ROLE_BADGE = {
  donor: <span className="badge badge-green">Donor</span>,
  receiver: <span className="badge badge-orange">Receiver</span>,
  admin: <span className="badge badge-dark">Admin</span>,
};

export default function AdminDashboard() {
  const { user } = useAuth();
  const [tab, setTab] = useState('overview');
  const [users] = useState(getUsers());
  const [donations] = useState(getDonations());
  const [requests] = useState(getRequests());
  const [viewing, setViewing] = useState(null);
  const [viewType, setViewType] = useState('user');

  const stats = useMemo(() => {
    const donors = users.filter((u) => u.role === 'donor').length;
    const receivers = users.filter((u) => u.role === 'receiver').length;
    const pending = requests.filter((r) => r.status === 'pending').length;
    const completed = donations.filter((d) => d.status === 'collected').length;
    const available = donations.filter((d) => d.status === 'available').length;
    return { totalUsers: users.length, donors, receivers, totalDon: donations.length, pending, completed, available };
  }, [users, donations, requests]);

  const donationById = (id) => donations.find((d) => d.id === id);

  const openUser = (u) => { setViewType('user'); setViewing(u); };
  const openDon = (d) => { setViewType('donation'); setViewing(d); };

  const reqStatusBadge = (s) => s === 'pending' ? <span className="badge badge-orange">Pending</span>
    : s === 'approved' ? <span className="badge badge-blue">Approved</span>
    : s === 'rejected' ? <span className="badge badge-red">Rejected</span>
    : <span className="badge badge-green">Collected</span>;

  const donStatusBadge = (d) => {
    if (d.status === 'collected') return <span className="badge badge-gray">Collected</span>;
    if (d.status === 'approved') return <span className="badge badge-blue">Approved</span>;
    if (expiryStatus(d.expiry) === 'expired') return <span className="badge badge-red">Expired</span>;
    return <span className="badge badge-green">Available</span>;
  };

  return (
    <div className="page">
      <div className="container">
        <div className="dash-head">
          <div>
            <h1>Admin dashboard</h1>
            <p>Platform-wide view of users, donations and activity.</p>
          </div>
          <span className="badge badge-dark" style={{ padding: '8px 14px' }}>
            <ShieldCheck size={14} /> {user.name}
          </span>
        </div>

        <div className="stat-grid mb-24">
          <div className="stat-card">
            <div className="ic blue"><Users size={20} /></div>
            <div className="num">{stats.totalUsers}</div>
            <div className="label">Registered users</div>
          </div>
          <div className="stat-card">
            <div className="ic green"><Package size={20} /></div>
            <div className="num">{stats.totalDon}</div>
            <div className="label">Total donations</div>
          </div>
          <div className="stat-card">
            <div className="ic orange"><Clock size={20} /></div>
            <div className="num">{stats.pending}</div>
            <div className="label">Pending requests</div>
          </div>
          <div className="stat-card">
            <div className="ic green"><CheckCircle2 size={20} /></div>
            <div className="num">{stats.completed}</div>
            <div className="label">Completed donations</div>
          </div>
        </div>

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
              <div className="panel-head"><h3>Platform breakdown</h3></div>
              <div className="panel-body">
                <div className="grid" style={{ gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                  <div className="benefit">
                    <div className="benefit-ic" style={{ background: 'var(--forest)' }}><Utensils size={20} /></div>
                    <div><h4>{stats.donors}</h4><p className="small">Donors</p></div>
                  </div>
                  <div className="benefit">
                    <div className="benefit-ic" style={{ background: 'var(--orange)' }}><HeartHandshake size={20} /></div>
                    <div><h4>{stats.receivers}</h4><p className="small">Receivers</p></div>
                  </div>
                  <div className="benefit">
                    <div className="benefit-ic" style={{ background: '#3a7a9a' }}><Package size={20} /></div>
                    <div><h4>{stats.available}</h4><p className="small">Available food</p></div>
                  </div>
                  <div className="benefit">
                    <div className="benefit-ic" style={{ background: 'var(--success)' }}><CheckCircle2 size={20} /></div>
                    <div><h4>{stats.completed}</h4><p className="small">Completed</p></div>
                  </div>
                </div>
              </div>
            </div>

            <div className="panel">
              <div className="panel-head"><h3>Recent activity</h3></div>
              <div className="panel-body">
                {requests.length === 0 ? (
                  <EmptyState icon={Activity} title="No activity yet" message="Requests will appear here as they happen." />
                ) : (
                  requests.slice(0, 6).map((r) => {
                    const don = donationById(r.donationId);
                    return (
                      <div className="req-row" key={r.id}>
                        <div className="req-info">
                          <div className="req-avatar">{initials(r.receiverName)}</div>
                          <div className="list-info">
                            <span className="title">{r.receiverName}</span>
                            <span className="sub">requested {don ? don.foodName : 'removed'} · {r.quantity}</span>
                          </div>
                        </div>
                        {reqStatusBadge(r.status)}
                      </div>
                    );
                  })
                )}
              </div>
            </div>

            <div className="panel" style={{ gridColumn: '1 / -1' }}>
              <div className="panel-head"><h3>Latest donations</h3></div>
              <div className="panel-body flush">
                {donations.length === 0 ? (
                  <EmptyState icon={Package} title="No donations yet" message="Donations will appear here once donors list food." />
                ) : (
                  <div className="table-wrap">
                    <table className="table">
                      <thead><tr><th>Food</th><th>Donor</th><th>Quantity</th><th>Location</th><th>Expiry</th><th>Status</th></tr></thead>
                      <tbody>
                        {donations.slice(0, 5).map((d) => (
                          <tr key={d.id} style={{ cursor: 'pointer' }} onClick={() => openDon(d)}>
                            <td><div className="list-info"><span className="title">{d.foodName}</span><span className="sub">{d.category}</span></div></td>
                            <td className="cell-soft">{d.donorName}</td>
                            <td className="pill-qty">{d.quantity}</td>
                            <td className="cell-soft">{d.location}</td>
                            <td className="cell-soft">{formatDate(d.expiry)}</td>
                            <td>{donStatusBadge(d)}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* USERS */}
        {tab === 'users' && (
          <div className="panel">
            <div className="panel-head"><h3>Registered users</h3><span className="badge badge-gray">{users.length} total</span></div>
            <div className="panel-body flush">
              {users.length === 0 ? (
                <EmptyState icon={Users} title="No users yet" message="Registered users will appear here." />
              ) : (
                <div className="table-wrap">
                  <table className="table">
                    <thead><tr><th>Name</th><th>Role</th><th>Email</th><th>Organization</th><th>Location</th><th>Joined</th><th style={{ textAlign: 'right' }}>View</th></tr></thead>
                    <tbody>
                      {users.map((u) => (
                        <tr key={u.id}>
                          <td>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                              <div className="avatar" style={{ width: 32, height: 32 }}>{u.name.charAt(0).toUpperCase()}</div>
                              <span className="cell-strong">{u.name}</span>
                            </div>
                          </td>
                          <td>{ROLE_BADGE[u.role]}</td>
                          <td className="cell-soft">{u.email}</td>
                          <td className="cell-soft">{u.org || '—'}</td>
                          <td className="cell-soft">{u.location || '—'}</td>
                          <td className="cell-soft">{formatDate(u.joined)}</td>
                          <td style={{ textAlign: 'right' }}>
                            <button className="icon-btn" onClick={() => openUser(u)}><Eye size={16} /></button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        )}

        {/* DONATIONS */}
        {tab === 'donations' && (
          <div className="panel">
            <div className="panel-head"><h3>All donations</h3><span className="badge badge-gray">{donations.length} total</span></div>
            <div className="panel-body flush">
              {donations.length === 0 ? (
                <EmptyState icon={Package} title="No donations yet" message="Donations will appear here once donors list food." />
              ) : (
                <div className="table-wrap">
                  <table className="table">
                    <thead><tr><th>Food</th><th>Donor</th><th>Quantity</th><th>Category</th><th>Location</th><th>Expiry</th><th>Status</th><th style={{ textAlign: 'right' }}>View</th></tr></thead>
                    <tbody>
                      {donations.map((d) => {
                        const es = expiryStatus(d.expiry);
                        return (
                          <tr key={d.id}>
                            <td><div className="list-info"><span className="title">{d.foodName}</span><span className="sub">{d.category}</span></div></td>
                            <td className="cell-soft">{d.donorName}</td>
                            <td className="pill-qty">{d.quantity}</td>
                            <td className="cell-soft">{d.category}</td>
                            <td className="cell-soft">{d.location}</td>
                            <td className={es === 'expired' ? 'expired' : es === 'soon' ? 'expiring' : 'cell-soft'}>{formatDate(d.expiry)}</td>
                            <td>{donStatusBadge(d)}</td>
                            <td style={{ textAlign: 'right' }}><button className="icon-btn" onClick={() => openDon(d)}><Eye size={16} /></button></td>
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
            <div className="panel-head"><h3>All requests</h3><span className="badge badge-gray">{requests.length} total</span></div>
            <div className="panel-body flush">
              {requests.length === 0 ? (
                <EmptyState icon={HeartHandshake} title="No requests yet" message="Requests will appear here as receivers ask for food." />
              ) : (
                <div className="table-wrap">
                  <table className="table">
                    <thead><tr><th>Receiver</th><th>Food</th><th>Donor</th><th>Quantity</th><th>Requested</th><th>Status</th></tr></thead>
                    <tbody>
                      {requests.map((r) => {
                        const don = donationById(r.donationId);
                        return (
                          <tr key={r.id}>
                            <td className="cell-strong">{r.receiverName}</td>
                            <td className="cell-soft">{don ? don.foodName : 'Donation removed'}</td>
                            <td className="cell-soft">{don ? don.donorName : '—'}</td>
                            <td className="pill-qty">{r.quantity}</td>
                            <td className="cell-soft">{formatDate(r.createdAt)}</td>
                            <td>{reqStatusBadge(r.status)}</td>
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
      </div>

      {/* User detail modal */}
      <Modal open={!!viewing && viewType === 'user'} onClose={() => setViewing(null)} title="User details">
        {viewing && (
          <div className="stack gap-16">
            <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <div className="avatar" style={{ width: 56, height: 56, fontSize: '1.2rem' }}>{viewing.name.charAt(0).toUpperCase()}</div>
              <div><h3 style={{ fontSize: '1.2rem' }}>{viewing.name}</h3>{ROLE_BADGE[viewing.role]}</div>
            </div>
            <div className="grid" style={{ gridTemplateColumns: '1fr 1fr', gap: 14 }}>
              <div className="list-info"><span className="sub">Email</span><span className="title">{viewing.email}</span></div>
              <div className="list-info"><span className="sub">Organization</span><span className="title">{viewing.org || '—'}</span></div>
              <div className="list-info"><span className="sub">Phone</span><span className="title">{viewing.phone || '—'}</span></div>
              <div className="list-info"><span className="sub">Location</span><span className="title">{viewing.location || '—'}</span></div>
              <div className="list-info"><span className="sub">Joined</span><span className="title">{formatDate(viewing.joined)}</span></div>
            </div>
          </div>
        )}
      </Modal>

      {/* Donation detail modal */}
      <Modal open={!!viewing && viewType === 'donation'} onClose={() => setViewing(null)} title="Donation details">
        {viewing && (
          <div className="stack gap-16">
            <FoodThumb category={viewing.category} large />
            <h3 style={{ fontSize: '1.3rem' }}>{viewing.foodName}</h3>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {donStatusBadge(viewing)}
              <span className="badge badge-gray">{viewing.category}</span>
            </div>
            <p className="muted">{viewing.description}</p>
            <div className="grid" style={{ gridTemplateColumns: '1fr 1fr', gap: 14 }}>
              <div className="list-info"><span className="sub">Donor</span><span className="title">{viewing.donorName}</span></div>
              <div className="list-info"><span className="sub">Quantity</span><span className="title">{viewing.quantity} portions</span></div>
              <div className="list-info"><span className="sub">Location</span><span className="title">{viewing.location}</span></div>
              <div className="list-info"><span className="sub">Expiry</span><span className="title">{formatDate(viewing.expiry)}</span></div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
