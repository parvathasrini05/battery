import React from 'react';
import { BrowserRouter as Router, Routes, Route, NavLink, Link } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';

// Component Imports
import Home from './pages/home'; // Fixed case sensitivity
import Shop from './pages/Shop';
import WarrantyCheck from './pages/WarrantyCheck';
import ServiceRequest from './pages/ServiceRequest';
import Login from './pages/Login';
import AdminDashboard from './pages/AdminDashboard';

function App() {
  return (
    <Router>
      <nav className="navbar navbar-expand-lg navbar-dark navbar-sunpower sticky-top py-3">
        <div className="container">
          {/* Brand Logo - Links to Home */}
          <Link className="navbar-brand fw-bold fs-3" to="/">
            <span style={{ color: 'var(--sunpower-gold)' }}>SUN</span>POWER
          </Link>

          {/* Mobile Toggle Button */}
          <button className="navbar-toggler border-0" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto align-items-center">
              {/* Home Link - Styled as the primary starting point */}
              <li className="nav-item px-2">
                <NavLink 
                  className={({ isActive }) => isActive ? "nav-link active" : "nav-link"} 
                  to="/"
                >
                  Home
                </NavLink>
              </li>

              <li className="nav-item px-2">
                <NavLink className="nav-link" to="/shop">Shop</NavLink>
              </li>

              <li className="nav-item px-2">
                <NavLink className="nav-link" to="/warranty">Warranty Check</NavLink>
              </li>

              <li className="nav-item px-2">
                <NavLink className="nav-link" to="/service">Book Service</NavLink>
              </li>

              {/* Login Button */}
              <li className="nav-item ms-lg-3">
                <Link className="btn btn-sunpower px-4 rounded-pill shadow-sm fw-bold" to="/login">
                  Login
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      {/* Page Content */}
      <main style={{ minHeight: '80vh' }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/warranty" element={<WarrantyCheck />} />
          <Route path="/service" element={<ServiceRequest />} />
          <Route path="/login" element={<Login />} />
          <Route path="/admin" element={<AdminDashboard />} />
        </Routes>
      </main>

      <footer className="py-5 bg-dark text-white text-center mt-5 border-top border-warning border-4">
        <div className="container">
          <h4 className="fw-bold"><span style={{ color: 'var(--sunpower-gold)' }}>SUN</span>POWER</h4>
          <p className="text-muted small mb-4">Leading Lithium-Ion Technology for Home and Automotive.</p>
          <p className="mb-0 opacity-50">&copy; 2025 SunPower Battery Systems. All Rights Reserved.</p>
        </div>
      </footer>
    </Router>
  );
}

export default App;