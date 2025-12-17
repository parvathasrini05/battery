import React from 'react';
import { Zap, Shield, ShoppingCart, Edit, Trash2 } from 'lucide-react';
import api from '../api/axiosConfig';

const ProductCard = ({ item, type, onUpdate }) => {
    const role = localStorage.getItem('role');
    
    // FIX: Check all possible naming conventions for stock
    const currentStock = item.stock !== undefined 
        ? item.stock 
        : (item.stockQuantity !== undefined ? item.stockQuantity : (item.stock_quantity || 0));

    const handlePurchase = async () => {
        try {
            await api.post('/orders/create', {
                product: { id: item.id },
                quantity: 1,
                orderDate: new Date().toISOString().split('T')[0]
            });
            alert('Purchase successful!');
            onUpdate(); 
        } catch (err) {
            alert(err.response?.data?.message || "Purchase failed");
        }
    };

    return (
        <div className={`bg-white rounded-2xl shadow-md border p-5 transition hover:shadow-xl relative flex flex-col h-full ${currentStock <= 5 ? 'border-red-200' : 'border-gray-100'}`}>
            {/* Stock Badge */}
            <div className={`absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-bold ${currentStock > 0 ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                {currentStock > 0 ? `${currentStock} in Stock` : 'Out of Stock'}
            </div>

            {/* Title & Branding */}
            <h3 className="text-xl font-bold text-gray-800 mt-4 mb-1">
                {item.name || "Unnamed Product"}
            </h3>
            <p className="text-gray-500 text-sm mb-4">
                {type === 'battery' ? (item.brand || "Generic") : (item.category || "General Accessory")}
            </p>

            {/* Technical Specs - Only for Batteries */}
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
                {type === 'accessory' && (
                    <div className="text-sm text-gray-400 italic">
                        Genuine SunPower Maintenance Item
                    </div>
                )}
            </div>

            {/* Pricing and Actions */}
            <div className="flex items-center justify-between mt-6 pt-4 border-t border-gray-50">
                <span className="text-2xl font-black text-gray-900">₹{item.price}</span>
                
                {role === 'ADMIN' ? (
                    <div className="flex gap-2">
                        <button className="p-2 bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200" title="Edit Item"><Edit size={18}/></button>
                        <button className="p-2 bg-red-50 text-red-500 rounded-lg hover:bg-red-100" title="Delete Item"><Trash2 size={18}/></button>
                    </div>
                ) : (
                    <button 
                        onClick={handlePurchase}
                        disabled={currentStock <= 0}
                        className="flex items-center gap-2 bg-yellow-500 text-white px-4 py-2 rounded-lg font-bold hover:bg-yellow-600 disabled:bg-gray-300 disabled:cursor-not-allowed transition"
                    >
                        <ShoppingCart size={18} /> Buy
                    </button>
                )}
            </div>
        </div>
    );
};

export default ProductCard;