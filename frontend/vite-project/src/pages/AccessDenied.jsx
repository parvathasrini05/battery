import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ShieldAlert, Home } from 'lucide-react';

const AccessDenied = () => {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-6 text-center">
      <div className="space-y-6">
        <div className="bg-red-500/20 w-24 h-24 rounded-full flex items-center justify-center mx-auto border border-red-500/50">
          <ShieldAlert size={48} className="text-red-500" />
        </div>
        <h1 className="text-4xl font-black text-white">Access Denied</h1>
        <p className="text-slate-400 max-w-sm">This section is restricted to shop administrators. Your current role is: <b>Customer</b>.</p>
        <button 
          onClick={() => navigate('/')}
          className="bg-yellow-500 text-slate-900 px-8 py-3 rounded-xl font-bold hover:scale-105 transition"
        >
          Return to Home
        </button>
      </div>
    </div>
  );
};
export default AccessDenied;