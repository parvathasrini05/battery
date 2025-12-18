import React, { useState } from 'react';
import axios from 'axios';
import { X, Save, Battery, Shield, Zap } from 'lucide-react';

const AddProductModal = ({ isOpen, onClose, onProductAdded }) => {
  const [formData, setFormData] = useState({
    name: '',
    brand: '',
    type: '',
    capacityAh: '',
    warrantyMonths: '',
    price: '',
    stock: ''
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('token');
      
      // Axios request to your ProductController @PostMapping
      await axios.post('http://localhost:3008/api/products', {
        ...formData,
        capacityAh: parseInt(formData.capacityAh),
        warrantyMonths: parseInt(formData.warrantyMonths),
        stock: parseInt(formData.stock),
        price: parseFloat(formData.price) // Maps to BigDecimal in Java
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      
      onProductAdded(); // Refreshes the admin dashboard list
      onClose();
      alert("Success: Product saved to MySQL!");
    } catch (error) {
      console.error("Submission Error:", error);
      alert(error.response?.data?.message || "Error connecting to backend");
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4">
      <div className="bg-white w-full max-w-2xl rounded-[2.5rem] shadow-2xl overflow-hidden animate-in zoom-in duration-300">
        <div className="bg-slate-900 p-6 flex justify-between items-center text-white border-b border-slate-800">
          <div className="flex items-center gap-2">
            <Zap className="text-yellow-500" />
            <h2 className="text-xl font-bold">Register New Inventory</h2>
          </div>
          <button onClick={onClose} className="hover:rotate-90 transition-transform"><X /></button>
        </div>
        
        <form onSubmit={handleSubmit} className="p-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Basic Info */}
          <div className="space-y-4 md:col-span-2">
            <label className="text-sm font-bold text-slate-500 uppercase">Product Details</label>
            <input 
              type="text" placeholder="Product Name (e.g. Amaron Quanta)" 
              className="w-full p-4 bg-slate-50 border-2 border-slate-100 rounded-2xl focus:border-yellow-500 outline-none"
              onChange={(e) => setFormData({...formData, name: e.target.value})} required 
            />
          </div>

          <select 
            className="w-full p-4 bg-slate-50 border-2 border-slate-100 rounded-2xl font-bold"
            onChange={(e) => setFormData({...formData, brand: e.target.value})} required
          >
            <option value="">Select Brand</option>
            <option value="AMARON">AMARON</option>
            <option value="EXIDE">EXIDE</option>
            <option value="LUMINOUS">LUMINOUS</option>
          </select>

          <select 
            className="w-full p-4 bg-slate-50 border-2 border-slate-100 rounded-2xl font-bold"
            onChange={(e) => setFormData({...formData, type: e.target.value})} required
          >
            <option value="">Category</option>
            <option value="Four-wheeler">Four-wheeler</option>
            <option value="Two-wheeler">Two-wheeler</option>
            <option value="Inverter">Inverter</option>
          </select>

          {/* Technical Specs */}
          <div className="relative">
            <Battery className="absolute right-4 top-4 text-slate-300" size={20}/>
            <input 
              type="number" placeholder="Capacity (Ah)" 
              className="w-full p-4 bg-slate-50 border-2 border-slate-100 rounded-2xl"
              onChange={(e) => setFormData({...formData, capacityAh: e.target.value})} required 
            />
          </div>

          <div className="relative">
            <Shield className="absolute right-4 top-4 text-slate-300" size={20}/>
            <input 
              type="number" placeholder="Warranty (Months)" 
              className="w-full p-4 bg-slate-50 border-2 border-slate-100 rounded-2xl"
              onChange={(e) => setFormData({...formData, warrantyMonths: e.target.value})} required 
            />
          </div>

          {/* Pricing and Stock */}
          <input 
            type="number" placeholder="Price (₹)" 
            className="w-full p-4 bg-slate-100 border-2 border-slate-200 rounded-2xl font-black text-lg"
            onChange={(e) => setFormData({...formData, price: e.target.value})} required 
          />
          <input 
            type="number" placeholder="Current Stock" 
            className="w-full p-4 bg-slate-100 border-2 border-slate-200 rounded-2xl font-black text-lg"
            onChange={(e) => setFormData({...formData, stock: e.target.value})} required 
          />

          <button type="submit" className="md:col-span-2 w-full py-5 bg-yellow-500 text-slate-900 font-black text-xl rounded-2xl hover:bg-yellow-400 hover:shadow-xl hover:shadow-yellow-500/20 transition-all flex items-center justify-center gap-3">
            <Save size={24} /> Add Product to Catalog
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddProductModal;