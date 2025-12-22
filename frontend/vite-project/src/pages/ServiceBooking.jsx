import React, { useEffect, useState } from 'react';
import api from '../api/axiosConfig';
import {
  ClipboardList,
  Send,
  CheckCircle,
  Clock,
  ShieldCheck,
  Zap,
  Activity
} from 'lucide-react';

const ServiceBooking = () => {
  const token = localStorage.getItem('token');

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [history, setHistory] = useState([]);

  const [formData, setFormData] = useState({
    requestType: 'Refill Distilled Water',
    issueDescription: ''
  });

  const serviceOptions = [
    'Refill Distilled Water',
    'System Diagnosis',
    'Battery Terminal Cleaning',
    'Backup Performance Test',
    'Inverter Connection Check',
    'Emergency Repair Visit'
  ];

  /* =========================
     FETCH SERVICE HISTORY
     ========================= */
  useEffect(() => {
    if (!token) return;

    api
      .get('/services', {
        headers: { Authorization: `Bearer ${token}` }
      })
      .then((res) => setHistory(res.data))
      .catch((err) => console.error('History error', err));
  }, [token, submitted]);

  /* =========================
     SUBMIT SERVICE REQUEST
     ========================= */
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    if (!token) {
      alert('Session expired. Please login again.');
      setLoading(false);
      return;
    }

    try {
      await api.post(
        '/services',
        {
          requestType: formData.requestType,
          issueDescription: formData.issueDescription
        },
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      );

      setSubmitted(true);
    } catch (err) {
      console.error('Booking failed:', err);
      alert('Authorization failed. Please logout and login again.');
    } finally {
      setLoading(false);
    }
  };

  /* =========================
     SUCCESS SCREEN
     ========================= */
  if (submitted) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
        <div className="bg-white p-12 rounded-[3rem] text-center max-w-lg shadow-2xl">
          <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-8">
            <CheckCircle className="text-emerald-600" size={40} />
          </div>
          <h2 className="text-3xl font-black mb-4 uppercase">
            Request Logged!
          </h2>
          <p className="text-slate-500 mb-10">
            Your appointment for{' '}
            <span className="font-bold">{formData.requestType}</span> is being processed.
          </p>
          <button
            onClick={() => setSubmitted(false)}
            className="w-full bg-yellow-500 font-black py-5 rounded-2xl"
          >
            BOOK ANOTHER SERVICE
          </button>
        </div>
      </div>
    );
  }

  /* =========================
     MAIN UI
     ========================= */
  return (
    <div className="min-h-screen bg-white flex flex-col lg:flex-row">

      {/* LEFT PANEL */}
      <div className="hidden lg:flex w-[45%] bg-gradient-to-br from-yellow-100 via-yellow-200 to-yellow-600 p-20 flex-col justify-between">
        <div>
          <div className="flex items-center gap-3 mb-16">
            <div className="bg-slate-900 p-2.5 rounded-xl">
              <Zap className="text-yellow-500" size={24} />
            </div>
            <span className="font-black tracking-widest uppercase text-sm">
              SunPower Service
            </span>
          </div>

          <h1 className="text-7xl font-black uppercase mb-8">
            Pure <br />
            <span className="text-white">Energy</span> <br />
            Support.
          </h1>
          <p className="text-xl font-bold">
            Book professional maintenance to keep systems running at 100%.
          </p>
        </div>

        <div className="space-y-6">
          <div className="flex gap-4 bg-white/20 p-6 rounded-3xl">
            <Clock size={36} />
            <div>
              <h4 className="font-black uppercase text-sm">Fast Response</h4>
              <p className="text-xs font-bold">Assigned within 4 hours</p>
            </div>
          </div>
          <div className="flex gap-4 bg-white/20 p-6 rounded-3xl">
            <ShieldCheck size={36} />
            <div>
              <h4 className="font-black uppercase text-sm">Genuine Parts</h4>
              <p className="text-xs font-bold">Official SunPower only</p>
            </div>
          </div>
        </div>
      </div>

      {/* RIGHT PANEL */}
      <div className="w-full lg:w-[55%] p-8 lg:p-20">
        <form onSubmit={handleSubmit} className="max-w-md space-y-8">

          <div>
            <label className="text-xs font-black uppercase">Type of Service</label>
            <select
              className="w-full mt-2 p-4 border rounded-xl font-bold"
              value={formData.requestType}
              onChange={(e) =>
                setFormData({ ...formData, requestType: e.target.value })
              }
            >
              {serviceOptions.map((opt) => (
                <option key={opt} value={opt}>{opt}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-xs font-black uppercase">Issue Description</label>
            <textarea
              required
              rows="4"
              className="w-full mt-2 p-4 border rounded-xl"
              onChange={(e) =>
                setFormData({ ...formData, issueDescription: e.target.value })
              }
            />
          </div>

          <button
            disabled={loading}
            className="w-full bg-slate-900 text-white py-5 rounded-xl font-black"
          >
            {loading ? 'PROCESSING...' : 'CONFIRM APPOINTMENT'}
          </button>
        </form>

        {/* HISTORY */}
        <div className="max-w-md mt-16">
          <h3 className="text-2xl font-black flex items-center gap-2 mb-6">
            <Activity className="text-yellow-500" /> My Request History
          </h3>

          {history.length === 0 ? (
            <p className="text-slate-400">No service requests found.</p>
          ) : (
            <div className="space-y-4">
              {history.map((req) => (
                <div key={req.id} className="p-6 border rounded-2xl flex justify-between">
                  <div>
                    <p className="text-xs uppercase text-slate-400">
                      {req.requestDate}
                    </p>
                    <h4 className="font-bold">{req.requestType}</h4>
                  </div>
                  <span className="font-black text-xs">{req.status}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ServiceBooking;
