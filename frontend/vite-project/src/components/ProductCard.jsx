import React, { useState } from 'react';
import { Zap, Shield, ShoppingCart, Edit, Trash2, X, PackageCheck } from 'lucide-react';
import api from '../api/axiosConfig';

const ProductCard = ({ item, type, onUpdate, onEditClick, onDeleteClick }) => {
    const role = localStorage.getItem('role');
    
    // ✅ MODAL STATE to collect address and mobile
    const [showModal, setShowModal] = useState(false);
    const [orderDetails, setOrderDetails] = useState({
        address: '',
        mobile: ''
    });

    // ✅ FIX: Get stock count correctly
    const currentStock = item.stock !== undefined 
        ? item.stock 
        : (item.stockQuantity !== undefined ? item.stockQuantity : (item.stock_quantity || 0));

    // ✅ CLEANED PURCHASE LOGIC (Wrapped in one async function)
    const handlePlaceOrder = async (e) => {
        e.preventDefault();
        const customerId = localStorage.getItem('userId');
        const token = localStorage.getItem('token'); // ✅ GET THE STORED TOKEN
        

        if (!customerId || !token || customerId === 'undefined') {
            alert("Security Error: User ID not found. Please log out and log in again.");
            return;
        }

        // ✅ Updated Payload: Includes shipping info collected from the modal
        const payload = {
            customer: { id: parseInt(customerId, 10) }, 
            product: { id: item.id },                   
            quantity: 1,                                
            orderDate: new Date().toISOString().split('T')[0],
            orderStatus: "PAID",
            // Include these if your backend Order model supports them
            shippingAddress: orderDetails.address,
            contactNumber: orderDetails.mobile
        };

        try {
            // ✅ ADD THE AUTHORIZATION HEADER TO THE POST REQUEST
            const response = await api.post('/orders/create', payload, {
                headers: { 
                    'Authorization': `Bearer ${token}` 
                }
            });

            alert(`Success! Order #${response.data.id} placed.`);
            setShowModal(false); 
            if (onUpdate) onUpdate(); // Refresh stock count in UI (e.g. 20 -> 19)

        } catch (err) {
            console.error("Order Error:", err.response);
            const errorMessage = err.response?.status === 403 
                ? "Security Error: Session expired or invalid. Please re-login."
                : (err.response?.data?.message || "Order failed - please check stock or connection.");
            alert(errorMessage);
        }
    };

    return (
        <div className={`bg-white rounded-2xl shadow-md border p-5 transition hover:shadow-xl relative flex flex-col h-full ${currentStock <= 5 ? 'border-red-200' : 'border-gray-100'}`}>
            {/* Stock Badge */}
            <div className={`absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-bold ${currentStock > 0 ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                {currentStock > 0 ? `${currentStock} in Stock` : 'Out of Stock'}
            </div>

            <h3 className="text-xl font-bold text-gray-800 mt-4 mb-1">{item.name || "Unnamed Product"}</h3>
            <p className="text-gray-500 text-sm mb-4">
                {type === 'battery' ? (item.brand || "Generic") : (item.category || "General Accessory")}
            </p>

            {/* Technical Specs */}
            <div className="space-y-2 mb-6 flex-grow">
                {type === 'battery' && (
                    <>
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                            <Zap size={16} className="text-yellow-500" />
                            <span>Capacity: <strong>{item.capacityAh || 'N/A'} Ah</strong></span>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                            <Shield size={16} className="text-blue-500" />
                            <span>Warranty: <strong>{item.warrantyMonths || '0'} Months</strong></span>
                        </div>
                    </>
                )}
            </div>

            {/* Pricing and Actions */}
            <div className="flex items-center justify-between mt-6 pt-4 border-t border-gray-50">
                <span className="text-2xl font-black text-gray-900">₹{item.price}</span>
                
                {role === 'ADMIN' ? (
                    <div className="flex gap-2">
                        <button onClick={onEditClick} className="p-2 bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200" title="Edit Item">
                            <Edit size={18}/>
                        </button>
                        <button onClick={onDeleteClick} className="p-2 bg-red-50 text-red-500 rounded-lg hover:bg-red-100" title="Delete Item">
                            <Trash2 size={18}/>
                        </button>
                    </div>
                ) : (
                    <button 
                        onClick={() => setShowModal(true)}
                        disabled={currentStock <= 0}
                        className="flex items-center gap-2 bg-yellow-500 text-white px-4 py-2 rounded-lg font-bold hover:bg-yellow-600 disabled:bg-gray-300 transition"
                    >
                        <ShoppingCart size={18} /> Buy
                    </button>
                )}
            </div>

            {/* ✅ CHECKOUT MODAL: Triggered by "Buy" */}
            {showModal && (
                <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[200] flex items-center justify-center p-4">
                    <div className="bg-white w-full max-w-md rounded-3xl p-8 shadow-2xl relative">
                        <button onClick={() => setShowModal(false)} className="absolute top-4 right-4 text-slate-400 hover:text-red-500 transition-colors">
                            <X size={24} />
                        </button>

                        <h2 className="text-2xl font-black text-slate-900 mb-2 uppercase tracking-tighter">Shipping Info</h2>
                        <p className="text-slate-500 text-sm mb-6 font-bold uppercase tracking-widest">
                            Item: <span className="text-yellow-500">{item.name}</span>
                        </p>

                        <form onSubmit={handlePlaceOrder} className="space-y-4">
                            <div className="space-y-1">
                                <label className="text-[10px] font-black text-slate-400 uppercase ml-1">Delivery Address</label>
                                <textarea 
                                    required 
                                    className="w-full p-4 bg-slate-50 border border-slate-100 rounded-xl outline-none focus:border-yellow-500 transition-all"
                                    placeholder="Enter full address..."
                                    value={orderDetails.address}
                                    onChange={(e) => setOrderDetails({...orderDetails, address: e.target.value})}
                                />
                            </div>

                            <div className="space-y-1">
                                <label className="text-[10px] font-black text-slate-400 uppercase ml-1">Mobile Number</label>
                                <input 
                                    type="tel" 
                                    required 
                                    pattern="[0-9]{10}"
                                    title="Please enter a 10-digit mobile number"
                                    className="w-full p-4 bg-slate-50 border border-slate-100 rounded-xl outline-none focus:border-yellow-500 transition-all"
                                    placeholder="10-digit mobile number"
                                    value={orderDetails.mobile}
                                    onChange={(e) => setOrderDetails({...orderDetails, mobile: e.target.value})}
                                />
                            </div>

                            <button className="w-full bg-slate-900 text-white font-black py-4 rounded-xl hover:bg-yellow-500 transition-all flex items-center justify-center gap-2 shadow-xl active:scale-95">
                                <PackageCheck size={20} /> PLACE ORDER (₹{item.price})
                            </button>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ProductCard;