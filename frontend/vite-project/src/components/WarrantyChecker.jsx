import React, { useEffect, useState } from 'react';
import api from '../api/axiosConfig';
import { ShieldCheck, Calendar, Hash, Tag, Loader2 } from 'lucide-react';

const WarrantyChecker = () => {
  const [warranties, setWarranties] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Retrieve the ID stored during login
  const userId = localStorage.getItem('id'); 

  useEffect(() => {
    const fetchWarranties = async () => {
      try {
        setLoading(true);
        // Calls the specific endpoint for user's warranties
        const response = await api.get(`/warranties/my-warranties/${userId}`);
        
        // This log helps you verify that data is coming from the 'warranties' table
        console.log("Data from Backend:", response.data);
        
        setWarranties(response.data);
      } catch (err) {
        console.error("Failed to load warranty details:", err);
      } finally {
        setLoading(false);
      }
    };

    if (userId) {
      fetchWarranties();
    } else {
      setLoading(false);
    }
  }, [userId]);

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center text-white">
        <Loader2 className="animate-spin text-yellow-500 mb-4" size={48} />
        <p className="text-xl font-medium">Fetching your protection plans...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 pt-28 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-4 mb-8">
          <div className="bg-yellow-500/10 p-3 rounded-xl border border-yellow-500/20">
            <ShieldCheck className="text-yellow-500" size={32} />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-white">Check Warranty for your Product</h1>
            <p className="text-slate-400 text-sm">Active warranty and coverage details</p>
          </div>
        </div>

        {warranties.length === 0 ? (
          <div className="bg-slate-900/50 border border-slate-800 p-12 rounded-3xl text-center backdrop-blur-sm">
            <div className="bg-slate-800 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <ShieldCheck className="text-slate-600" size={32} />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">No Warranties Found</h3>
            <p className="text-slate-400 max-w-sm mx-auto">
              We couldn't find any registered protection plans for your account (User ID: {userId}). 
              Please contact support if you recently purchased a product.
            </p>
          </div>
        ) : (
          <div className="grid gap-6">
            {warranties.map((w) => (
              <div 
                key={w.id} 
                className="group bg-slate-900 border border-slate-800 p-8 rounded-3xl shadow-2xl hover:border-yellow-500/30 transition-all duration-300 relative overflow-hidden"
              >
                {/* Decorative background glow */}
                <div className="absolute -right-20 -top-20 w-40 h-40 bg-yellow-500/5 rounded-full blur-3xl group-hover:bg-yellow-500/10 transition-colors" />

                <div className="flex flex-col md:flex-row justify-between items-start gap-4 mb-8">
                  <div>
                    <span className="inline-flex items-center gap-2 bg-yellow-500/10 text-yellow-500 text-xs font-black uppercase tracking-widest px-3 py-1 rounded-full border border-yellow-500/20 mb-3">
                      <span className="w-1.5 h-1.5 bg-yellow-500 rounded-full animate-pulse" />
                      Active Protection
                    </span>
                    {/* Maps to product_name column */}
                    <h2 className="text-3xl font-black text-white">{w.productName}</h2>
                  </div>
                  <div className="bg-emerald-500/10 text-emerald-500 px-5 py-2 rounded-xl text-sm font-bold border border-emerald-500/20 backdrop-blur-sm">
                    Verified Product
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-y-6 gap-x-12">
                  <div className="flex items-center gap-4 group/item">
                    <div className="p-2 bg-slate-800 rounded-lg group-hover/item:bg-slate-700 transition-colors">
                      <Hash className="text-slate-400" size={20} />
                    </div>
                    <div>
                      <p className="text-slate-500 text-xs font-bold uppercase tracking-tight">Serial Number</p>
                      {/* Maps to serial_number column */}
                    <p className="text-white font-mono font-medium">{w.serialNumber}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 group/item">
                    <div className="p-2 bg-slate-800 rounded-lg group-hover/item:bg-slate-700 transition-colors">
                      <Calendar className="text-slate-400" size={20} />
                    </div>
                    <div>
                      <p className="text-slate-500 text-xs font-bold uppercase tracking-tight">Activation Date</p>
                      {/* Maps to warranty_start column */}
                     <p className="text-white font-medium">{w.warrantyStart}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 group/item">
                    <div className="p-2 bg-slate-800 rounded-lg group-hover/item:bg-slate-700 transition-colors">
                      <Tag className="text-slate-400" size={20} />
                    </div>
                    <div>
                      <p className="text-slate-500 text-xs font-bold uppercase tracking-tight">Coverage Type</p>
                      <p className="text-white font-medium">Standard Manufacturer Warranty</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 group/item">
                    <div className="p-2 bg-red-500/10 rounded-lg group-hover/item:bg-red-500/20 transition-colors">
                      <ShieldCheck className="text-red-500" size={20} />
                    </div>
                    <div>
                      <p className="text-red-500/80 text-xs font-bold uppercase tracking-tight">Expiration Date</p>
                      {/* Maps to warranty_end column */}
                     <p className="text-red-500 font-bold">{w.warrantyEnd}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default WarrantyChecker;