import React from 'react';
import { Link } from 'react-router-dom';
import { FaCar, FaHome, FaBolt, FaTools, FaBoxOpen, FaClipboardCheck } from 'react-icons/fa';

const Home = () => {
  return (
    <div className="home-container">
      {/* Hero Section - Focusing on Vehicle Upgrade and Home Power */}
      <header className="hero-section text-center d-flex align-items-center" style={{ 
        minHeight: '75vh', 
        background: 'linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.7)), url("https://images.unsplash.com/photo-1544644857-df39029a9972?q=80&w=2070") center/cover no-repeat' 
      }}>
        <div className="container text-white">
          <h1 className="display-3 fw-bold mb-3">
            Premium <span style={{ color: 'var(--sunpower-gold)' }}>Lithium-Ion</span> Solutions
          </h1>
          <p className="lead fs-4 mb-4">High-crank batteries for Diesel/Petrol vehicles & Intelligent Home Inverter systems.</p>
          <div className="d-flex justify-content-center gap-3">
            <Link to="/shop" className="btn btn-sunpower btn-lg px-5 py-3">Browse Catalog</Link>
            <Link to="/warranty" className="btn btn-outline-light btn-lg px-5 py-3">Warranty Check</Link>
          </div>
        </div>
      </header>

      {/* Feature Cards - Strategic for your Backend logic */}
      <div className="container mt-n5">
        <div className="row g-4 justify-content-center">
          {/* Feature: Automotive & Home Inverters */}
          <div className="col-md-4">
            <div className="card shadow-lg border-0 h-100 text-center py-4 rounded-4 border-top border-warning border-4">
              <div className="card-body">
                <FaCar size={40} className="mb-3 text-warning" />
                <h5 className="fw-bold">Vehicle & Home Power</h5>
                <p className="small text-muted">Lightweight Lithium units for Cars & zero-maintenance Inverters for Home.</p>
                <Link to="/shop" className="btn btn-sm btn-dark rounded-pill px-4">Shop Batteries</Link>
              </div>
            </div>
          </div>

          {/* Feature: Maintenance & Accessories (Matches AccessoryRepository) */}
          <div className="col-md-4">
            <div className="card shadow-lg border-0 h-100 text-center py-4 rounded-4 border-top border-warning border-4">
              <div className="card-body">
                <FaBoxOpen size={40} className="mb-3 text-warning" />
                <h5 className="fw-bold">Accessories & Care</h5>
                <p className="small text-muted">Battery stands, distilled water cans, and terminal cleaning kits.</p>
                <Link to="/shop?category=accessories" className="btn btn-sm btn-dark rounded-pill px-4">Buy Accessories</Link>
              </div>
            </div>
          </div>

          {/* Feature: Service Request (Matches ServiceRequestRepository) */}
          <div className="col-md-4">
            <div className="card shadow-lg border-0 h-100 text-center py-4 rounded-4 border-top border-warning border-4">
              <div className="card-body">
                <FaTools size={40} className="mb-3 text-warning" />
                <h5 className="fw-bold">Service & Support</h5>
                <p className="small text-muted">Request installation, distilled water top-ups, or diagnostic tests.</p>
                <Link to="/service" className="btn btn-sm btn-dark rounded-pill px-4">Book Service</Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Specialized Product Categories */}
      <section className="container py-5 mt-5">
        <div className="text-center mb-5">
          <h2 className="fw-bold">Reliable Power for <span style={{color: 'var(--sunpower-orange)'}}>Every Need</span></h2>
          <p className="text-muted">High-quality energy storage and conversion devices.</p>
        </div>
        
        <div className="row g-4">
          {/* Automotive Lithium */}
          <div className="col-md-3">
            <div className="p-4 bg-white shadow-sm rounded-4 text-center border h-100">
              <FaBolt size={40} className="mb-3 text-warning" />
              <h5 className="fw-bold">Vehicle Upgrades</h5>
              <p className="small text-muted text-start">Switch from Lead-Acid to Lithium for faster cranking in Diesel & Petrol cars.</p>
            </div>
          </div>
          {/* Inverters */}
          <div className="col-md-3">
            <div className="p-4 bg-white shadow-sm rounded-4 text-center border h-100">
              <FaHome size={40} className="mb-3 text-warning" />
              <h5 className="fw-bold">Inverter Systems</h5>
              <p className="small text-muted text-start">Smart Pure Sine Wave inverters paired with Lithium for 24/7 home backup.</p>
            </div>
          </div>
          {/* Maintenance Items */}
          <div className="col-md-3">
            <div className="p-4 bg-white shadow-sm rounded-4 text-center border h-100">
              <FaClipboardCheck size={40} className="mb-3 text-warning" />
              <h5 className="fw-bold">Essential Care</h5>
              <p className="small text-muted text-start">Distilled water cans and heavy-duty battery stands for safe storage.</p>
            </div>
          </div>
          {/* Terminals & Plugs */}
          <div className="col-md-3">
            <div className="p-4 bg-white shadow-sm rounded-4 text-center border h-100">
              <FaTools size={40} className="mb-3 text-warning" />
              <h5 className="fw-bold">Components</h5>
              <p className="small text-muted text-start">Copper terminals, wiring kits, and high-current plugs for custom builds.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Why SunPower - Technical Context */}
      <div className="bg-dark text-white py-5">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-md-6">
              <h2 className="fw-bold mb-4">The <span className="text-warning">SunPower</span> Guarantee</h2>
              <ul className="list-unstyled">
                <li className="mb-3">✅ <strong>Digital Warranty Management:</strong> Every battery sale is recorded for easy claim processing.</li>
                <li className="mb-3">✅ <strong>Automated Service Reminders:</strong> We notify you when your inverter maintenance is due.</li>
                <li className="mb-3">✅ <strong>Verified Accessories:</strong> Only OEM-grade stands and distilled water for your expensive units.</li>
              </ul>
            </div>
            <div className="col-md-6 text-center">
               <div className="display-1 fw-bold text-warning opacity-50">SUNPOWER</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;