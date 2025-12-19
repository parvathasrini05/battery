import React, { useState, useEffect } from 'react';
import api from '../api/axiosConfig';
import { ShieldCheck, User, Package, Hash, Calendar, Loader2, CheckCircle, AlertCircle } from 'lucide-react';

const WarrantyRegister = () => {
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [status, setStatus] = useState({ type: '', msg: '' });
  
  // Lists fetched from your DB for the dropdowns
  const [products, setProducts] = useState([]);
  const [customers, setCustomers] = useState([]);

  // Form State matching your Warranty Model
  const [formData, setFormData] = useState({
    productId: '',
    customerId: '',
    serialNumber: '',
    warrantyStart: new Date().toISOString().split('T')[0] 
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      // Parallel fetch to populate the dropdowns
      const [prodRes, custRes] = await Promise.all([
        api.get('/products'), 
        api.get('/api/auth/users') // Ensure this endpoint exists to list users
      ]);
      setProducts(prodRes.data);
      setCustomers(custRes.data);
    } catch (err) {
      console.error("Failed to load dependency data", err);
    } finally {
      setFetching(false);
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: '', msg: '' });

    try {
      // Connects to: @PostMapping("/create/{productId}/{customerId}")
      const response = await api.post(
        `/api/warranties/create/${formData.productId}/${formData.customerId}`, 
        {
          serialNumber: formData.serialNumber,
          warrantyStart: formData.warrantyStart
        }
      );
      
      setStatus({ 
        type: 'success', 
        msg: `Warranty Activated! Expiry: ${response.data.warrantyEnd}` 
      });
      setFormData({ ...formData, serialNumber: '' }); 
    } catch (err) {
      setStatus({ type: 'error', msg: "Failed to create warranty record." });
    } finally {
      setLoading(false);
    }
  };

  if (fetching) return <div className="flex justify-center p-20"><Loader2 className="animate-spin text-yellow-500" size={40}/></div>;

  return (
    <div className="max-w-5xl mx-auto p-6 animate-in fade-in duration-500">
      <header className="mb-8">
        <h1 className="text-3xl font-black text-slate-900 uppercase tracking-tight">
          Register <span className="text-yellow-500">Warranty</span>
        </h1>
        <p className="text-slate-500 font-medium italic">Link serial numbers to customers </p>
      </header>

      <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-xl">
        {status.msg && (
          <div className={`mb-8 p-4 rounded-xl flex items-center gap-3 font-bold ${status.type === 'success' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`}>
            {status.type === 'success' ? <CheckCircle /> : <AlertCircle />} {status.msg}
          </div>
        )}

        <form onSubmit={handleRegister} className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700 flex items-center gap-2"><Package size={16} /> Product</label>
            <select required className="w-full p-4 bg-slate-50 border rounded-xl outline-none focus:border-yellow-500"
              value={formData.productId} onChange={(e) => setFormData({...formData, productId: e.target.value})}>
              <option value="">-- Choose Battery --</option>
              {products.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
            </select>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700 flex items-center gap-2"><User size={16} /> Customer</label>
            <select required className="w-full p-4 bg-slate-50 border rounded-xl outline-none focus:border-yellow-500"
              value={formData.customerId} onChange={(e) => setFormData({...formData, customerId: e.target.value})}>
              <option value="">-- Choose User --</option>
              {customers.map(c => <option key={c.id} value={c.id}>{c.username}</option>)}
            </select>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700 flex items-center gap-2"><Hash size={16} /> Serial Number</label>
            <input type="text" required placeholder="SN-XXXX-XXXX" className="w-full p-4 bg-slate-50 border rounded-xl focus:border-yellow-500"
              value={formData.serialNumber} onChange={(e) => setFormData({...formData, serialNumber: e.target.value})} />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700 flex items-center gap-2"><Calendar size={16} /> Start Date</label>
            <input type="date" required className="w-full p-4 bg-slate-50 border rounded-xl focus:border-yellow-500"
              value={formData.warrantyStart} onChange={(e) => setFormData({...formData, warrantyStart: e.target.value})} />
          </div>

          <button disabled={loading} className="md:col-span-2 w-full bg-slate-900 text-white font-black py-5 rounded-2xl hover:bg-slate-800 transition-all active:scale-95 flex items-center justify-center gap-3 shadow-2xl shadow-slate-200">
            {loading ? <Loader2 className="animate-spin" /> : <ShieldCheck />}
            {loading ? 'SYNCING WITH BACKEND...' : 'ACTIVATE PROTECTION PLAN'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default WarrantyRegister;