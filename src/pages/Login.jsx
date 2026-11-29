import { useState } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { Leaf, Mail, Lock, LogIn } from 'lucide-react';
import { useAuth } from '../lib/auth.jsx';
import { useToast } from '../lib/toast.jsx';

export default function Login() {
  const { login } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();
  const location = useLocation();
  const [form, setForm] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const dashFor = (role) => role === 'admin' ? '/admin' : role === 'donor' ? '/donor' : '/receiver';

  const validate = () => {
    const e = {};
    if (!form.email.trim()) e.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Enter a valid email';
    if (!form.password) e.password = 'Password is required';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = (ev) => {
    ev.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    const res = login(form.email.trim(), form.password);
    setSubmitting(false);
    if (!res.ok) { toast.error(res.error); return; }
    toast.success(`Welcome back, ${res.user.name.split(' ')[0]}!`);
    const dest = location.state?.from || dashFor(res.user.role);
    navigate(dest, { replace: true });
  };

  const fillDemo = (email, password) => {
    setForm({ email, password });
    setErrors({});
  };

  return (
    <div className="auth-wrap">
      <div className="form-card">
        <div className="form-head">
          <div className="brand-mark"><Leaf size={22} /></div>
          <h2>Welcome back</h2>
          <p>Log in to your FoodBridge account</p>
        </div>

        <form onSubmit={submit} noValidate>
          <div className="field">
            <label>Email <span className="req">*</span></label>
            <div className="search-box">
              <span className="ic"><Mail size={16} /></span>
              <input className="input" type="email" value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="you@example.com" />
            </div>
            {errors.email && <div className="field-error">{errors.email}</div>}
          </div>
          <div className="field">
            <label>Password <span className="req">*</span></label>
            <div className="search-box">
              <span className="ic"><Lock size={16} /></span>
              <input className="input" type="password" value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                placeholder="Your password" />
            </div>
            {errors.password && <div className="field-error">{errors.password}</div>}
          </div>
          <button className="btn btn-primary btn-block btn-lg" disabled={submitting} type="submit">
            <LogIn size={18} /> {submitting ? 'Signing in…' : 'Sign in'}
          </button>
        </form>

        <div className="demo-box">
          <h4>DEMO ACCOUNTS — click to autofill</h4>
          <div className="demo-row">
            <span><strong>Admin</strong> · admin@foodbridge.org</span>
            <button className="btn btn-soft btn-sm" onClick={() => fillDemo('admin@foodbridge.org', 'admin123')}>Fill</button>
          </div>
          <div className="demo-row">
            <span><strong>Donor</strong> · donor@foodbridge.org</span>
            <button className="btn btn-soft btn-sm" onClick={() => fillDemo('donor@foodbridge.org', 'donor123')}>Fill</button>
          </div>
          <div className="demo-row">
            <span><strong>Receiver</strong> · receiver@foodbridge.org</span>
            <button className="btn btn-soft btn-sm" onClick={() => fillDemo('receiver@foodbridge.org', 'receiver123')}>Fill</button>
          </div>
        </div>

        <p className="center muted small mt-16">
          No account yet? <Link to="/register" style={{ color: 'var(--forest)', fontWeight: 600 }}>Create one</Link>
        </p>
      </div>
    </div>
  );
}
