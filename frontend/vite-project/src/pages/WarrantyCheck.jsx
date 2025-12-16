import React, { useState } from 'react';
import axios from 'axios';
import { FaSearch, FaCheckCircle, FaExclamationTriangle } from 'react-icons/fa';

const WarrantyCheck = () => {
  const [serial, setSerial] = useState('');
  const [phone, setPhone] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleCheck = async (e) => {
    e.preventDefault();
    setLoading(true);
    setResult(null);
    try {
      // Endpoint from your backend
      const response = await axios.get(`http://localhost:30008/api/warranties/check`, {
        params: { serialNumber: serial, customerPhone: phone }
      });
      setResult({ status: 'success', data: response.data });
    } catch (err) {
      setResult({ status: 'error', message: 'No warranty record found for these details.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <div className="card shadow-lg border-0 rounded-4 overflow-hidden">
            <div className="bg-dark p-4 text-center text-white border-bottom border-warning border-4">
              <h3 className="fw-bold m-0">Digital Warranty Check</h3>
              <p className="small text-warning mb-0">SunPower Lithium-Ion Authentication</p>
            </div>
            <div className="card-body p-4">
              <form onSubmit={handleCheck}>
                <div className="mb-3">
                  <label className="form-label small fw-bold">Battery Serial Number</label>
                  <input 
                    type="text" 
                    className="form-control form-control-lg" 
                    placeholder="e.g. SN-LI-2025-001"
                    value={serial}
                    onChange={(e) => setSerial(e.target.value)}
                    required
                  />
                </div>
                <div className="mb-4">
                  <label className="form-label small fw-bold">Registered Phone Number</label>
                  <input 
                    type="text" 
                    className="form-control form-control-lg" 
                    placeholder="Enter mobile number"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    required
                  />
                </div>
                <button type="submit" className="btn btn-sunpower w-100 py-3 fw-bold" disabled={loading}>
                  {loading ? 'Verifying...' : <><FaSearch className="me-2"/> Verify Status</>}
                </button>
              </form>

              {/* Result Area */}
              {result && (
                <div className={`mt-4 alert ${result.status === 'success' ? 'alert-success' : 'alert-danger'} rounded-4 border-0 shadow-sm`}>
                  {result.status === 'success' ? (
                    <div>
                      <h5 className="fw-bold mb-1"><FaCheckCircle className="me-2"/> Warranty Active</h5>
                      <p className="mb-0 small">Valid until: <strong>{result.data.expiryDate}</strong></p>
                      <hr/>
                      <p className="mb-0 xsmall">Coverage: Full replacement for manufacturing defects.</p>
                    </div>
                  ) : (
                    <div>
                      <h5 className="fw-bold mb-1"><FaExclamationTriangle className="me-2"/> Not Found</h5>
                      <p className="mb-0 small">{result.message}</p>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WarrantyCheck;