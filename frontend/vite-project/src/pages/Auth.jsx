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
    setLoading(true); // Prevent multiple clicks
    
    try {
      if (isLogin) {
        const res = await api.post('/auth/login', { 
          email: formData.email, 
          password: formData.password 
        });

        // Store data exactly as the App components expect them
        localStorage.setItem('token', res.data.token);
        localStorage.setItem('role', res.data.role); 
        localStorage.setItem('username', res.data.username);

        // Force reload to refresh App.jsx state and Navbar
        if (res.data.role === 'ADMIN' || res.data.role === 'ROLE_ADMIN') {
          window.location.href = '/admin';
        } else {
          window.location.href = '/catalog';
        }
      } else {
        await api.post('/auth/register', formData);
        alert('Registration successful! Please login.');
        setIsLogin(true);
      }
    } catch (err) {
      console.error("Auth Error:", err.response); // See details in F12 Console
      const msg = err.response?.data?.message || 'Connection failed. Check if Backend is running.';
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

        {error && (
          <div className="mb-6 p-4 bg-red-50 border-l-4 border-red-500 text-red-700 flex items-center gap-3 rounded-r-lg">
            <AlertCircle size={20} />
            <p className="text-sm font-bold">{error}</p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          {!isLogin && (
            <input
              type="text" placeholder="Username" required
              className="w-full p-4 bg-slate-50 border-2 border-slate-100 rounded-xl focus:border-yellow-500 outline-none"
              onChange={(e) => setFormData({...formData, username: e.target.value})}
            />
          )}
          <input
            type="email" placeholder="Email Address" required
            className="w-full p-4 bg-slate-50 border-2 border-slate-100 rounded-xl focus:border-yellow-500 outline-none"
            onChange={(e) => setFormData({...formData, email: e.target.value})}
          />
          <input
            type="password" placeholder="Password" required
            className="w-full p-4 bg-slate-50 border-2 border-slate-100 rounded-xl focus:border-yellow-500 outline-none"
            onChange={(e) => setFormData({...formData, password: e.target.value})}
          />
          <button 
            disabled={loading}
            className={`w-full ${loading ? 'bg-slate-400' : 'bg-slate-900 hover:bg-slate-800'} text-white font-black py-4 rounded-xl transition-all shadow-xl active:scale-95`}
          >
            {loading ? 'PROCESSING...' : isLogin ? 'LOG IN' : 'REGISTER NOW'}
          </button>
        </form>

        <div className="mt-8 pt-6 border-t border-slate-100 text-center">
          <button onClick={() => { setIsLogin(!isLogin); setError(''); }} className="text-yellow-600 font-bold underline">
            {isLogin ? "New to SunPower? Register" : "Already registered? Log in"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Auth;