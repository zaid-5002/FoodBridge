import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Leaf, Mail, Lock, User, Building2, Phone, MapPin, UserPlus, HandPlatter, Package } from 'lucide-react';
import { useAuth } from '../lib/auth.jsx';
import { useToast } from '../lib/toast.jsx';

export default function Register() {
  const { register } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: '', email: '', password: '', confirm: '',
    role: 'donor', org: '', phone: '', location: '',
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const set = (k, v) => setForm({ ...form, [k]: v });

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Name is required';
    else if (form.name.trim().length < 2) e.name = 'Name is too short';
    if (!form.email.trim()) e.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Enter a valid email';
    if (!form.password) e.password = 'Password is required';
    else if (form.password.length < 6) e.password = 'Password must be at least 6 characters';
    if (form.confirm !== form.password) e.confirm = 'Passwords do not match';
    if (!form.role) e.role = 'Choose a role';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = (ev) => {
    ev.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    const res = register({
      name: form.name.trim(),
      email: form.email.trim(),
      password: form.password,
      role: form.role,
      org: form.org.trim(),
      phone: form.phone.trim(),
      location: form.location.trim(),
    });
    setSubmitting(false);
    if (!res.ok) { toast.error(res.error); return; }
    toast.success(`Account created. Welcome, ${res.user.name.split(' ')[0]}!`);
    const dest = res.user.role === 'donor' ? '/donor' : '/receiver';
    navigate(dest, { replace: true });
  };

  return (
    <div className="auth-wrap">
      <div className="form-card wide">
        <div className="form-head">
          <div className="brand-mark"><Leaf size={22} /></div>
          <h2>Create your account</h2>
          <p>Join FoodBridge as a donor or receiver — it's free.</p>
        </div>

        <form onSubmit={submit} noValidate>
          <div className="field">
            <label>I want to… <span className="req">*</span></label>
            <div className="role-pick">
              <div className={`role-opt ${form.role === 'donor' ? 'sel' : ''}`} onClick={() => set('role', 'donor')}>
                <div className="ic"><Package size={20} /></div>
                <h4>Donate food</h4>
                <p>I have surplus to give</p>
              </div>
              <div className={`role-opt ${form.role === 'receiver' ? 'sel' : ''}`} onClick={() => set('role', 'receiver')}>
                <div className="ic"><HandPlatter size={20} /></div>
                <h4>Receive food</h4>
                <p>I serve people in need</p>
              </div>
            </div>
            {errors.role && <div className="field-error">{errors.role}</div>}
          </div>

          <div className="field-row">
            <div className="field">
              <label>{form.role === 'donor' ? 'Organization / Your name' : 'Organization name'} <span className="req">*</span></label>
              <div className="search-box">
                <span className="ic"><User size={16} /></span>
                <input className="input" value={form.name} onChange={(e) => set('name', e.target.value)}
                  placeholder={form.role === 'donor' ? 'e.g. Green Spoon Bistro' : 'e.g. Hope Community Shelter'} />
              </div>
              {errors.name && <div className="field-error">{errors.name}</div>}
            </div>
            <div className="field">
              <label>Contact person / alt name</label>
              <div className="search-box">
                <span className="ic"><Building2 size={16} /></span>
                <input className="input" value={form.org} onChange={(e) => set('org', e.target.value)}
                  placeholder="Optional, defaults to name above" />
              </div>
            </div>
          </div>

          <div className="field">
            <label>Email <span className="req">*</span></label>
            <div className="search-box">
              <span className="ic"><Mail size={16} /></span>
              <input className="input" type="email" value={form.email} onChange={(e) => set('email', e.target.value)}
                placeholder="you@example.com" />
            </div>
            {errors.email && <div className="field-error">{errors.email}</div>}
          </div>

          <div className="field-row">
            <div className="field">
              <label>Password <span className="req">*</span></label>
              <div className="search-box">
                <span className="ic"><Lock size={16} /></span>
                <input className="input" type="password" value={form.password} onChange={(e) => set('password', e.target.value)}
                  placeholder="Min 6 characters" />
              </div>
              {errors.password && <div className="field-error">{errors.password}</div>}
            </div>
            <div className="field">
              <label>Confirm password <span className="req">*</span></label>
              <div className="search-box">
                <span className="ic"><Lock size={16} /></span>
                <input className="input" type="password" value={form.confirm} onChange={(e) => set('confirm', e.target.value)}
                  placeholder="Re-enter password" />
              </div>
              {errors.confirm && <div className="field-error">{errors.confirm}</div>}
            </div>
          </div>

          <div className="field-row">
            <div className="field">
              <label>Phone</label>
              <div className="search-box">
                <span className="ic"><Phone size={16} /></span>
                <input className="input" value={form.phone} onChange={(e) => set('phone', e.target.value)} placeholder="+1 555 0100" />
              </div>
            </div>
            <div className="field">
              <label>Area / Location</label>
              <div className="search-box">
                <span className="ic"><MapPin size={16} /></span>
                <input className="input" value={form.location} onChange={(e) => set('location', e.target.value)} placeholder="e.g. Downtown" />
              </div>
            </div>
          </div>

          <button className="btn btn-primary btn-block btn-lg" disabled={submitting} type="submit">
            <UserPlus size={18} /> {submitting ? 'Creating account…' : 'Create account'}
          </button>
        </form>

        <p className="center muted small mt-16">
          Already have an account? <Link to="/login" style={{ color: 'var(--forest)', fontWeight: 600 }}>Sign in</Link>
        </p>
      </div>
    </div>
  );
}
