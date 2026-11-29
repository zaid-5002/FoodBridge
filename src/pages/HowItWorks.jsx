import { Link } from 'react-router-dom';
import { Package, HeartHandshake, Truck, ShieldCheck, ArrowRight } from 'lucide-react';

export default function HowItWorks() {
  return (
    <div className="page">
      <div className="container">
        <div className="section-head" style={{ marginBottom: 40 }}>
          <span className="eyebrow">How it works</span>
          <h2>A simple bridge between surplus and need</h2>
          <p>FoodBridge is designed to be effortless. Here's the full journey of a donation, from kitchen to community.</p>
        </div>

        <div className="how-grid" style={{ marginBottom: 48 }}>
          <div className="step-card">
            <div className="step-icon"><Package size={26} /></div>
            <div className="step-num">STEP 01</div>
            <h3>List surplus food</h3>
            <p>A donor signs in, opens their dashboard and posts a donation with food name, description, quantity, category, pickup location and expiry date.</p>
          </div>
          <div className="step-card">
            <div className="step-icon accent"><HeartHandshake size={26} /></div>
            <div className="step-num">STEP 02</div>
            <h3>Receivers browse &amp; request</h3>
            <p>Receivers search available food by name, filter by category and location, then send a request with a short message and quantity needed.</p>
          </div>
          <div className="step-card">
            <div className="step-icon"><Truck size={26} /></div>
            <div className="step-num">STEP 03</div>
            <h3>Approve, collect, done</h3>
            <p>The donor reviews incoming requests, accepts the best fit, and marks the donation as collected once the food is picked up.</p>
          </div>
        </div>

        <div className="grid" style={{ gridTemplateColumns: '1fr 1fr', gap: 24 }}>
          <div className="card card-pad">
            <div className="step-icon" style={{ marginBottom: 14 }}><Package size={22} /></div>
            <h3 style={{ marginBottom: 8 }}>For donors</h3>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 10, color: 'var(--text-soft)', fontSize: '0.95rem' }}>
              <li>• List surplus food in under a minute</li>
              <li>• Track all your donations in one dashboard</li>
              <li>• Review and accept incoming requests</li>
              <li>• Mark donations as collected once picked up</li>
              <li>• Edit or remove listings anytime</li>
            </ul>
            <Link to="/register" className="btn btn-primary btn-sm mt-16">Become a donor <ArrowRight size={15} /></Link>
          </div>
          <div className="card card-pad">
            <div className="step-icon accent" style={{ marginBottom: 14 }}><HeartHandshake size={22} /></div>
            <h3 style={{ marginBottom: 8 }}>For receivers</h3>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 10, color: 'var(--text-soft)', fontSize: '0.95rem' }}>
              <li>• Browse available food near you</li>
              <li>• Search by name and filter by category</li>
              <li>• See expiry info before requesting</li>
              <li>• Request only what you can use</li>
              <li>• Track the status of every request</li>
            </ul>
            <Link to="/register" className="btn btn-accent btn-sm mt-16">Become a receiver <ArrowRight size={15} /></Link>
          </div>
        </div>

        <div className="alert info" style={{ marginTop: 32 }}>
          <ShieldCheck size={18} />
          <span>FoodBridge prevents requests on expired or already-collected food and caps request quantities at what's actually available.</span>
        </div>
      </div>
    </div>
  );
}
