import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { Menu, X, LogOut, LayoutDashboard, Leaf } from 'lucide-react';
import { useAuth } from '../lib/auth.jsx';

export default function Navbar() {
  const { user, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const dashPath = user
    ? user.role === 'admin' ? '/admin' : user.role === 'donor' ? '/donor' : '/receiver'
    : '/login';

  const handleLogout = () => {
    logout();
    setOpen(false);
    navigate('/');
  };

  return (
    <nav className="nav">
      <div className="container nav-inner">
        <Link to="/" className="brand" onClick={() => setOpen(false)}>
          <span className="brand-mark"><Leaf size={20} /></span>
          FoodBridge
        </Link>

        <button className="icon-btn hamburger" onClick={() => setOpen((o) => !o)} aria-label="Menu">
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>

        <div className={`nav-links ${open ? 'open' : ''}`}>
          <NavLink to="/" end className="nav-link" onClick={() => setOpen(false)}>Home</NavLink>
          <NavLink to="/how-it-works" className="nav-link" onClick={() => setOpen(false)}>How it works</NavLink>
          <NavLink to="/impact" className="nav-link" onClick={() => setOpen(false)}>Impact</NavLink>
          {user && (
            <NavLink to={dashPath} className="nav-link" onClick={() => setOpen(false)}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                <LayoutDashboard size={15} /> Dashboard
              </span>
            </NavLink>
          )}
        </div>

        <div className="nav-auth">
          {user ? (
            <div className="nav-user">
              <NavLink to={dashPath} className="nav-link" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span className="avatar">{user.name.charAt(0).toUpperCase()}</span>
                <span className="btn-text" style={{ fontWeight: 600 }}>{user.name.split(' ')[0]}</span>
              </NavLink>
              <button className="btn btn-soft btn-sm" onClick={handleLogout}>
                <LogOut size={15} /> <span className="btn-text">Logout</span>
              </button>
            </div>
          ) : (
            <>
              <Link to="/login" className="btn btn-ghost btn-sm" onClick={() => setOpen(false)}>Login</Link>
              <Link to="/register" className="btn btn-primary btn-sm" onClick={() => setOpen(false)}>Get started</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
