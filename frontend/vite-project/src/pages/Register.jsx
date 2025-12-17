import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';

const Register = () => {
    const [formData, setFormData] = useState({ 
        email: '', 
        password: '', 
        role: 'STAFF' // Default role for new shop/staff users
    });
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleRegister = async (e) => {
        e.preventDefault();
        setError('');
        setMessage('');

        try {
            // Connecting to your Eclipse Backend
            const response = await axios.post('http://localhost:30008/api/auth/register', formData);
            
            setMessage("Registration Successful! Redirecting to login...");
            
            // Automatically redirect to login after a short delay
            setTimeout(() => {
                navigate('/login');
            }, 2000);

        } catch (err) {
            console.error("Registration error:", err);
            // Handle specific backend errors (e.g., email already exists)
            setError('Registration failed. Email might be in use or connection error.');
        }
    };

    return (
        <div className="container d-flex justify-content-center align-items-center" style={{ minHeight: '80vh' }}>
            <div className="card shadow-lg border-0" style={{ width: '400px', borderRadius: '15px' }}>
                <div className="card-body p-5">
                    <div className="text-center mb-4">
                        <h2 className="fw-bold"><span style={{ color: 'var(--sunpower-gold)' }}>SUN</span>POWER</h2>
                        <p className="text-muted">User Registration</p>
                    </div>

                    {message && <div className="alert alert-success small">{message}</div>}
                    {error && <div className="alert alert-danger small">{error}</div>}

                    <form onSubmit={handleRegister}>
                        <div className="mb-3">
                            <label className="form-label small fw-bold">Email Address</label>
                            <input 
                                type="email" 
                                name="email"
                                className="form-control" 
                                placeholder="Enter your email" 
                                onChange={handleChange}
                                required
                            />
                        </div>
                        <div className="mb-3">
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
                        {/* Role selection can be hidden or set automatically, but here we explicitly show the default STAFF role */}
                        <input type="hidden" name="role" value="STAFF" />

                        <button type="submit" className="btn btn-sunpower w-100 py-2 mb-3">
                            Submit
                        </button>
                    </form>
                    
                    <div className="text-center">
                        <p className="small text-muted">Already have an account? <Link to="/login" style={{color: 'var(--sunpower-orange)'}}>Login here</Link></p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Register;