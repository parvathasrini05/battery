import React, { useEffect, useState } from 'react';
import api from '../api/axiosConfig';
import { Check, X, User, MessageSquare, Calendar } from 'lucide-react';

const AdminServiceManager = () => {
    const [requests, setRequests] = useState([]);
    const token = localStorage.getItem('token');

    useEffect(() => {
        fetchRequests();
    }, []);

    const fetchRequests = async () => {
        try {
            const res = await api.get('/services', { headers: { 'Authorization': `Bearer ${token}` } });
            setRequests(res.data);
        } catch (err) { console.error(err); }
    };

    const handleUpdateStatus = async (id, status) => {
        try {
            await api.put(`/services/${id}/status?status=${status}`, {}, {
                headers: { 'Authorization': `Bearer ${token}` }
            });
            fetchRequests(); 
        } catch (err) { alert("Action failed"); }
    };

    return (
        <div className="min-h-screen bg-slate-50 pt-32 px-8">
            <h1 className="text-3xl font-black text-slate-900 uppercase mb-8">Service <span className="text-yellow-500">Approvals</span></h1>
            
            <div className="overflow-hidden bg-white rounded-3xl shadow-xl border border-slate-100">
                <table className="w-full text-left">
                    <thead className="bg-slate-900 text-white uppercase text-xs font-bold">
                        <tr>
                            <th className="px-6 py-4">Customer Details</th>
                            <th className="px-6 py-4">Service Type</th>
                            <th className="px-6 py-4">Description</th>
                            <th className="px-6 py-4">Current Status</th>
                            <th className="px-6 py-4 text-center">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                        {requests.map((req) => (
                            <tr key={req.id} className="hover:bg-slate-50 transition-colors">
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-3">
                                        <div className="bg-yellow-100 text-yellow-700 p-2 rounded-lg"><User size={16}/></div>
                                        <div>
                                            <p className="font-bold text-slate-900">{req.customer?.name}</p>
                                            <p className="text-[10px] text-slate-400">ID: #{req.customer?.id} | {req.customer?.email}</p>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-6 py-4 font-bold text-slate-700">{req.requestType}</td>
                                <td className="px-6 py-4 text-slate-500 text-sm italic italic max-w-xs truncate">"{req.issueDescription}"</td>
                                <td className="px-6 py-4">
                                    <span className={`text-[10px] font-black px-3 py-1 rounded-full ${
                                        req.status === 'APPROVED' ? 'bg-green-100 text-green-600' : 
                                        req.status === 'REJECTED' ? 'bg-red-100 text-red-600' : 'bg-yellow-100 text-yellow-600'
                                    }`}>
                                        {req.status}
                                    </span>
                                </td>
                                <td className="px-6 py-4 text-center">
                                    {req.status === 'PENDING' && (
                                        <div className="flex justify-center gap-2">
                                            <button onClick={() => handleUpdateStatus(req.id, 'APPROVED')} className="bg-green-500 text-white p-2 rounded-lg hover:bg-green-600"><Check size={16}/></button>
                                            <button onClick={() => handleUpdateStatus(req.id, 'REJECTED')} className="bg-red-500 text-white p-2 rounded-lg hover:bg-red-600"><X size={16}/></button>
                                        </div>
                                    )}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default AdminServiceManager;