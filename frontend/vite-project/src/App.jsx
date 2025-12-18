import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import Auth from './pages/Auth';
import Catalog from './pages/Catalog';
import Home from './pages/Home';
import AdminDashboard from './pages/AdminDashboard'; // Import your actual Dashboard
import Navbar from './components/Navbar';
import { ShieldAlert, Home as HomeIcon } from 'lucide-react';

// --- 1. ACCESS DENIED SCREEN ---
const AccessDenied = () => (
  <div className="min-h-screen bg-slate-950 flex items-center justify-center p-6 text-center">
    <div className="space-y-6">
      <div className="bg-red-500/20 w-24 h-24 rounded-full flex items-center justify-center mx-auto border border-red-500/50">
        <ShieldAlert size={48} className="text-red-500" />
      </div>
      <h1 className="text-4xl font-black text-white">Access Denied</h1>
      <p className="text-slate-400 max-w-sm mx-auto">
        This section is restricted to shop administrators. Your current role is: <b className="text-red-400">Customer</b>.
      </p>
      <button 
        onClick={() => window.location.href = '/'}
        className="bg-yellow-500 text-slate-900 px-8 py-3 rounded-xl font-bold hover:scale-105 transition flex items-center gap-2 mx-auto"
      >
        <HomeIcon size={20} /> Return to Home
      </button>
    </div>
  </div>
);

// --- 2. ADMIN ROUTE GUARD ---
// Redirects non-admins to the Access Denied page
const AdminRoute = ({ children }) => {
  const role = localStorage.getItem('role');
  if (role !== 'ADMIN') {
    return <Navigate to="/access-denied" replace />;
  }
  return children;
};

// --- 3. MAIN LAYOUT (Defined only once here) ---
const MainLayout = () => (
  <div className="min-h-screen bg-slate-50">
    <Navbar />
    <div className="pt-20"><Outlet /></div>
  </div>
);

const Placeholder = ({ title }) => <div className="p-20 text-center text-2xl font-bold">{title} Page Coming Soon</div>;

function App() {
  // Logic to check if user has a valid session
  const isAuthenticated = () => !!localStorage.getItem('token');

  return (
    <Router>
      <Routes>
        {/* --- PUBLIC ROUTES --- */}
        <Route path="/" element={<Home />} />
        <Route path="/auth" element={<Auth />} />
        <Route path="/access-denied" element={<AccessDenied />} />

        {/* --- PROTECTED ROUTES (Requires Login) --- */}
        <Route element={isAuthenticated() ? <MainLayout /> : <Navigate to="/auth" />}>
          
          <Route path="/catalog" element={<Catalog />} />
          <Route path="/service" element={<Placeholder title="Service Request" />} />
          <Route path="/warranty" element={<Placeholder title="Warranty Check" />} />

          {/* --- ADMIN ONLY ROUTES (Requires ADMIN Role) --- */}
          <Route 
            path="/admin" 
            element={
              <AdminRoute>
                <AdminDashboard /> 
              </AdminRoute>
            } 
          />
          <Route 
            path="/claims" 
            element={
              <AdminRoute>
                <Placeholder title="Claims Management" />
              </AdminRoute>
            } 
          />

          <Route path="/home" element={<Navigate to="/catalog" />} />
        </Route>

        {/* --- FALLBACK --- */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
}

export default App;