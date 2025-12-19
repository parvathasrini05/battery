import React, { useState, useEffect } from 'react';
import api from '../api/axiosConfig';
import { Plus, Edit2, Trash2, AlertTriangle, X, Save, Search } from 'lucide-react';

const AdminInventory = () => {
  // 1. State Management
  const [products, setProducts] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [formData, setFormData] = useState({ name: '', brand: '', price: '', stock: '' });

  // 2. Fetch Logic (READ) - Connects to @GetMapping
  const fetchProducts = async () => {
    try {
      const res = await api.get('/api/products');
      setProducts(res.data);
    } catch (err) {
      console.error("Error fetching inventory:", err);
    }
  };

  useEffect(() => { fetchProducts(); }, []);

  // 3. Save/Update Logic (CREATE/UPDATE) - Connects to @PostMapping & @PutMapping
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingProduct) {
        await api.put(`/api/products/${editingProduct.id}`, formData);
      } else {
        await api.post('/api/products', formData);
      }
      closeModal();
      fetchProducts();
    } catch (err) {
      alert("Action failed. Ensure you are logged in as adminsunpower@gmail.com.");
    }
  };

  // 4. Delete Logic (DELETE) - Connects to @DeleteMapping
  const handleDelete = async (id) => {
    if (window.confirm("Delete this product permanently?")) {
      try {
        await api.delete(`/api/products/${id}`);
        fetchProducts();
      } catch (err) {
        alert("Delete failed.");
      }
    }
  };

  // 5. UI Helpers
  const closeModal = () => {
    setIsModalOpen(false);
    setEditingProduct(null);
    setFormData({ name: '', brand: '', price: '', stock: '' });
  };

  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    p.brand.toLowerCase().includes(searchTerm.toLowerCase())
  );
  
  return (
    
    <div className="max-w-7xl mx-auto p-6 lg:p-12">
      {/* Header & Search */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
        <h1 className="text-4xl font-black text-slate-900 tracking-tight uppercase">
          Inventory <span className="text-yellow-500">Control</span>
        </h1>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="bg-slate-900 text-white px-8 py-4 rounded-2xl font-bold flex items-center gap-2 hover:bg-slate-800 transition-all shadow-xl"
        >
          <Plus size={20} /> Add New Battery
        </button>
      </div>

      <div className="relative mb-8 max-w-md">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
        <input 
          type="text" 
          placeholder="Search inventory..."
          className="w-full pl-12 pr-4 py-3 bg-white border border-slate-200 rounded-xl outline-none focus:border-yellow-500 transition-all"
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {/* The Table */}
      <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-slate-50 border-b border-slate-100">
            <tr>
              <th className="p-6 font-bold text-slate-500 text-xs uppercase">Product</th>
              <th className="p-6 font-bold text-slate-500 text-xs uppercase">Price</th>
              <th className="p-6 font-bold text-slate-500 text-xs uppercase">Stock</th>
              <th className="p-6 font-bold text-slate-500 text-xs uppercase text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredProducts.map(p => (
              <tr key={p.id} className="border-b border-slate-50 hover:bg-slate-50/50">
                <td className="p-6">
                  <div className="font-bold text-slate-900">{p.name}</div>
                  <div className="text-slate-400 text-sm">{p.brand}</div>
                </td>
                <td className="p-6 font-black text-slate-900">₹{p.price}</td>
                <td className="p-6">
                  {/* Visual warning if below threshold */}
                  {p.stock <= 5 ? (
                    <span className="flex items-center gap-2 text-red-600 bg-red-50 px-3 py-1 rounded-lg font-bold text-sm animate-pulse">
                      <AlertTriangle size={14} /> Low: {p.stock}
                    </span>
                  ) : (
                    <span className="text-slate-600 font-bold bg-slate-100 px-3 py-1 rounded-lg text-sm">
                      {p.stock} units
                    </span>
                  )}
                </td>
                <td className="p-6 text-right space-x-2">
                  <button 
                    onClick={() => { setEditingProduct(p); setFormData(p); setIsModalOpen(true); }}
                    className="p-2 bg-slate-100 text-slate-600 rounded-lg hover:bg-yellow-500 hover:text-white transition-all"
                  >
                    <Edit2 size={18} />
                  </button>
                  <button 
                    onClick={() => handleDelete(p.id)}
                    className="p-2 bg-red-50 text-red-500 rounded-lg hover:bg-red-500 hover:text-white transition-all"
                  >
                    <Trash2 size={18} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Add/Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white w-full max-w-md rounded-3xl p-8 shadow-2xl">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-2xl font-black text-slate-900 uppercase">
                {editingProduct ? 'Edit' : 'Add'} Product
              </h3>
              <button onClick={closeModal} className="text-slate-400 hover:text-slate-900"><X size={24} /></button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-4">
              <input type="text" placeholder="Name" className="w-full p-4 bg-slate-50 border-2 border-slate-100 rounded-xl" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} required />
              <input type="text" placeholder="Brand" className="w-full p-4 bg-slate-50 border-2 border-slate-100 rounded-xl" value={formData.brand} onChange={e => setFormData({...formData, brand: e.target.value})} required />
              <div className="grid grid-cols-2 gap-4">
                <input type="number" placeholder="Price" className="w-full p-4 bg-slate-50 border-2 border-slate-100 rounded-xl" value={formData.price} onChange={e => setFormData({...formData, price: e.target.value})} required />
                <input type="number" placeholder="Stock" className="w-full p-4 bg-slate-50 border-2 border-slate-100 rounded-xl" value={formData.stock} onChange={e => setFormData({...formData, stock: e.target.value})} required />
              </div>
              <button className="w-full bg-slate-900 text-white font-black py-4 rounded-xl flex items-center justify-center gap-2 hover:bg-slate-800 transition-all shadow-lg">
                <Save size={20} /> Save Product
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminInventory;