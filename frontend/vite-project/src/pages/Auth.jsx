import React, { useState } from 'react';
import api from '../api/axiosConfig';
import { useNavigate } from 'react-router-dom';
import { Battery, UserPlus, LogIn } from 'lucide-react';

const Auth = () => {
    const [isLogin, setIsLogin] = useState(true);
    const [formData, setFormData] = useState({ username: '', email: '', password: '' });
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (isLogin) {
                const res = await api.post('/auth/login', { 
                    email: formData.email, 
                    password: formData.password 
                });
                // Store backend response data
                localStorage.setItem('token', res.data.token);
                localStorage.setItem('role', res.data.role);
                localStorage.setItem('email', res.data.email);

                // Role-based routing
                if (res.data.role === 'ADMIN') navigate('/admin');
                else navigate('/catalog');
            } else {
                await api.post('/auth/register', formData);
                alert('Registration successful! Please login.');
                setIsLogin(true);
            }
        } catch (err) {
            alert(err.response?.data?.message || 'Authentication failed');
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
            <div className="max-w-md w-full bg-white rounded-xl shadow-lg p-8">
                <div className="flex flex-col items-center mb-8">
                    <Battery className="w-12 h-12 text-yellow-500 mb-2" />
                    <h2 className="text-3xl font-bold text-gray-800">SunPower</h2>
                    <p className="text-gray-500">{isLogin ? 'Welcome Back' : 'Create an Account'}</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                    {!isLogin && (
                        <input
                            type="text"
                            placeholder="Username"
                            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-yellow-400 outline-none"
                            onChange={(e) => setFormData({...formData, username: e.target.value})}
                            required
                        />
                    )}
                    <input
                        type="email"
                        placeholder="Email Address"
                        className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-yellow-400 outline-none"
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                        required
                    />
                    <input
                        type="password"
                        placeholder="Password"
                        className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-yellow-400 outline-none"
                        onChange={(e) => setFormData({...formData, password: e.target.value})}
                        required
                    />
                    <button className="w-full bg-yellow-500 hover:bg-yellow-600 text-white font-bold py-3 rounded-lg transition duration-200 flex items-center justify-center gap-2">
                        {isLogin ? <LogIn size={20}/> : <UserPlus size={20}/>}
                        {isLogin ? 'Login' : 'Register'}
                    </button>
                </form>

                <p className="mt-6 text-center text-gray-600">
                    {isLogin ? "Don't have an account? " : "Already have an account? "}
                    <button 
                        onClick={() => setIsLogin(!isLogin)}
                        className="text-yellow-600 font-semibold hover:underline"
                    >
                        {isLogin ? 'Register' : 'Login'}
                    </button>
                </p>
            </div>
        </div>
    );
};

export default Auth;