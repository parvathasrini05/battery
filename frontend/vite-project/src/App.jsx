import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import Auth from './pages/Auth';
import Catalog from './pages/Catalog';
import Home from './pages/Home';
import Navbar from './components/Navbar';
import AdminHub from './pages/AdminHub';
import InventoryControl from './pages/InventoryControl';
import ServiceBooking from './pages/ServiceBooking';
import WarrantyRegister from './pages/WarrantyRegister';
import ClaimProcessing from './pages/ClaimProcessing'; 
import ServiceQueue from './pages/ServiceQueue';
import AdminOrders from './pages/AdminOrders';
import MyOrders from './pages/MyOrders';
import WarrantyChecker from './components/WarrantyChecker';
import AdminServiceManager from './pages/AdminServiceManager';

const userRole = localStorage.getItem('role');
const isAdmin = userRole === 'ADMIN' || userRole === 'ROLE_ADMIN';
// --- 1. MAIN LAYOUT ---
// Wraps protected routes with the Navbar
const MainLayout = () => (
  <div className="min-h-screen bg-slate-50">
    <Navbar />
    <div className="pt-20"><Outlet /></div>
  </div>
);

// --- 2. PLACEHOLDER FOR SUB-PAGES ---
const Placeholder = ({ title }) => (
  <div className="p-20 text-center text-2xl font-bold bg-white m-10 rounded-2xl shadow-sm border border-slate-100">
    {title} Module Coming Soon
  </div>
);

function App() {
  // Authentication & Role Helpers
  const isAuthenticated = () => !!localStorage.getItem('token');
  const userRole = localStorage.getItem('role');
  const isAdmin = userRole === 'ADMIN' || userRole === 'ROLE_ADMIN';

  return (
    <Router>
      <Routes>
        {/* --- PUBLIC ROUTES --- */}
        <Route path="/" element={<Home />} />
        <Route path="/auth" element={<Auth />} />

        {/* --- PROTECTED ROUTES (Requires Login) --- */}
        <Route element={isAuthenticated() ? <MainLayout /> : <Navigate to="/auth" replace />}>
          
          {/* CUSTOMER ACCESSIBLE ROUTES */}
          <Route path="/catalog" element={<Catalog />} />
          <Route path="/services" element={<ServiceBooking />} />
          <Route path="/my-orders" element={<MyOrders/>} />
         <Route path="/warranty-check" element={<WarrantyChecker />} />
          

          {/* --- ADMIN ONLY ROUTES (Step 4 Implementation) --- 
              Only accessible if role is exactly ADMIN 
          */}
          {isAdmin && (
            <>
              {/* This is the page the Admin is redirected to after login */}
              <Route path="/admin-hub" element={<AdminHub />} />
              
              {/* Admin Hub Sub-Modules */}
              <Route path="/admin/inventory" element={<InventoryControl />} />
              <Route path="/admin/inventory" element={<Placeholder title="Inventory Management" />} />
             <Route path="/admin/warranty-register" element={<WarrantyRegister />} />
              <Route path="/admin/claims" element={<ClaimProcessing />} />
             <Route path="/admin/service-queue" element={<ServiceQueue />} />
             <Route path="/admin/orders" element={<AdminOrders />} />
             <Route path="/admin/services" element={<AdminServiceManager/>}/>
            </>
          )}

          {/* Simple redirect for /home */}
          <Route path="/home" element={<Navigate to="/catalog" replace />} />
        </Route>

        {/* --- FALLBACK --- */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;