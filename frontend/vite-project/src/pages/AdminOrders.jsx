import React, { useEffect, useState } from 'react';
import api from '../api/axiosConfig';
import { useNavigate } from 'react-router-dom'; // ✅ Added for redirection
import { ShieldCheck, MapPin, Phone, Package, Calendar, User } from 'lucide-react';

const AdminOrders = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate(); // ✅ Initialize navigation

    // ✅ Fetch all orders for the Admin
    useEffect(() => {
        const fetchOrders = async () => {
            try {
                const token = localStorage.getItem('token');
                const res = await api.get('/orders', {
                    headers: { 'Authorization': `Bearer ${token}` }
                });
                const activeOrders = (res.data || []).filter(order => order.orderStatus !== 'CANCELLED');
        setOrders(activeOrders);
            } catch (err) {
                console.error("Error fetching orders:", err);
            } finally {
                setLoading(false);
            }
        };
        fetchOrders();
    }, []);

    // ✅ UPDATED REDIRECTION LOGIC: Passes pre-filled data to Register Warranty page
    const handleRegisterClick = (order) => {
    // ✅ PASSING THE DATA: These keys must match the receiver
    navigate('/admin/warranty-register', { 
        state: { 
            preSelectedProductName: order.product?.name, // Must be 'preSelectedProductName'
            preSelectedCustomerName: order.customer?.username // Must be 'preSelectedCustomerName'
        } 
    });
};

    if (loading) return <div className="p-10 text-center font-black animate-pulse">LOADING GLOBAL ORDERS...</div>;

    return (
        <div className="p-8 bg-slate-50 min-h-screen">
            <div className="max-w-7xl mx-auto">
                <div className="flex justify-between items-end mb-8">
                    <div>
                        <h1 className="text-4xl font-black text-slate-900 uppercase italic tracking-tighter">Order Hub</h1>
                        <p className="text-slate-500 font-bold uppercase text-xs tracking-widest mt-1">Manage sales & register warranties</p>
                    </div>
                    <div className="bg-white px-6 py-3 rounded-2xl shadow-sm border border-slate-100">
                        <span className="text-slate-400 text-[10px] font-black uppercase block">Total Orders</span>
                        <span className="text-2xl font-black text-slate-900">{orders.length}</span>
                    </div>
                </div>

                <div className="bg-white rounded-[2rem] shadow-xl overflow-hidden border border-slate-100">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-slate-900 text-white uppercase text-[10px] font-black tracking-widest">
                                <th className="p-6 text-center">Order ID</th>
                                <th className="p-6">Customer Details</th>
                                <th className="p-6">Product Info</th>
                                <th className="p-6">Shipping & Contact</th>
                                <th className="p-6">Amount</th>
                                <th className="p-6 text-center">Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {orders.map((order) => (
                                <tr key={order.id} className="hover:bg-slate-50 transition-colors group">
                                    <td className="p-6 text-center">
                                        <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-lg font-black text-sm">
                                            #{order.id}
                                        </span>
                                    </td>
                                    <td className="p-6">
                                        <div className="flex items-center gap-3">
                                            <div className="bg-slate-100 p-2 rounded-full text-slate-500">
                                                <User size={16} />
                                            </div>
                                            <div>
                                                <div className="font-black text-slate-800 uppercase text-sm">{order.customer?.username || 'User'}</div>
                                                <div className="text-xs text-slate-400 font-medium">{order.customer?.email}</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="p-6">
                                        <div className="font-bold text-slate-700">{order.product?.name}</div>
                                        <div className="flex items-center gap-1 text-[10px] text-slate-400 font-bold uppercase mt-1">
                                            <Calendar size={12} /> {order.orderDate}
                                        </div>
                                    </td>
                                    <td className="p-6">
                                        <div className="space-y-1.5">
                                            <div className="flex items-start gap-2 text-xs text-slate-500">
                                                <MapPin size={14} className="text-red-400 shrink-0" />
                                                {/* Displays actual saved data instead of N/A */}
                                                <span className="leading-tight">{order.shippingAddress || "N/A"}</span>
                                            </div>
                                            <div className="flex items-center gap-2 text-xs text-slate-500 font-bold">
                                                <Phone size={14} className="text-blue-400" />
                                                <span>{order.contactNumber || "N/A"}</span>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="p-6 font-black text-slate-900 text-lg italic">
                                        ₹{order.totalAmount}
                                    </td>
                                    <td className="p-6 text-center">
                                        <button 
                                            onClick={() => handleRegisterClick(order)} // ✅ Redirects to Register Warranty page
                                            className="bg-slate-900 text-white px-5 py-3 rounded-xl text-[10px] font-black flex items-center gap-2 hover:bg-yellow-500 hover:text-slate-900 transition-all shadow-lg active:scale-95 group-hover:shadow-yellow-200"
                                        >
                                            <ShieldCheck size={16} /> REGISTER WARRANTY
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                    {orders.length === 0 && (
                        <div className="p-20 text-center flex flex-col items-center gap-4">
                            <Package size={48} className="text-slate-200" />
                            <p className="text-slate-400 font-bold uppercase tracking-widest text-sm">No orders have been placed yet</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default AdminOrders;