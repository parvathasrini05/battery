import React, { useState, useEffect } from 'react';
import api from '../api/axiosConfig';
import { 
  PackagePlus, Trash2, Edit, AlertTriangle, 
  CheckCircle, Loader2, IndianRupee, Layers, X
} from 'lucide-react';

const InventoryControl = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });
  
  // ✅ EDIT STATE: Track edit mode and selected ID
  const [isEditing, setIsEditing] = useState(false);
  const [currentProductId, setCurrentProductId] = useState(null);

  const [formData, setFormData] = useState({
    name: '', brand: '', type: 'Inverter', 
    capacityAh: '', warrantyMonths: '', price: '', stock: ''
  });

  useEffect(() => {
    fetchInventory();
  }, []);

  const fetchInventory = async () => {
    try {
      const res = await api.get('/products');
      setProducts(res.data);
    } catch (err) {
      console.error("Fetch failed", err);
    } finally {
      setLoading(false);
    }
  };

  // ✅ HANDLERS: Edit and Cancel Logic
  const handleEditClick = (product) => {
    setIsEditing(true);
    setCurrentProductId(product.id);
    setFormData({
      name: product.name,
      brand: product.brand,
      type: product.type,
      capacityAh: product.capacityAh,
      warrantyMonths: product.warrantyMonths,
      price: product.price,
      stock: product.stock
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCancelEdit = () => {
    setIsEditing(false);
    setCurrentProductId(null);
    setFormData({ name: '', brand: '', type: 'Inverter', capacityAh: '', warrantyMonths: '', price: '', stock: '' });
    setMessage({ type: '', text: '' });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setActionLoading(true);
    const token = localStorage.getItem('token'); //

    try {
      // DATA TRANSFORMATION: Match MySQL numeric types
      const payload = {
        ...formData,
        capacityAh: parseInt(formData.capacityAh, 10),
        warrantyMonths: parseInt(formData.warrantyMonths, 10),
        stock: parseInt(formData.stock, 10),
        price: parseFloat(formData.price)
      };

      if (isEditing) {
        // 🔄 UPDATE: Calls @PutMapping /api/products/{id}
        await api.put(`/products/${currentProductId}`, payload, {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        setMessage({ type: 'success', text: 'Product updated successfully!' });
      } else {
        // 🆕 REGISTER: Calls @PostMapping /api/products
        await api.post('/products', payload, {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        setMessage({ type: 'success', text: 'Product registered successfully!' });
      }

      handleCancelEdit();
      fetchInventory();
    } catch (err) {
      setMessage({ type: 'error', text: 'Error saving product details.' });
    } finally {
      setActionLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Discontinue this product? This will remove it from the Catalog.")) {
      const token = localStorage.getItem('token');
      try {
        await api.delete(`/products/${id}`, {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        setMessage({ type: 'success', text: 'Product removed successfully.' });
        fetchInventory();
      } catch (err) {
        alert("Security Error: Check Admin permissions.");
      }
    }
  };

  if (loading) return <div className="flex justify-center p-20"><Loader2 className="animate-spin text-yellow-500" size={48}/></div>;
  

  return (
    <div className="max-w-7xl mx-auto p-6 space-y-10">
      <header className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-black text-slate-900 uppercase tracking-tight">
            Inventory <span className="text-yellow-500">Control</span>
          </h1>
        </div>
        <div className="bg-slate-100 px-4 py-2 rounded-xl text-slate-600 font-bold text-sm">
          Total SKUs: {products.length}
        </div>
      </header>

      <section className="bg-white p-8 rounded-3xl border border-slate-100 shadow-xl">
        <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
          {isEditing ? <Edit className="text-yellow-500" /> : <PackagePlus className="text-yellow-500" />} 
          {isEditing ? `Edit Product: ${formData.name}` : 'New Product Intake'}
        </h2>

        {message.text && (
          <div className={`mb-6 p-4 rounded-xl flex items-center gap-3 font-bold ${message.type === 'success' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`}>
            {message.type === 'success' ? <CheckCircle size={20}/> : <AlertTriangle size={20}/>}
            {message.text}
          </div>
        )}

        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
          <div className="space-y-1">
            <label className="text-[10px] font-black text-slate-400 uppercase ml-1">Product Name</label>
            <input type="text" required placeholder="Exide Inva Tubular"className="w-full p-4 bg-slate-50 border rounded-xl outline-none"
              value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} />
          </div>
          <div className="space-y-1">
            <label className="text-[10px] font-black text-slate-400 uppercase ml-1">Brand</label>
            <input type="text" required placeholder="Exide" className="w-full p-4 bg-slate-50 border rounded-xl outline-none"
              value={formData.brand} onChange={(e) => setFormData({...formData, brand: e.target.value})} />
          </div>
          <div className="space-y-1">
            <label className="text-[10px] font-black text-slate-400 uppercase ml-1">Category</label>
            <select className="w-full p-4 bg-slate-50 border rounded-xl outline-none"
              value={formData.type} onChange={(e) => setFormData({...formData, type: e.target.value})}>
              <option value="Four-wheeler">Four-wheeler</option>
              <option value="Inverter">Inverter</option>
              <option value="Two-wheeler">Two-wheeler</option>
            </select>
          </div>
          <div className="space-y-1">
            <label className="text-[10px] font-black text-slate-400 uppercase ml-1">Capacity (Ah)</label>
            <input type="number" required placeholder="150"  className="w-full p-4 bg-slate-50 border rounded-xl"
              value={formData.capacityAh} onChange={(e) => setFormData({...formData, capacityAh: e.target.value})} />
          </div>
          <div className="space-y-1">
            <label className="text-[10px] font-black text-slate-400 uppercase ml-1">Warranty (Months)</label>
            <input type="number" required placeholder="36" className="w-full p-4 bg-slate-50 border rounded-xl"
              value={formData.warrantyMonths} onChange={(e) => setFormData({...formData, warrantyMonths: e.target.value})} />
          </div>
          <div className="space-y-1">
            <label className="text-[10px] font-black text-slate-400 uppercase ml-1">Price (₹)</label>
            <input type="number" step="0.01" required placeholder="14500.00"className="w-full p-4 bg-slate-50 border rounded-xl"
              value={formData.price} onChange={(e) => setFormData({...formData, price: e.target.value})} />
          </div>
          <div className="space-y-1">
            <label className="text-[10px] font-black text-slate-400 uppercase ml-1">Stock</label>
            <input type="number" required placeholder="10"className="w-full p-4 bg-slate-50 border rounded-xl"
              value={formData.stock} onChange={(e) => setFormData({...formData, stock: e.target.value})} />
          </div>

          <div className="flex gap-2 mt-5">
            <button disabled={actionLoading} className="flex-1 bg-slate-900 text-white font-black rounded-xl hover:bg-slate-800 transition-all flex items-center justify-center gap-2 h-[58px]">
              {actionLoading ? <Loader2 className="animate-spin" /> : <Layers size={18}/>}
              {isEditing ? 'UPDATE PRODUCT' : 'REGISTER PRODUCT'}
            </button>
            {isEditing && (
              <button type="button" onClick={handleCancelEdit} className="px-6 bg-slate-100 text-slate-600 font-bold rounded-xl hover:bg-slate-200 transition-all flex items-center gap-2">
                <X size={18}/> CANCEL
              </button>
            )}
          </div>
        </form>
      </section>

      <section className="bg-white rounded-3xl border border-slate-100 shadow-xl overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-slate-900 text-slate-400 text-[10px] font-black uppercase tracking-widest">
            <tr>
              <th className="px-6 py-4">Product Info</th>
              <th className="px-6 py-4">Category</th>
              <th className="px-6 py-4">Capacity</th>
              <th className="px-6 py-4">Stock Status</th>
              <th className="px-6 py-4">Pricing</th>
              <th className="px-6 py-4 text-center">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {products.map((p) => (
              <tr key={p.id} className="hover:bg-slate-50 transition-colors">
                <td className="px-6 py-4">
                  <div className="font-black text-slate-900 uppercase">{p.name}</div>
                  <div className="text-xs text-slate-400 font-bold">{p.brand}</div>
                </td>
                <td className="px-6 py-4">
                  <span className="bg-slate-100 text-slate-600 px-3 py-1 rounded-full text-[10px] font-black uppercase">
                    {p.type}
                  </span>
                </td>
                <td className="px-6 py-4 font-mono font-bold text-slate-700">{p.capacityAh} Ah</td>
                <td className="px-6 py-4">
                  <div className={`flex items-center gap-2 font-bold ${p.stock <= 5 ? 'text-red-500' : 'text-green-600'}`}>
                    {p.stock <= 5 && <AlertTriangle size={14} />} {p.stock} Units
                  </div>
                </td>
                <td className="px-6 py-4 font-black text-slate-900 italic">₹ {parseFloat(p.price).toLocaleString('en-IN')}</td>
                <td className="px-6 py-4">
                  <div className="flex justify-center gap-2">
                    {/* ✅ EDIT ICON */}
                    <button onClick={() => handleEditClick(p)} className="p-2 text-slate-300 hover:text-yellow-500 transition-colors">
                      <Edit size={18} />
                    </button>
                    <button onClick={() => handleDelete(p.id)} className="p-2 text-slate-300 hover:text-red-500 transition-colors">
                      <Trash2 size={18} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
};

export default InventoryControl;