import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';

// Component Imports (We will create these next)
import Home from './pages/home';
import Shop from './pages/Shop';
import WarrantyCheck from './pages/WarrantyCheck';
import ServiceRequest from './pages/ServiceRequest';
import Login from './pages/Login';
import Register from './pages/Register';

function App() {
  return (
    <Router>
      <nav className="navbar navbar-expand-lg navbar-dark navbar-sunpower sticky-top">
        <div className="container">
          <Link className="navbar-brand fw-bold" to="/">
            <span style={{ color: 'var(--sunpower-gold)' }}>SUN</span>POWER
          </Link>
          <div className="collapse navbar-collapse">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item"><Link className="nav-link" to="/shop">Products</Link></li>
              <li className="nav-item"><Link className="nav-link" to="/warranty">Warranty Check</Link></li>
              <li className="nav-item"><Link className="nav-link" to="/service">Book Service</Link></li>
              <li className="nav-item"><Link className="btn btn-sunpower ms-lg-3" to="/login">Login</Link></li>
            </ul>
          </div>
        </div>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/warranty" element={<WarrantyCheck />} />
        <Route path="/service" element={<ServiceRequest />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Routes>

      <footer className="py-4 bg-dark text-white text-center mt-5">
        <p>&copy; 2025 SunPower Battery Systems. All Rights Reserved.</p>
      </footer>
    </Router>
  );
}

export default App;