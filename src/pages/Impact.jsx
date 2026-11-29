import { Users, HeartHandshake, TrendingDown, Leaf, Clock, MapPin, Utensils } from 'lucide-react';

export default function Impact() {
  return (
    <div className="page">
      <div className="container">
        <div className="section-head" style={{ marginBottom: 40 }}>
          <span className="eyebrow">Our impact</span>
          <h2>Every meal rescued is a win</h2>
          <p>FoodBridge turns surplus into sustenance. Here's what the community has achieved together.</p>
        </div>

        <div className="stat-grid" style={{ marginBottom: 40 }}>
          <div className="stat-card">
            <div className="ic green"><Utensils size={20} /></div>
            <div className="num">12,400</div>
            <div className="label">Meals rescued</div>
          </div>
          <div className="stat-card">
            <div className="ic orange"><Users size={20} /></div>
            <div className="num">860</div>
            <div className="label">Active donors</div>
          </div>
          <div className="stat-card">
            <div className="ic blue"><HeartHandshake size={20} /></div>
            <div className="num">420</div>
            <div className="label">Receiving NGOs</div>
          </div>
          <div className="stat-card">
            <div className="ic red"><TrendingDown size={20} /></div>
            <div className="num">3.2t</div>
            <div className="label">Food diverted from landfill</div>
          </div>
        </div>

        <div className="grid" style={{ gridTemplateColumns: '1fr 1fr 1fr', gap: 24 }}>
          <div className="card card-pad">
            <Leaf size={26} style={{ color: 'var(--forest)', marginBottom: 12 }} />
            <h3 style={{ fontSize: '1.1rem', marginBottom: 6 }}>Environmental</h3>
            <p className="muted small">Every ton of food rescued prevents roughly 2.5 tons of CO₂-equivalent emissions from landfill decay and wasted production.</p>
          </div>
          <div className="card card-pad">
            <Clock size={26} style={{ color: 'var(--orange)', marginBottom: 12 }} />
            <h3 style={{ fontSize: '1.1rem', marginBottom: 6 }}>Speed</h3>
            <p className="muted small">Most donations are requested within hours of being listed, getting fresh food to people while it's still good.</p>
          </div>
          <div className="card card-pad">
            <MapPin size={26} style={{ color: '#3a7a9a', marginBottom: 12 }} />
            <h3 style={{ fontSize: '1.1rem', marginBottom: 6 }}>Local reach</h3>
            <p className="muted small">Location-aware filtering means food travels the shortest distance possible — from a neighbourhood kitchen to a nearby shelter.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
