import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Battery, Package, ShieldCheck, Wrench, Home, LayoutDashboard, Bell } from 'lucide-react';

const Navbar = () => {
  const navigate = useNavigate();
  const isLoggedIn = !!localStorage.getItem('token'); 
  const role = localStorage.getItem('role');
  
  // Logic to determine if user is Admin
  const isAdmin = role === 'ADMIN' || role === 'ROLE_ADMIN';

  const handleLogout = () => {
    localStorage.clear();
    // Using window.location.href ensures a total state reset
    window.location.href = '/auth';
  };

  const handleCatalogGuard = (e) => {
    e.preventDefault();
    if (isLoggedIn) {
      navigate('/catalog');
    } else {
      navigate('/auth'); 
    }
  };

  return (
    <nav className="fixed top-0 w-full z-50 bg-slate-900 border-b border-slate-800 shadow-2xl h-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full">
        <div className="flex justify-between h-full items-center">
           
          {/* Logo Section */}
          <Link to="/" className="flex items-center gap-3">
             <div className="bg-yellow-500 p-1.5 rounded-lg">
                <Battery className="text-slate-900" size={24} />
             </div>
             <span className="text-2xl font-black tracking-tighter text-white uppercase">
                SUN<span className="text-yellow-500">POWER</span>
             </span>
          </Link>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center gap-2 lg:gap-6">
            <NavLink to="/" icon={<Home size={18} />} label="Home" />
            
            <button 
              onClick={handleCatalogGuard}
              className="flex items-center gap-2 text-slate-300 font-bold hover:text-yellow-500 transition-all px-3 py-2 rounded-md hover:bg-slate-800"
            >
              <Package size={18} /> Catalog
            </button>

            

            <NavLink to="/warranty-check" icon={<ShieldCheck size={18} />} label="Warranty" />
            <NavLink to="/services" icon={<Wrench size={18} />} label="Services" />
            {isLoggedIn && !isAdmin && (
  <NavLink to="/my-orders" icon={<Package size={18} />} label="My Orders" />
)}
            {/* DASHBOARD: Visible only to logged-in Admins, points to admin-hub */}
            {isLoggedIn && isAdmin && (
              <NavLink to="/admin-hub" icon={<LayoutDashboard size={18} />} label="Dashboard" />
            )}

            {/* DASHBOARD & ORDERS: Visible only to logged-in Admins */}
{isLoggedIn && isAdmin && (
  <>
    <NavLink to="/admin-hub" icon={<LayoutDashboard size={18} />} label="Dashboard" />
    
    {/* ✅ Correctly wrapped inside the fragment to prevent Vite syntax errors */}
    <NavLink to="/admin/orders" icon={<Package size={18} />} label="Orders" />
  </>
)}

            {/* Notification Bell */}
            <button className="p-2 text-slate-300 hover:text-yellow-500 hover:bg-slate-800 rounded-full relative transition-all">
              <Bell size={22} />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-slate-900"></span>
            </button>
          </div>

          {/* Login/Logout Action */}
          <div className="flex items-center">
            {isLoggedIn ? (
              <button 
                onClick={handleLogout}
                className="bg-red-500/10 text-red-500 border border-red-500/20 px-6 py-2 rounded-lg font-bold hover:bg-red-50 hover:text-white transition-all"
              >
                Logout
              </button>
            ) : (
              <Link 
                to="/auth" 
                className="bg-yellow-500 text-slate-900 px-8 py-2.5 rounded-lg font-bold hover:bg-yellow-400 transition-transform active:scale-95 shadow-lg shadow-yellow-500/20"
              >
                Login
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

const NavLink = ({ to, icon, label }) => (
  <Link 
    to={to} 
    className="flex items-center gap-2 text-slate-300 font-bold hover:text-yellow-500 transition-all px-3 py-2 rounded-md hover:bg-slate-800 whitespace-nowrap text-sm lg:text-base"
  >
    {icon} {label}
  </Link>
);

export default Navbar;