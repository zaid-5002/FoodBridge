import { useMemo, useState } from 'react';
import {
  Search, MapPin, Calendar, Package, Eye, HandPlatter, Clock,
  CheckCircle2, Send, Utensils,
} from 'lucide-react';
import { useAuth } from '../lib/auth.jsx';
import { useToast } from '../lib/toast.jsx';
import {
  getDonations, getRequests, addRequest, uid, CATEGORIES,
} from '../lib/storage.js';
import { expiryLabel, expiryStatus, formatDate, isExpired } from '../lib/utils.js';
import Modal from '../components/Modal.jsx';
import EmptyState from '../components/EmptyState.jsx';
import FoodThumb from '../components/FoodThumb.jsx';

const TABS = [
  { id: 'browse', label: 'Browse food' },
  { id: 'requests', label: 'My requests' },
];

export default function ReceiverDashboard() {
  const { user } = useAuth();
  const toast = useToast();
  const [tab, setTab] = useState('browse');
  const [donations, setDonations] = useState(getDonations());
  const [requests, setRequests] = useState(getRequests().filter((r) => r.receiverId === user.id));
  const [viewing, setViewing] = useState(null);
  const [requesting, setRequesting] = useState(null);
  const [reqQty, setReqQty] = useState(1);
  const [reqMsg, setReqMsg] = useState('');
  const [reqError, setReqError] = useState('');
  const [search, setSearch] = useState('');
  const [catFilter, setCatFilter] = useState('All');
  const [locFilter, setLocFilter] = useState('All');

  const refresh = () => {
    setDonations(getDonations());
    setRequests(getRequests().filter((r) => r.receiverId === user.id));
  };

  const locations = useMemo(() => {
    const set = new Set(donations.map((d) => d.location).filter(Boolean));
    return ['All', ...Array.from(set).sort()];
  }, [donations]);

  const available = donations.filter((d) =>
    d.status === 'available' && !isExpired(d.expiry));

  const filtered = available.filter((d) => {
    const matchSearch = d.foodName.toLowerCase().includes(search.toLowerCase()) ||
      d.description.toLowerCase().includes(search.toLowerCase());
    const matchCat = catFilter === 'All' || d.category === catFilter;
    const matchLoc = locFilter === 'All' || d.location === locFilter;
    return matchSearch && matchCat && matchLoc;
  });

  const myRequests = requests;
  const donationById = (id) => donations.find((d) => d.id === id);
  const hasOpenRequest = (donId) => requests.some((r) =>
    r.donationId === donId && (r.status === 'pending' || r.status === 'approved'));

  const stats = useMemo(() => {
    const avail = available.length;
    const pending = requests.filter((r) => r.status === 'pending').length;
    const approved = requests.filter((r) => r.status === 'approved').length;
    const collected = requests.filter((r) => r.status === 'collected').length;
    return { avail, pending, approved, collected };
  }, [available, requests]);

  const openRequest = (don) => {
    setRequesting(don);
    setReqQty(1);
    setReqMsg('');
    setReqError('');
  };

  const submitRequest = (ev) => {
    ev.preventDefault();
    const don = requesting;
    if (!don) return;
    if (!reqQty || reqQty < 1) { setReqError('Enter a quantity of at least 1'); return; }
    if (reqQty > don.quantity) { setReqError(`Only ${don.quantity} portions available`); return; }
    if (hasOpenRequest(don.id)) { setReqError('You already have a pending request for this'); return; }
    if (isExpired(don.expiry)) { setReqError('This food has expired'); return; }
    addRequest({
      id: uid('r'),
      donationId: don.id,
      donorId: don.donorId,
      receiverId: user.id,
      receiverName: user.org || user.name,
      receiverOrg: user.org || user.name,
      quantity: parseInt(reqQty, 10),
      message: reqMsg.trim(),
      status: 'pending',
      createdAt: new Date().toISOString().slice(0, 10),
    });
    toast.success('Request sent to the donor');
    setRequesting(null);
    refresh();
  };

  const statusBadge = (s) => s === 'pending' ? <span className="badge badge-orange">Pending</span>
    : s === 'approved' ? <span className="badge badge-blue">Approved</span>
    : s === 'rejected' ? <span className="badge badge-red">Rejected</span>
    : <span className="badge badge-green">Collected</span>;

  return (
    <div className="page">
      <div className="container">
        <div className="dash-head">
          <div>
            <h1>Receiver dashboard</h1>
            <p>Welcome, {user.name}. Browse available surplus food and request what you need.</p>
          </div>
        </div>

        <div className="stat-grid mb-24">
          <div className="stat-card">
            <div className="ic green"><Utensils size={20} /></div>
            <div className="num">{stats.avail}</div>
            <div className="label">Available now</div>
          </div>
          <div className="stat-card">
            <div className="ic orange"><Clock size={20} /></div>
            <div className="num">{stats.pending}</div>
            <div className="label">Your pending requests</div>
          </div>
          <div className="stat-card">
            <div className="ic blue"><CheckCircle2 size={20} /></div>
            <div className="num">{stats.approved}</div>
            <div className="label">Approved for pickup</div>
          </div>
          <div className="stat-card">
            <div className="ic green"><Package size={20} /></div>
            <div className="num">{stats.collected}</div>
            <div className="label">Collected by you</div>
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

        {/* BROWSE */}
        {tab === 'browse' && (
          <>
            <div className="panel mb-24">
              <div className="panel-body">
                <div className="toolbar">
                  <div className="search-box" style={{ flex: 1, minWidth: 240 }}>
                    <span className="ic"><Search size={16} /></span>
                    <input className="input" placeholder="Search by food name or description" value={search}
                      onChange={(e) => setSearch(e.target.value)} />
                  </div>
                  <div className="select-wrap">
                    <select className="select" value={catFilter} onChange={(e) => setCatFilter(e.target.value)}>
                      {['All', ...CATEGORIES].map((c) => <option key={c} value={c}>{c === 'All' ? 'All categories' : c}</option>)}
                    </select>
                  </div>
                  <div className="select-wrap">
                    <select className="select" value={locFilter} onChange={(e) => setLocFilter(e.target.value)}>
                      {locations.map((l) => <option key={l} value={l}>{l === 'All' ? 'All locations' : l}</option>)}
                    </select>
                  </div>
                </div>
              </div>
            </div>

            {filtered.length === 0 ? (
              <div className="panel">
                <div className="panel-body">
                  <EmptyState icon={Utensils} title={search || catFilter !== 'All' || locFilter !== 'All' ? 'No matching food' : 'No food available'}
                    message={search || catFilter !== 'All' || locFilter !== 'All' ? 'Try adjusting your search or filters.' : 'Check back soon — new donations are listed every day.'} />
                </div>
              </div>
            ) : (
              <div className="food-grid">
                {filtered.map((d) => {
                  const es = expiryStatus(d.expiry);
                  return (
                    <div className="food-card" key={d.id}>
                      <FoodThumb category={d.category}>
                        <span className="badge">{d.quantity} portions</span>
                      </FoodThumb>
                      <div className="food-body">
                        <h3>{d.foodName}</h3>
                        <div className="food-meta">
                          <span><MapPin size={13} /> {d.location}</span>
                          <span className={es === 'soon' ? 'expiring' : ''}><Calendar size={13} /> {expiryLabel(d.expiry)}</span>
                        </div>
                        <p className="small muted" style={{ display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{d.description}</p>
                        <div className="food-foot">
                          <span className="badge badge-gray">{d.category}</span>
                          <div style={{ display: 'flex', gap: 8 }}>
                            <button className="icon-btn" title="Details" onClick={() => setViewing(d)}><Eye size={16} /></button>
                            <button className="btn btn-primary btn-sm" onClick={() => openRequest(d)} disabled={hasOpenRequest(d.id)}>
                              {hasOpenRequest(d.id) ? 'Requested' : 'Request'}
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </>
        )}

        {/* MY REQUESTS */}
        {tab === 'requests' && (
          <div className="panel">
            <div className="panel-head"><h3>My requests</h3></div>
            <div className="panel-body flush">
              {myRequests.length === 0 ? (
                <EmptyState icon={HandPlatter} title="No requests yet" message="Browse available food and request what you need from the Browse tab."
                  action={<button className="btn btn-primary btn-sm" onClick={() => setTab('browse')}>Browse food</button>} />
              ) : (
                <div className="table-wrap">
                  <table className="table">
                    <thead>
                      <tr><th>Food</th><th>Donor</th><th>Quantity</th><th>Requested</th><th>Status</th></tr>
                    </thead>
                    <tbody>
                      {myRequests.map((r) => {
                        const don = donationById(r.donationId);
                        return (
                          <tr key={r.id}>
                            <td><div className="list-info"><span className="title">{don ? don.foodName : 'Donation removed'}</span><span className="sub">{don ? don.category : '—'}</span></div></td>
                            <td className="cell-soft">{don ? don.donorName : '—'}</td>
                            <td className="pill-qty">{r.quantity}</td>
                            <td className="cell-soft">{formatDate(r.createdAt)}</td>
                            <td>{statusBadge(r.status)}</td>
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

      {/* View modal */}
      <Modal open={!!viewing} onClose={() => setViewing(null)} title="Food details"
        footer={viewing && (
          <button className="btn btn-primary" onClick={() => { setViewing(null); openRequest(viewing); }} disabled={hasOpenRequest(viewing.id)}>
            {hasOpenRequest(viewing.id) ? 'Already requested' : 'Request this food'}
          </button>
        )}>
        {viewing && (
          <div className="stack gap-16">
            <FoodThumb category={viewing.category} large />
            <div>
              <h3 style={{ fontSize: '1.3rem' }}>{viewing.foodName}</h3>
              <div style={{ display: 'flex', gap: 8, marginTop: 8, flexWrap: 'wrap' }}>
                <span className="badge badge-green">{viewing.quantity} portions</span>
                <span className="badge badge-gray">{viewing.category}</span>
                <span className="badge badge-orange">{expiryLabel(viewing.expiry)}</span>
              </div>
            </div>
            <p className="muted">{viewing.description}</p>
            <div className="grid" style={{ gridTemplateColumns: '1fr 1fr', gap: 14 }}>
              <div className="list-info"><span className="sub">Donor</span><span className="title">{viewing.donorName}</span></div>
              <div className="list-info"><span className="sub">Pickup area</span><span className="title">{viewing.location}</span></div>
              <div className="list-info"><span className="sub">Address</span><span className="title">{viewing.address || '—'}</span></div>
              <div className="list-info"><span className="sub">Expiry</span><span className="title">{formatDate(viewing.expiry)}</span></div>
            </div>
          </div>
        )}
      </Modal>

      {/* Request modal */}
      <Modal open={!!requesting} onClose={() => setRequesting(null)} title="Request food"
        footer={
          <>
            <button className="btn btn-ghost" onClick={() => setRequesting(null)}>Cancel</button>
            <button className="btn btn-primary" onClick={submitRequest}><Send size={15} /> Send request</button>
          </>
        }>
        {requesting && (
          <form onSubmit={submitRequest} className="stack gap-16">
            <div className="list-info"><span className="sub">Food</span><span className="title">{requesting.foodName}</span></div>
            <div className="alert info"><Utensils size={16} /> <span>{requesting.quantity} portions available from {requesting.donorName}.</span></div>
            <div className="field">
              <label>Quantity needed <span className="req">*</span></label>
              <input className="input" type="number" min="1" max={requesting.quantity} value={reqQty}
                onChange={(e) => { setReqQty(e.target.value); setReqError(''); }} />
              {reqError && <div className="field-error">{reqError}</div>}
            </div>
            <div className="field">
              <label>Message to donor</label>
              <textarea className="textarea" value={reqMsg} onChange={(e) => setReqMsg(e.target.value)}
                placeholder="Tell the donor who you are and when you can pick up." />
            </div>
          </form>
        )}
      </Modal>
    </div>
  );
}
