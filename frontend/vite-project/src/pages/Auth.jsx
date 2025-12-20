import React, { useState } from 'react';
import api from '../api/axiosConfig';
import { Battery, UserPlus, LogIn, AlertCircle } from 'lucide-react';

const Auth = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({ username: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true); 
    
    try {
      if (isLogin) {
        // --- 1. LOGIN LOGIC ---
        const res = await api.post('/auth/login', { 
          email: formData.email, 
          password: formData.password 
        });

        // Store session data returned by AuthController
        localStorage.setItem('token', res.data.token);
        localStorage.setItem('role', res.data.role); 
        localStorage.setItem('username', res.data.username);
        localStorage.setItem('userId', res.data.id);
        
        

        // --- 2. UPDATED ADMIN REDIRECT LOGIC ---
        // Checks if the role is exactly 'ADMIN' or the Spring default 'ROLE_ADMIN'
        if (res.data.role === 'ADMIN' || res.data.role === 'ROLE_ADMIN') {
          // Redirect Admin directly to the dedicated Admin Control Hub
          window.location.href = '/'; 
        } else {
          // Redirect regular Customers to the product catalog
          window.location.href = '/catalog';
        }

      } else {
        // --- 3. REGISTRATION LOGIC ---
        await api.post('/auth/register', {
          username: formData.username,
          email: formData.email,
          password: formData.password
        });
        
        alert('Registration successful! Now please login.');
        setIsLogin(true); // Switch to login view after success
      }
    } catch (err) {
      // Handles 409 Conflict (Already Registered) or 401 Unauthorized
      console.error("Auth Error:", err.response);
      const msg = err.response?.data?.message || 'Authentication failed. Please check your credentials.';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-2xl p-8 border border-slate-100">
        <div className="flex flex-col items-center mb-8">
          <div className="bg-yellow-500 p-3 rounded-2xl shadow-lg mb-4 text-slate-900">
            <Battery size={40} />
          </div>
          <h2 className="text-3xl font-black text-slate-900 tracking-tighter uppercase">SunPower</h2>
          <p className="text-slate-500 font-medium">{isLogin ? 'Welcome Back' : 'Create an Account'}</p>
        </div>

        {/* Error Display */}
        {error && (
          <div className="mb-6 p-4 bg-red-50 border-l-4 border-red-500 text-red-700 flex items-center gap-3 rounded-r-lg animate-pulse">
            <AlertCircle size={20} />
            <p className="text-sm font-bold">{error}</p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          {!isLogin && (
            <input
              type="text" placeholder="Username" required
              className="w-full p-4 bg-slate-50 border-2 border-slate-100 rounded-xl focus:border-yellow-500 outline-none transition-all"
              onChange={(e) => setFormData({...formData, username: e.target.value})}
            />
          )}
          <input
            type="email" placeholder="Email Address" required
            className="w-full p-4 bg-slate-50 border-2 border-slate-100 rounded-xl focus:border-yellow-500 outline-none transition-all"
            onChange={(e) => setFormData({...formData, email: e.target.value})}
          />
          <input
            type="password" placeholder="Password" required
            className="w-full p-4 bg-slate-50 border-2 border-slate-100 rounded-xl focus:border-yellow-500 outline-none transition-all"
            onChange={(e) => setFormData({...formData, password: e.target.value})}
          />
          <button 
            disabled={loading}
            className={`w-full ${loading ? 'bg-slate-400 cursor-not-allowed' : 'bg-slate-900 hover:bg-slate-800'} text-white font-black py-4 rounded-xl transition-all shadow-xl active:scale-95 flex items-center justify-center gap-2`}
          >
            {isLogin ? <LogIn size={20} /> : <UserPlus size={20} />}
            {loading ? 'PROCESSING...' : isLogin ? 'LOG IN' : 'REGISTER NOW'}
          </button>
        </form>

        <div className="mt-8 pt-6 border-t border-slate-100 text-center">
          <p className="text-slate-500 font-medium">
            {isLogin ? "New to SunPower? " : "Already registered? "}
            <button 
              type="button"
              onClick={() => { setIsLogin(!isLogin); setError(''); }}
              className="text-yellow-600 font-bold hover:text-yellow-700 underline"
            >
              {isLogin ? 'Register now' : 'Log in instead'}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Auth;