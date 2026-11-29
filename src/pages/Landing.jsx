import { Link } from 'react-router-dom';
import {
  ArrowRight, Utensils, HeartHandshake, Truck, ShieldCheck,
  Apple, Package, Clock, MapPin,
  TrendingDown, Sparkles, HandPlatter, Building2,
} from 'lucide-react';

export default function Landing() {
  return (
    <>
      {/* HERO */}
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <span className="hero-eyebrow"><Sparkles size={14} /> Good food deserves another chance</span>
            <h1>Connect surplus food with <span className="accent">people who need it</span></h1>
            <p className="lead">FoodBridge links restaurants, hostels, supermarkets and individuals who have surplus food with NGOs and people who need it — reducing waste while feeding communities.</p>
            <div className="hero-cta">
              <Link to="/register" className="btn btn-accent btn-lg">Start donating <ArrowRight size={18} /></Link>
              <Link to="/register" className="btn btn-outline btn-lg" style={{ borderColor: 'rgba(255,255,255,0.4)', color: '#fff' }}>Receive food</Link>
            </div>
            <div className="hero-stats">
              <div className="hero-stat"><div className="num">12,400+</div><div className="label">Meals rescued</div></div>
              <div className="hero-stat"><div className="num">860+</div><div className="label">Active donors</div></div>
              <div className="hero-stat"><div className="num">3.2 tons</div><div className="label">Food saved</div></div>
            </div>
          </div>
          <div className="hero-visual">
            <div className="hero-card h1-card">
              <div className="hero-img g1"><Utensils size={48} /></div>
              <span className="tag">Restaurant surplus</span>
            </div>
            <div className="hero-card h2-card">
              <div className="hero-img g2"><Apple size={48} /></div>
              <span className="tag">Fresh produce</span>
            </div>
            <div className="hero-card h3-card">
              <div className="hero-img g3"><HandPlatter size={40} /></div>
              <span className="tag">Community meals</span>
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">How it works</span>
            <h2>Three simple steps to bridge the gap</h2>
            <p>Whether you have surplus food or you need it, FoodBridge makes the connection simple, fast and dignified.</p>
          </div>
          <div className="how-grid">
            <div className="step-card">
              <div className="step-icon"><Package size={26} /></div>
              <div className="step-num">STEP 01</div>
              <h3>List surplus food</h3>
              <p>Donors post details about available food — quantity, category, pickup location and expiry date — in just a minute.</p>
            </div>
            <div className="step-card">
              <div className="step-icon accent"><HeartHandshake size={26} /></div>
              <div className="step-num">STEP 02</div>
              <h3>Receivers request</h3>
              <p>NGOs and individuals browse available donations and request what they need with a short message.</p>
            </div>
            <div className="step-card">
              <div className="step-icon"><Truck size={26} /></div>
              <div className="step-num">STEP 03</div>
              <h3>Donor approves &amp; pickup</h3>
              <p>Donors review requests, approve the best match, and mark the donation as collected once food is picked up.</p>
            </div>
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="section benefits">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Why FoodBridge</span>
            <h2>Benefits for everyone at the table</h2>
            <p>Less waste, lower costs, and more meals on tables that need them.</p>
          </div>
          <div className="benefit-grid">
            <div className="benefit">
              <div className="benefit-ic"><TrendingDown size={22} /></div>
              <div><h4>Reduce food waste</h4><p>Keep edible surplus out of landfills and cut disposal costs at the source.</p></div>
            </div>
            <div className="benefit">
              <div className="benefit-ic"><HeartHandshake size={22} /></div>
              <div><h4>Feed communities</h4><p>Get nutritious food to shelters, food banks and families who need it most.</p></div>
            </div>
            <div className="benefit">
              <div className="benefit-ic"><ShieldCheck size={22} /></div>
              <div><h4>Safe &amp; transparent</h4><p>Expiry tracking, quantity controls and clear request status keep every exchange accountable.</p></div>
            </div>
            <div className="benefit">
              <div className="benefit-ic"><Building2 size={22} /></div>
              <div><h4>For any organization</h4><p>Restaurants, hostels, supermarkets, caterers and individuals can all participate.</p></div>
            </div>
            <div className="benefit">
              <div className="benefit-ic"><Clock size={22} /></div>
              <div><h4>Fast to list</h4><p>Post a donation in under a minute. Receivers see it instantly and can request right away.</p></div>
            </div>
            <div className="benefit">
              <div className="benefit-ic"><MapPin size={22} /></div>
              <div><h4>Location-aware</h4><p>Filter donations by category and pickup location to find food closest to you.</p></div>
            </div>
          </div>
        </div>
      </section>

      {/* IMPACT */}
      <section className="section impact">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow" style={{ color: 'var(--orange)' }}>Our impact</span>
            <h2>Real numbers, real meals</h2>
            <p>Every donation listed on FoodBridge is a meal that doesn't go to waste.</p>
          </div>
          <div className="impact-grid">
            <div className="impact-stat"><div className="num">12,400</div><div className="label">Meals rescued</div></div>
            <div className="impact-stat"><div className="num">860</div><div className="label">Active donors</div></div>
            <div className="impact-stat"><div className="num">420</div><div className="label">Receiving NGOs</div></div>
            <div className="impact-stat"><div className="num">3.2t</div><div className="label">Food diverted</div></div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-tight">
        <div className="container">
          <div className="cta-band">
            <h2>Ready to bridge the food gap?</h2>
            <p>Join FoodBridge today — it's free to start donating or receiving.</p>
            <div className="hero-cta">
              <Link to="/register" className="btn btn-primary btn-lg">Create your account <ArrowRight size={18} /></Link>
              <Link to="/login" className="btn btn-outline btn-lg" style={{ borderColor: 'rgba(255,255,255,0.5)', color: '#fff' }}>I already have one</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
