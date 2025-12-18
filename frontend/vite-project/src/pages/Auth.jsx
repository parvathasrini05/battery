import React, { useState } from 'react';
import api from '../api/axiosConfig';
import { useNavigate } from 'react-router-dom';
import { Battery, UserPlus, LogIn, AlertCircle } from 'lucide-react';

const Auth = () => {
    const [isLogin, setIsLogin] = useState(true);
    const [formData, setFormData] = useState({ username: '', email: '', password: '' });
    const [error, setError] = useState(''); // Added for better UI error handling
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError(''); // Clear previous errors
        
        try {
            if (isLogin) {
                // 1. POST to your AuthController @PostMapping("/login")
                const res = await api.post('/auth/login', { 
                    email: formData.email, 
                    password: formData.password 
                });

                // 2. Destructure the Map returned by your Java Controller
                const { token, role, email, username } = res.data;

                // 3. Store data in localStorage
                localStorage.setItem('token', token);
                localStorage.setItem('role', role); // Stores "ADMIN" or "CUSTOMER"
                localStorage.setItem('email', email);
                localStorage.setItem('username', username);

                // 4. Role-based routing
                if (role === 'ADMIN') {
                    navigate('/Dashboard');
                } else {
                    navigate('/catalog');
                }
            } else {
                // POST to your AuthController @PostMapping("/register")
                await api.post('/auth/register', formData);
                alert('Registration successful! Please login.');
                setIsLogin(true);
            }
        } catch (err) {
            // Enhanced error reporting from backend
            const errorMessage = err.response?.data?.message || 'Authentication failed. Please check your credentials.';
            setError(errorMessage);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4">
            <div className="max-w-md w-full bg-white rounded-2xl shadow-2xl p-8 border border-slate-100">
                <div className="flex flex-col items-center mb-8">
                    <div className="bg-yellow-500 p-3 rounded-2xl shadow-lg mb-4">
                        <Battery className="w-10 h-10 text-slate-900" />
                    </div>
                    <h2 className="text-3xl font-black text-slate-900 tracking-tighter">SUN<span className="text-yellow-500">POWER</span></h2>
                    <p className="text-slate-500 font-medium">{isLogin ? 'Welcome Back' : 'Create an Account'}</p>
                </div>

                {/* Error Alert Display */}
                {error && (
                    <div className="mb-6 p-4 bg-red-50 border-l-4 border-red-500 text-red-700 flex items-center gap-3 rounded-r-lg animate-shake">
                        <AlertCircle size={20} />
                        <p className="text-sm font-bold">{error}</p>
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-5">
                    {!isLogin && (
                        <div>
                            <label className="block text-xs font-bold text-slate-400 uppercase mb-2 ml-1">Username</label>
                            <input
                                type="text"
                                placeholder="Enter username"
                                className="w-full p-4 bg-slate-50 border-2 border-slate-100 rounded-xl focus:border-yellow-500 outline-none transition-all font-medium"
                                onChange={(e) => setFormData({...formData, username: e.target.value})}
                                required
                            />
                        </div>
                    )}
                    
                    <div>
                        <label className="block text-xs font-bold text-slate-400 uppercase mb-2 ml-1">Email Address</label>
                        <input
                            type="email"
                            placeholder="Enter email address"
                            className="w-full p-4 bg-slate-50 border-2 border-slate-100 rounded-xl focus:border-yellow-500 outline-none transition-all font-medium"
                            onChange={(e) => setFormData({...formData, email: e.target.value})}
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-xs font-bold text-slate-400 uppercase mb-2 ml-1">Password</label>
                        <input
                            type="password"
                            placeholder="••••••••"
                            className="w-full p-4 bg-slate-50 border-2 border-slate-100 rounded-xl focus:border-yellow-500 outline-none transition-all font-medium"
                            onChange={(e) => setFormData({...formData, password: e.target.value})}
                            required
                        />
                    </div>

                    <button className="w-full bg-slate-900 hover:bg-slate-800 text-white font-black py-4 rounded-xl transition-all duration-200 flex items-center justify-center gap-3 shadow-xl active:scale-95">
                        {isLogin ? <LogIn size={22} className="text-yellow-500"/> : <UserPlus size={22} className="text-yellow-500"/>}
                        {isLogin ? 'LOG IN' : 'CREATE ACCOUNT'}
                    </button>
                </form>

                <div className="mt-8 pt-6 border-t border-slate-100 text-center">
                    <p className="text-slate-500 font-medium">
                        {isLogin ? "New to SunPower? " : "Already registered? "}
                        <button 
                            onClick={() => setIsLogin(!isLogin)}
                            className="text-yellow-600 font-bold hover:text-yellow-700 transition-colors"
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