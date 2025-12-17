import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Battery, Package, ShieldCheck, Wrench, LogIn, User, Bell } from 'lucide-react';

const Navbar = () => {
  const navigate = useNavigate();
  const isLoggedIn = !!localStorage.getItem('token');
  const role = localStorage.getItem('role');

  return (
    <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-gray-100 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          
          {/* Logo Section */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="bg-gradient-to-br from-yellow-400 to-yellow-600 p-2 rounded-xl shadow-lg group-hover:rotate-12 transition-transform">
              <Battery className="text-white" size={26} />
            </div>
            <span className="text-2xl font-black tracking-tighter text-gray-900">
              SUN<span className="text-yellow-500">POWER</span>
            </span>
          </Link>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center gap-10">
            <NavLink to="/catalog" icon={<Package size={18} />} label="Catalog" />
            <NavLink to="/warranty-check" icon={<ShieldCheck size={18} />} label="Warranty" />
            <NavLink to="/services" icon={<Wrench size={18} />} label="Services" />
          </div>

          {/* Action Section */}
          <div className="flex items-center gap-4">
            {isLoggedIn ? (
              <div className="flex items-center gap-4">
                <button className="p-2 text-gray-500 hover:bg-gray-100 rounded-full relative">
                  <Bell size={22} />
                  <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
                </button>
                <Link 
                  to={role === 'ADMIN' ? "/admin" : "/dashboard"} 
                  className="flex items-center gap-2 bg-gray-900 text-white px-5 py-2.5 rounded-full font-semibold hover:bg-gray-800 transition"
                >
                  <User size={18} /> Profile
                </Link>
              </div>
            ) : (
              <Link 
                to="/auth" 
                className="flex items-center gap-2 bg-yellow-500 text-white px-6 py-2.5 rounded-full font-bold shadow-lg shadow-yellow-500/30 hover:bg-yellow-600 hover:scale-105 transition active:scale-95"
              >
                <LogIn size={18} /> Login
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

const NavLink = ({ to, icon, label }) => (
  <Link to={to} className="flex items-center gap-2 text-gray-600 font-semibold hover:text-yellow-600 transition-colors relative group">
    {icon} {label}
    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-yellow-500 transition-all group-hover:w-full"></span>
  </Link>
);

export default Navbar;