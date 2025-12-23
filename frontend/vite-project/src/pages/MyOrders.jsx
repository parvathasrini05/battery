import React, { useEffect, useState } from 'react';

import api from '../api/axiosConfig';

import { Package, MapPin, Loader2, Trash2, AlertCircle } from 'lucide-react';



const MyOrders = () => {

    const [orders, setOrders] = useState([]);

    const [loading, setLoading] = useState(true);

    const userId = localStorage.getItem('id');



    useEffect(() => {

        if (userId) fetchUserOrders();

    }, [userId]);



    /**

     * Fetches orders and filters out 'CANCELLED' items so they

     * are hidden from the user's view.

     */

    const fetchUserOrders = async () => {

        try {

            const token = localStorage.getItem('token');

            const res = await api.get(`/orders/customer/${userId}`, {

                headers: { 'Authorization': `Bearer ${token}` }

            });

           

            // ✅ Only show orders that are NOT cancelled

            const activeOrders = (res.data || []).filter(order => order.orderStatus !== 'CANCELLED');

            setOrders(activeOrders);

        } catch (err) {

            console.error("Order fetch failed", err);

        } finally {

            setLoading(false);

        }

    };



    /**

     * Sends a request to the backend to change the status to 'CANCELLED'.

     * This avoids foreign key constraint errors with Invoices or Warranties.

     */

    const handleDeleteOrder = async (orderId) => {

        const confirmDelete = window.confirm("Are you sure you want to remove this order from your history?");

       

        if (confirmDelete) {

            try {

                const token = localStorage.getItem('token');

               

                // This calls the deleteOrder method in your service which

                // now sets status to 'CANCELLED' instead of deleting.

                await api.delete(`/orders/${orderId}`, {

                    headers: { 'Authorization': `Bearer ${token}` }

                });



                // Update local state to hide the order immediately

                setOrders(orders.filter(order => order.id !== orderId));

            } catch (err) {

                console.error("Action failed", err);

                alert("Failed to remove order. Please try again later.");

            }

        }

    };



    if (loading) return (

        <div className="flex justify-center p-24">

            <Loader2 className="animate-spin text-yellow-500" size={48}/>

        </div>

    );



    return (

        <div className="max-w-5xl mx-auto p-6 pt-32 space-y-8">

            <h1 className="text-3xl font-black text-slate-900 uppercase">

                My <span className="text-yellow-500">Order History</span>

            </h1>

           

            {orders.length === 0 ? (

                <div className="bg-white border-2 border-dashed border-slate-200 rounded-[2.5rem] p-20 text-center text-slate-400 font-bold">

                    No active orders found.

                </div>

            ) : (

                <div className="grid gap-6">

                    {orders.map((order) => (

                        <div key={order.id} className="bg-white rounded-3xl border border-slate-100 shadow-lg p-6 flex flex-col md:flex-row justify-between items-center gap-4 relative group">

                           

                            {/* Product Info */}

                            <div className="flex gap-4 items-center">

                                <div className="bg-slate-900 text-white p-3 rounded-xl">

                                    <Package size={20} />

                                </div>

                                <div>

                                    <h3 className="font-black text-slate-900 uppercase">{order.product?.name}</h3>

                                    <p className="text-[10px] font-bold text-slate-400">

                                        ORDER ID: #{order.id} | {order.orderDate}

                                    </p>

                                </div>

                            </div>

                           

                            {/* Shipping Details */}

                            <div className="text-center md:text-left">

                                <div className="flex items-center justify-center md:justify-start gap-1 text-slate-500 text-xs">

                                    <MapPin size={12} /> <span>{order.shippingAddress || 'No Address Provided'}</span>

                                </div>

                                <div className="text-xs font-bold text-slate-400 mt-1">

                                    Contact: {order.contactNumber || 'N/A'}

                                </div>

                            </div>



                            {/* Status and Actions */}

                            <div className="flex items-center gap-6">

                                <div className="flex flex-col items-center md:items-end gap-1">

                                    <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase ${

                                        order.orderStatus === 'PAID' ? 'bg-green-50 text-green-600' : 'bg-yellow-50 text-yellow-600'

                                    }`}>

                                        {order.orderStatus}

                                    </span>

                                    <p className="text-xl font-black text-slate-900">

                                        ₹{order.product?.price?.toLocaleString('en-IN')}

                                    </p>

                                </div>



                                {/* Delete/Cancel Button */}

                                <button

                                    onClick={() => handleDeleteOrder(order.id)}

                                    className="p-3 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-2xl transition-all duration-300"

                                    title="Remove from History"

                                >

                                    <Trash2 size={20} />

                                </button>

                            </div>

                        </div>

                    ))}

                </div>

            )}

        </div>

    );

};



export default MyOrders;