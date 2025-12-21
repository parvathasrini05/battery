import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import api from '../api/axiosConfig';
import { 
  ShieldCheck, 
  User, 
  Package, 
  Hash, 
  Calendar, 
  Loader2, 
  CheckCircle, 
  AlertCircle, 
  Search 
} from 'lucide-react';

const WarrantyRegister = () => {
  const location = useLocation();
  
  // ✅ 1. Extract the names passed from the Order Hub
  const { preSelectedProductName, preSelectedCustomerName } = location.state || {};

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState({ type: '', msg: '' });

  // ✅ 2. Initialize formData with auto-filled values if redirected
  const [formData, setFormData] = useState({
    productName: preSelectedProductName || '',
    customerName: preSelectedCustomerName || '',
    serialNumber: '',
    warrantyStart: new Date().toISOString().split('T')[0] 
  });

  // ✅ 3. Handle Form Submission
  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: '', msg: '' });

    try {
        // ✅ 1. Retrieve the token from storage
        const token = localStorage.getItem('token');

        // ✅ 2. Pass the token in the headers object
        const response = await api.post('/warranties/create-by-name', formData, {
            headers: { 
                'Authorization': `Bearer ${token}` 
            }
        });
        
        setStatus({ 
            type: 'success', 
            msg: `Warranty Activated for ${formData.customerName}!` 
        });
        setFormData(prev => ({ ...prev, serialNumber: '' })); 
    } catch (err) {
        // ✅ 3. Improved error reporting
        const errorMsg = err.response?.data?.message || "Verify names and try again.";
        setStatus({ type: 'error', msg: errorMsg });
    } finally {
        setLoading(false);
    }
};
  return (
    <div className="max-w-5xl mx-auto p-6 animate-in fade-in duration-500">
      <header className="mb-8">
        <h1 className="text-3xl font-black text-slate-900 uppercase italic tracking-tighter">
          Register <span className="text-yellow-500">Warranty</span>
        </h1>
        <p className="text-slate-500 font-bold uppercase text-[10px] tracking-widest mt-1">
          Manual Name-Based Linkage
        </p>
      </header>

      <div className="bg-white p-10 rounded-[2.5rem] border border-slate-100 shadow-2xl">
        {/* Status Feedback UI */}
        {status.msg && (
          <div className={`mb-8 p-4 rounded-xl flex items-center gap-3 font-bold ${
            status.type === 'success' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'
          }`}>
            {status.type === 'success' ? <CheckCircle /> : <AlertCircle />} {status.msg}
          </div>
        )}

        <form onSubmit={handleRegister} className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* ✅ Manual Product Name Input */}
          <div className="space-y-2">
            <label className="text-xs font-black text-slate-400 uppercase ml-1 flex items-center gap-2">
                <Package size={14} /> Product Name
            </label>
            <div className="relative">
                <input 
                  type="text" 
                  required 
                  placeholder="e.g. Amaron mega" 
                  className="w-full p-4 pl-12 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:border-yellow-500 font-bold"
                  value={formData.productName} 
                  onChange={(e) => setFormData({...formData, productName: e.target.value})} 
                />
                <Search className="absolute left-4 top-4 text-slate-300" size={18} />
            </div>
          </div>

          {/* ✅ Manual Customer Name Input */}
          <div className="space-y-2">
            <label className="text-xs font-black text-slate-400 uppercase ml-1 flex items-center gap-2">
                <User size={14} /> Customer Name
            </label>
            <div className="relative">
                <input 
                  type="text" 
                  required 
                  placeholder="e.g. BHAVA" 
                  className="w-full p-4 pl-12 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:border-yellow-500 font-bold"
                  value={formData.customerName} 
                  onChange={(e) => setFormData({...formData, customerName: e.target.value})} 
                />
                <Search className="absolute left-4 top-4 text-slate-300" size={18} />
            </div>
          </div>

          {/* Serial Number Input */}
          <div className="space-y-2">
            <label className="text-xs font-black text-slate-400 uppercase ml-1 flex items-center gap-2">
                <Hash size={14} /> Serial Number
            </label>
            <input 
              type="text" 
              required 
              placeholder="SN-XXXX-XXXX" 
              className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl focus:border-yellow-500 font-bold uppercase tracking-widest"
              value={formData.serialNumber} 
              onChange={(e) => setFormData({...formData, serialNumber: e.target.value.toUpperCase()})} 
            />
          </div>

          {/* Purchase Date Input */}
          <div className="space-y-2">
            <label className="text-xs font-black text-slate-400 uppercase ml-1 flex items-center gap-2">
                <Calendar size={14} /> Purchase Date
            </label>
            <input 
              type="date" 
              required 
              className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl focus:border-yellow-500 font-bold"
              value={formData.warrantyStart} 
              onChange={(e) => setFormData({...formData, warrantyStart: e.target.value})} 
            />
          </div>

          {/* Submit Action */}
          <button 
            disabled={loading} 
            className="md:col-span-2 w-full bg-slate-900 text-white font-black py-5 rounded-3xl hover:bg-yellow-500 hover:text-slate-900 transition-all active:scale-95 flex items-center justify-center gap-3 shadow-xl disabled:bg-slate-300"
          >
            {loading ? <Loader2 className="animate-spin" /> : <ShieldCheck size={20} />}
            {loading ? 'VERIFYING NAMES...' : 'ACTIVATE PROTECTION PLAN'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default WarrantyRegister;