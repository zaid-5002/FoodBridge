import { Link } from 'react-router-dom';
import { Home, Compass } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="nf">
      <div className="container">
        <h1>404</h1>
        <p>That page wandered off. Let's get you back to fresh food.</p>
        <div style={{ display: 'flex', gap: 10, justifyContent: 'center' }}>
          <Link to="/" className="btn btn-primary"><Home size={16} /> Home</Link>
          <Link to="/how-it-works" className="btn btn-outline"><Compass size={16} /> How it works</Link>
        </div>
      </div>
    </div>
  );
}
