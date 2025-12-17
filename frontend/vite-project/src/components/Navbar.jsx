import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Zap, Bell, LogOut, LayoutDashboard, Battery, Settings } from 'lucide-react';

const Navbar = () => {
    const { user, logout } = useAuth();

    if (!user) return null; // Don't show navbar on Login/Register pages

    return (
        <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100 px-6 py-4">
            <div className="max-w-7xl mx-auto flex justify-between items-center">
                {/* Logo Section */}
                <Link to={user.role === 'ADMIN' ? '/admin' : '/catalog'} className="flex items-center gap-2 group">
                    <div className="bg-orange-600 p-2 rounded-lg group-hover:rotate-12 transition-transform">
                        <Zap className="text-white fill-white" size={24} />
                    </div>
                    <span className="text-2xl font-black bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
                        SUNPOWER
                    </span>
                </Link>

                {/* Navigation Links */}
                <div className="flex items-center gap-8">
                    {user.role === 'ADMIN' ? (
                        <>
                            <NavLink to="/admin" icon={<LayoutDashboard size={18}/>} label="Dashboard" />
                            <NavLink to="/admin/services" icon={<Settings size={18}/>} label="Service Requests" />
                        </>
                    ) : (
                        <>
                            <NavLink to="/catalog" icon={<Battery size={18}/>} label="Batteries" />
                            <NavLink to="/services" icon={<Settings size={18}/>} label="Request Service" />
                        </>
                    )}
                </div>

                {/* Profile & Notifications */}
                <div className="flex items-center gap-6">
                    <div className="relative cursor-pointer hover:bg-gray-100 p-2 rounded-full transition-colors group">
                        <Bell size={22} className="text-gray-600 group-hover:text-orange-600" />
                        <span className="absolute top-1.5 right-1.5 w-3 h-3 bg-red-500 border-2 border-white rounded-full"></span>
                    </div>

                    <div className="flex items-center gap-4 pl-4 border-l border-gray-200">
                        <div className="text-right hidden sm:block">
                            <p className="text-sm font-bold text-gray-800">{user.username}</p>
                            <p className="text-xs text-orange-600 font-medium">{user.role}</p>
                        </div>
                        <button 
                            onClick={logout}
                            className="bg-gray-100 hover:bg-red-50 text-gray-600 hover:text-red-600 p-2.5 rounded-xl transition-all"
                        >
                            <LogOut size={20} />
                        </button>
                    </div>
                </div>
            </div>
        </nav>
    );
};

// Helper Sub-component for clean NavLinks
const NavLink = ({ to, icon, label }) => (
    <Link to={to} className="flex items-center gap-2 text-gray-600 hover:text-orange-600 font-semibold transition-colors">
        {icon}
        <span>{label}</span>
    </Link>
);

export default Navbar;