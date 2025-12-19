import React, { useState, useEffect } from 'react';
import api from '../api/axiosConfig';
import { Clock, CheckCircle2, Wrench, User, Calendar, Loader2, Hash } from 'lucide-react';

const ServiceQueue = () => {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState(null);

  useEffect(() => {
    fetchServiceQueue();
  }, []);

  const fetchServiceQueue = async () => {
    try {
      // FULL-STACK: Fetches all PENDING service requests from DB
      const res = await api.get('/api/service-requests/status/PENDING');
      setServices(res.data);
    } catch (err) {
      console.error("Queue fetch failed", err);
    } finally {
      setLoading(false);
    }
  };

  const handleComplete = async (requestId) => {
    setUpdatingId(requestId);
    try {
      // FULL-STACK: Updates status to 'COMPLETED' in MySQL via Backend
      await api.put(`/api/service-requests/update/${requestId}`, null, {
        params: { status: 'COMPLETED' }
      });
      
      // Remove from the local list once finished
      setServices(services.filter(s => s.id !== requestId));
      alert("Task marked as COMPLETED.");
    } catch (err) {
      alert("Failed to update service status.");
    } finally {
      setUpdatingId(null);
    }
  };

  if (loading) return <div className="flex justify-center p-20"><Loader2 className="animate-spin text-yellow-500" size={48}/></div>;

  return (
    <div className="max-w-6xl mx-auto p-6 space-y-8 animate-in fade-in duration-500">
      <header>
        <h1 className="text-3xl font-black text-slate-900 uppercase tracking-tight">
          Service <span className="text-yellow-500">Queue</span>
        </h1>
        <p className="text-slate-500 font-medium">Manage pending maintenance and repair appointments.</p>
      </header>

      {services.length === 0 ? (
        <div className="bg-white border-2 border-dashed border-slate-200 rounded-3xl p-20 text-center">
          <Wrench className="mx-auto text-slate-200 mb-4" size={64} />
          <h2 className="text-xl font-bold text-slate-400 italic">No pending service tasks.</h2>
        </div>
      ) : (
        <div className="grid gap-4">
          {services.map((job) => (
            <div key={job.id} className="bg-white border border-slate-100 p-6 rounded-3xl shadow-sm hover:shadow-md transition-all flex flex-col md:flex-row justify-between items-center gap-6">
              <div className="flex gap-6 items-start w-full">
                <div className="bg-yellow-500 p-4 rounded-2xl text-slate-900">
                  <Clock size={32} />
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-black bg-slate-100 px-2 py-1 rounded uppercase">REQ #{job.id}</span>
                    <span className="text-xs font-bold text-slate-400 flex items-center gap-1">
                      <Calendar size={12}/> {job.requestDate}
                    </span>
                  </div>
                  <h3 className="text-lg font-black text-slate-900 uppercase">{job.serviceType}</h3>
                  <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-slate-500">
                    <span className="flex items-center gap-1 font-bold"><User size={14}/> {job.customerName}</span>
                    <span className="flex items-center gap-1 font-mono text-xs bg-slate-50 px-2 rounded"><Hash size={14}/> {job.serialNumber}</span>
                  </div>
                </div>
              </div>

              <button 
                onClick={() => handleComplete(job.id)}
                disabled={updatingId === job.id}
                className="w-full md:w-auto bg-slate-900 text-white font-black px-8 py-4 rounded-2xl hover:bg-green-600 transition-all flex items-center justify-center gap-2 active:scale-95 shadow-lg"
              >
                {updatingId === job.id ? <Loader2 className="animate-spin" /> : <CheckCircle2 size={20} />}
                COMPLETE TASK
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ServiceQueue;