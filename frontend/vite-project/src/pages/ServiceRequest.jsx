import React, { useState } from 'react';
import axios from 'axios';
import { FaTools, FaTruck, FaClock, FaCheckCircle } from 'react-icons/fa';

const ServiceRequest = () => {
    const [formData, setFormData] = useState({
        customerName: '',
        phone: '',
        requestType: 'Distilled Water Refill', // Default matching your backend types
        issueDescription: '',
        address: ''
    });

    const [submitted, setSubmitted] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            // This hits your ServiceRequestController in Eclipse (Port 30008)
            await axios.post('http://localhost:30008/api/services', formData);
            setSubmitted(true);
        } catch (err) {
            alert("Error submitting request. Please check if the backend is running.");
        } finally {
            setLoading(false);
        }
    };

    if (submitted) {
        return (
            <div className="container py-5 text-center">
                <div className="card shadow border-0 p-5 rounded-4 mx-auto" style={{ maxWidth: '500px' }}>
                    <FaCheckCircle size={80} className="text-success mb-4" />
                    <h2 className="fw-bold">Request Received!</h2>
                    <p className="text-muted">Your service ticket for <strong>{formData.requestType}</strong> has been created. A SunPower technician will contact you shortly.</p>
                    <button className="btn btn-sunpower mt-3" onClick={() => setSubmitted(false)}>Book Another Service</button>
                </div>
            </div>
        );
    }

    return (
        <div className="container py-5">
            <div className="row align-items-center">
                {/* Left Side: Info */}
                <div className="col-lg-5 mb-5 mb-lg-0">
                    <h1 className="display-4 fw-bold mb-4">Professional <span style={{ color: 'var(--sunpower-orange)' }}>Maintenance</span></h1>
                    <p className="lead text-muted mb-4">Keep your Diesel/Petrol vehicle batteries and Home Inverters running at peak performance with authorized SunPower care.</p>
                    
                    <div className="d-flex mb-4">
                        <div className="bg-warning p-3 rounded-circle me-3 d-flex align-items-center justify-content-center" style={{ width: '60px', height: '60px' }}>
                            <FaTruck size={25} />
                        </div>
                        <div>
                            <h5 className="fw-bold mb-0">Doorstep Service</h5>
                            <p className="small text-muted">We come to you for distilled water refills and stands installation.</p>
                        </div>
                    </div>

                    <div className="d-flex">
                        <div className="bg-warning p-3 rounded-circle me-3 d-flex align-items-center justify-content-center" style={{ width: '60px', height: '60px' }}>
                            <FaClock size={25} />
                        </div>
                        <div>
                            <h5 className="fw-bold mb-0">Quick Turnaround</h5>
                            <p className="small text-muted">Diagnostic reports and repairs completed within 24-48 hours.</p>
                        </div>
                    </div>
                </div>

                {/* Right Side: Form */}
                <div className="col-lg-6 offset-lg-1">
                    <div className="card shadow-lg border-0 rounded-4 overflow-hidden">
                        <div className="bg-dark p-4 text-white">
                            <h4 className="m-0 fw-bold"><FaTools className="me-2 text-warning"/> Service Booking Form</h4>
                        </div>
                        <div className="card-body p-4">
                            <form onSubmit={handleSubmit}>
                                <div className="row">
                                    <div className="col-md-6 mb-3">
                                        <label className="form-label small fw-bold">Full Name</label>
                                        <input type="text" name="customerName" className="form-control" onChange={handleChange} required />
                                    </div>
                                    <div className="col-md-6 mb-3">
                                        <label className="form-label small fw-bold">Mobile Number</label>
                                        <input type="text" name="phone" className="form-control" onChange={handleChange} required />
                                    </div>
                                </div>

                                <div className="mb-3">
                                    <label className="form-label small fw-bold">Service Type</label>
                                    <select name="requestType" className="form-select" onChange={handleChange}>
                                        <option value="Distilled Water Refill">Distilled Water Refill</option>
                                        <option value="Inverter Diagnostic">Inverter Diagnostic</option>
                                        <option value="New Battery Installation">New Battery Installation</option>
                                        <option value="Warranty Inspection">Warranty Inspection</option>
                                        <option value="Accessory Setup (Stands)">Accessory Setup (Stands)</option>
                                    </select>
                                </div>

                                <div className="mb-3">
                                    <label className="form-label small fw-bold">Service Address</label>
                                    <textarea name="address" className="form-control" rows="2" placeholder="Where should our technician visit?" onChange={handleChange} required></textarea>
                                </div>

                                <div className="mb-4">
                                    <label className="form-label small fw-bold">Description of Issue</label>
                                    <textarea name="issueDescription" className="form-control" rows="3" placeholder="Briefly describe the battery/inverter status..." onChange={handleChange}></textarea>
                                </div>

                                <button type="submit" className="btn btn-sunpower w-100 py-3 fw-bold" disabled={loading}>
                                    {loading ? 'Submitting...' : 'Confirm Booking'}
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ServiceRequest;