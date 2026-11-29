import { Link } from 'react-router-dom';
import { Leaf, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="brand">
              <span className="brand-mark"><Leaf size={20} /></span>
              FoodBridge
            </div>
            <p>Good food deserves another chance. We connect surplus food from restaurants, hostels and supermarkets with NGOs and people who need it most.</p>
          </div>
          <div>
            <h5>Platform</h5>
            <ul>
              <li><Link to="/how-it-works">How it works</Link></li>
              <li><Link to="/impact">Our impact</Link></li>
              <li><Link to="/register">Become a donor</Link></li>
              <li><Link to="/register">Become a receiver</Link></li>
            </ul>
          </div>
          <div>
            <h5>Account</h5>
            <ul>
              <li><Link to="/login">Log in</Link></li>
              <li><Link to="/register">Create account</Link></li>
              <li><Link to="/login">Demo accounts</Link></li>
            </ul>
          </div>
          <div>
            <h5>Contact</h5>
            <ul>
              <li><span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}><Mail size={14} /> hello@foodbridge.org</span></li>
              <li><span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}><Phone size={14} /> +1 555 0100</span></li>
              <li><span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}><MapPin size={14} /> 24 Market Street</span></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} FoodBridge. All rights reserved.</span>
          <span>Built with React, Vite &amp; localStorage.</span>
        </div>
      </div>
    </footer>
  );
}
