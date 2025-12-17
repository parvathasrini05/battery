import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Login = () => {
    const [credentials, setCredentials] = useState({ email: '', password: '' });
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleChange = (e) => {
        setCredentials({ ...credentials, [e.target.name]: e.target.value });
    };

    const handleLogin = async (e) => {
        e.preventDefault();
        try {
            // Connecting to your Eclipse Backend
            const response = await axios.post('http://localhost:30008/api/auth/login', credentials);
            
            // Storing the JWT Token in LocalStorage
            localStorage.setItem('token', response.data.token);
            localStorage.setItem('userEmail', response.data.email);
            
            alert("Login Successful!");
            navigate('/'); // Redirect to Home
        } catch (err) {
            setError('Invalid email or password. Please try again.');
        }
    };

    return (
        <div className="container d-flex justify-content-center align-items-center" style={{ minHeight: '80vh' }}>
            <div className="card shadow-lg border-0" style={{ width: '400px', borderRadius: '15px' }}>
                <div className="card-body p-5">
                    <div className="text-center mb-4">
                        <h2 className="fw-bold"><span style={{ color: 'var(--sunpower-gold)' }}>SUN</span>POWER</h2>
                        <p className="text-muted">Sign in to manage your energy</p>
                    </div>

                    {error && <div className="alert alert-danger small">{error}</div>}

                    <form onSubmit={handleLogin}>
                        <div className="mb-3">
                            <label className="form-label small fw-bold">Email Address</label>
                            <input 
                                type="email" 
                                name="email"
                                className="form-control" 
                                placeholder="name@example.com" 
                                onChange={handleChange}
                                required
                            />
                        </div>
                        <div className="mb-4">
                            <label className="form-label small fw-bold">Password</label>
                            <input 
                                type="password" 
                                name="password"
                                className="form-control" 
                                placeholder="••••••••" 
                                onChange={handleChange}
                                required
                            />
                        </div>
                        <button type="submit" className="btn btn-sunpower w-100 py-2 mb-3">
                            Login
                        </button>
                    </form>
                    
                    <div className="text-center">
                        <p className="small text-muted">Don't have an account? <a href="/register" style={{color: 'var(--sunpower-orange)'}}>Register here</a></p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;