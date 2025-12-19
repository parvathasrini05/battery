import React, { useState, useEffect } from 'react';
import api from '../api/axiosConfig';
import { 
  ClipboardCheck, CheckCircle, XCircle, MessageSquare, 
  Loader2, User, Hash, Package, AlertCircle 
} from 'lucide-react';

const ClaimProcessing = () => {
  const [claims, setClaims] = useState([]);
  const [loading, setLoading] = useState(true);
  const [processingId, setProcessingId] = useState(null);
  const [adminRemarks, setAdminRemarks] = useState({});

  useEffect(() => {
    fetchPendingClaims();
  }, []);

  const fetchPendingClaims = async () => {
    try {
      // FULL-STACK: Calls @GetMapping("/status/{status}")
      const res = await api.get('/api/claims/status/PENDING');
      setClaims(res.data);
    } catch (err) {
      console.error("Error fetching pending claims:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateStatus = async (claimId, newStatus) => {
    setProcessingId(claimId);
    const remarks = adminRemarks[claimId] || "Processed by Administrator";

    try {
      /**
       * FULL-STACK: Calls @PutMapping("/update/{id}")
       * Note: Backend uses @RequestParam, so we send data in 'params'
       */
      await api.put(`/api/claims/update/${claimId}`, null, {
        params: {
          status: newStatus,
          remarks: remarks
        }
      });
      
      // Refresh list to remove the processed claim
      fetchPendingClaims();
      alert(`Claim marked as ${newStatus}`);
    } catch (err) {
      alert("Backend error: Check if Claim ID exists and Backend is running.");
    } finally {
      setProcessingId(null);
    }
  };

  if (loading) return <div className="flex justify-center p-20"><Loader2 className="animate-spin text-yellow-500" size={48}/></div>;

  return (
    <div className="max-w-6xl mx-auto p-6 space-y-8 animate-in fade-in duration-500">
      <header>
        <h1 className="text-3xl font-black text-slate-900 uppercase tracking-tight">
          Claim <span className="text-yellow-500">Processing</span>
        </h1>
        <p className="text-slate-500 font-medium"></p>
      </header>

      {claims.length === 0 ? (
        <div className="bg-white border-2 border-dashed border-slate-200 rounded-3xl p-20 text-center">
          <ClipboardCheck className="mx-auto text-slate-200 mb-4" size={64} />
          <p className="text-slate-400 font-bold italic">No pending claims in the database.</p>
        </div>
      ) : (
        <div className="grid gap-6">
          {claims.map((claim) => (
            <div key={claim.id} className="bg-white border border-slate-100 rounded-3xl p-6 shadow-sm hover:shadow-md transition-all">
              <div className="flex flex-col md:flex-row justify-between gap-8">
                <div className="flex-1 space-y-4">
                  <div className="flex items-center gap-3">
                    <span className="bg-yellow-100 text-yellow-700 text-[10px] font-black px-2 py-0.5 rounded uppercase">
                      {claim.status}
                    </span>
                    <span className="text-slate-400 text-xs font-bold uppercase tracking-widest">
                      Requested: {claim.claimDate}
                    </span>
                  </div>
                  
                  <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                    <Package className="text-yellow-500" size={20}/> {claim.product?.name || "Unknown Product"}
                  </h3>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-slate-50 p-3 rounded-xl">
                      <p className="text-[10px] font-bold text-slate-400 uppercase">Customer Account</p>
                      <p className="text-sm font-bold text-slate-700 flex items-center gap-1">
                        <User size={14}/> {claim.customer?.username || "N/A"}
                      </p>
                    </div>
                    <div className="bg-slate-50 p-3 rounded-xl">
                      <p className="text-[10px] font-bold text-slate-400 uppercase">Warranty Ref</p>
                      <p className="text-sm font-bold text-slate-700 flex items-center gap-1 font-mono text-xs">
                        <Hash size={14}/> ID: {claim.warranty?.id || "N/A"}
                      </p>
                    </div>
                  </div>

                  <div className="bg-red-50 p-4 rounded-xl border-l-4 border-red-500">
                    <p className="text-xs font-black text-red-600 uppercase mb-1">Fault Description:</p>
                    <p className="text-sm text-slate-600 italic">"{claim.issueDescription}"</p>
                  </div>
                </div>

                {/* ADMIN ACTIONS SECTION */}
                <div className="md:w-80 space-y-4">
                  <div className="relative">
                    <MessageSquare className="absolute left-3 top-3 text-slate-300" size={18} />
                    <textarea 
                      placeholder="Add processing remarks..."
                      className="w-full pl-10 p-4 bg-slate-50 border border-slate-100 rounded-2xl text-sm outline-none focus:border-yellow-500 h-28 resize-none transition-all"
                      value={adminRemarks[claim.id] || ""}
                      onChange={(e) => setAdminRemarks({...adminRemarks, [claim.id]: e.target.value})}
                    />
                  </div>
                  
                  <div className="flex gap-2">
                    <button 
                      onClick={() => handleUpdateStatus(claim.id, 'APPROVED')}
                      disabled={processingId === claim.id}
                      className="flex-1 bg-slate-900 text-white font-black py-4 rounded-xl flex items-center justify-center gap-2 hover:bg-green-600 transition-all active:scale-95 shadow-lg"
                    >
                      {processingId === claim.id ? <Loader2 className="animate-spin" /> : <CheckCircle size={18}/>}
                      APPROVE
                    </button>
                    <button 
                      onClick={() => handleUpdateStatus(claim.id, 'REJECTED')}
                      disabled={processingId === claim.id}
                      className="flex-1 bg-white text-red-500 border border-red-200 font-black py-4 rounded-xl flex items-center justify-center gap-2 hover:bg-red-50 transition-all active:scale-95"
                    >
                      REJECT
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ClaimProcessing;