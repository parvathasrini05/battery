import React, { useState, useEffect } from 'react';
import api from '../api/axiosConfig';
import { 
  PackagePlus, Trash2, Edit, AlertTriangle, Droplets,
  CheckCircle, Loader2, IndianRupee, Layers, X
} from 'lucide-react';

const InventoryControl = () => {
  // --- EXISTING BATTERY STATES ---
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });
  const [isEditing, setIsEditing] = useState(false);
  const [currentProductId, setCurrentProductId] = useState(null);
  const [formData, setFormData] = useState({
    name: '', brand: '', type: 'Inverter', 
    capacityAh: '', warrantyMonths: '', price: '', stock: ''
  });

  // --- NEW ACCESSORY STATES ---
  const [accessories, setAccessories] = useState([]);
  const [accFormData, setAccFormData] = useState({
    name: '', category: 'Maintenance', stockQuantity: '', price: ''
  });
  const [isAccEditing, setIsAccEditing] = useState(false);
  const [currentAccId, setCurrentAccId] = useState(null);

  useEffect(() => {
    fetchInventory();
    fetchAccessories(); // Load accessories on mount
  }, []);

  // --- EXISTING BATTERY FUNCTIONS ---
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

  const handleEditClick = (product) => {
    setIsEditing(true);
    setCurrentProductId(product.id);
    setFormData({ ...product });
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
    const token = localStorage.getItem('token');
    try {
      const payload = {
        ...formData,
        capacityAh: parseInt(formData.capacityAh, 10),
        warrantyMonths: parseInt(formData.warrantyMonths, 10),
        stock: parseInt(formData.stock, 10),
        price: parseFloat(formData.price)
      };
      if (isEditing) {
        await api.put(`/products/${currentProductId}`, payload, { headers: { 'Authorization': `Bearer ${token}` }});
      } else {
        await api.post('/products', payload, { headers: { 'Authorization': `Bearer ${token}` }});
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
    if (window.confirm("Discontinue this product?")) {
      const token = localStorage.getItem('token');
      try {
        await api.delete(`/products/${id}`, { headers: { 'Authorization': `Bearer ${token}` }});
        fetchInventory();
      } catch (err) { alert("Security Error: Check Admin permissions."); }
    }
  };

  // --- NEW ACCESSORY FUNCTIONS ---
  const fetchAccessories = async () => {
    try {
      const res = await api.get('/accessories');
      setAccessories(res.data || []);
    } catch (err) { console.error("Accessory fetch failed", err); }
  };

  const handleAccEditClick = (acc) => {
    setIsAccEditing(true);
    setCurrentAccId(acc.id);
    setAccFormData({
      name: acc.name,
      category: acc.category,
      stockQuantity: acc.stockQuantity,
      price: acc.price
    });
    window.scrollTo({ top: 500, behavior: 'smooth' });
  };

  const handleAccCancel = () => {
    setIsAccEditing(false);
    setCurrentAccId(null);
    setAccFormData({ name: '', category: 'Maintenance', stockQuantity: '', price: '' });
  };

  const handleAccSubmit = async (e) => {
    e.preventDefault();
    setActionLoading(true);
    const token = localStorage.getItem('token');
    try {
      const payload = {
        ...(isAccEditing && { id: currentAccId }),
        name: accFormData.name,
        category: accFormData.category,
        stockQuantity: parseInt(accFormData.stockQuantity, 10),
        price: parseFloat(accFormData.price)
      };
      if (isAccEditing) {
        await api.put(`/accessories/${currentAccId}`, payload, { headers: { 'Authorization': `Bearer ${token}` }});
      } else {
        await api.post('/accessories', payload, { headers: { 'Authorization': `Bearer ${token}` }});
      }
      handleAccCancel();
      fetchAccessories();
      setMessage({ type: 'success', text: 'Accessory inventory updated!' });
    } catch (err) {
      setMessage({ type: 'error', text: 'Failed to save accessory.' });
    } finally { setActionLoading(false); }
  };

  const handleAccDelete = async (id) => {
    if (window.confirm("Delete this accessory item?")) {
      const token = localStorage.getItem('token');
      try {
        await api.delete(`/accessories/${id}`, { headers: { 'Authorization': `Bearer ${token}` }});
        fetchAccessories();
      } catch (err) { alert("Action failed."); }
    }
  };

  if (loading) return <div className="flex justify-center p-20"><Loader2 className="animate-spin text-yellow-500" size={48}/></div>;

  return (
    <div className="max-w-7xl mx-auto p-6 space-y-10">
      {/* HEADER */}
      <header className="flex justify-between items-end">
        <h1 className="text-3xl font-black text-slate-900 uppercase tracking-tight">
          Inventory <span className="text-yellow-500">Control</span>
        </h1>
        <div className="bg-slate-100 px-4 py-2 rounded-xl text-slate-600 font-bold text-sm">SKUs: {products.length + accessories.length}</div>
      </header>

      {/* --- BATTERY SECTION (UNTOUCHED) --- */}
      <section className="bg-white p-8 rounded-3xl border border-slate-100 shadow-xl">
        <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
          {isEditing ? <Edit className="text-yellow-500" /> : <PackagePlus className="text-yellow-500" />} 
          {isEditing ? `Edit Product: ${formData.name}` : 'New Battery Intake'}
        </h2>
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
          <input placeholder="Product Name" className="w-full p-4 bg-slate-50 border rounded-xl outline-none" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} required />
          <input placeholder="Brand" className="w-full p-4 bg-slate-50 border rounded-xl outline-none" value={formData.brand} onChange={(e) => setFormData({...formData, brand: e.target.value})} required />
          <select className="w-full p-4 bg-slate-50 border rounded-xl outline-none" value={formData.type} onChange={(e) => setFormData({...formData, type: e.target.value})}>
            <option value="Four-wheeler">Four-wheeler</option>
            <option value="Inverter">Inverter</option>
            <option value="Two-wheeler">Two-wheeler</option>
          </select>
          <input type="number" placeholder="Capacity (Ah)" className="w-full p-4 bg-slate-50 border rounded-xl" value={formData.capacityAh} onChange={(e) => setFormData({...formData, capacityAh: e.target.value})} required />
          <input type="number" placeholder="Warranty" className="w-full p-4 bg-slate-50 border rounded-xl" value={formData.warrantyMonths} onChange={(e) => setFormData({...formData, warrantyMonths: e.target.value})} required />
          <input type="number" step="0.01" placeholder="Price" className="w-full p-4 bg-slate-50 border rounded-xl" value={formData.price} onChange={(e) => setFormData({...formData, price: e.target.value})} required />
          <input type="number" placeholder="Stock" className="w-full p-4 bg-slate-50 border rounded-xl" value={formData.stock} onChange={(e) => setFormData({...formData, stock: e.target.value})} required />
          <button className="bg-slate-900 text-white font-black rounded-xl h-[58px] flex items-center justify-center gap-2">
            <Layers size={18}/> {isEditing ? 'UPDATE PRODUCT' : 'REGISTER PRODUCT'}
          </button>
        </form>
      </section>

      {/* BATTERY TABLE */}
      <section className="bg-white rounded-3xl border border-slate-100 shadow-xl overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-slate-900 text-slate-400 text-[10px] font-black uppercase tracking-widest">
            <tr><th className="px-6 py-4">Product Info</th><th className="px-6 py-4">Category</th><th className="px-6 py-4">Stock Status</th><th className="px-6 py-4">Pricing</th><th className="px-6 py-4 text-center">Actions</th></tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {products.map((p) => (
              <tr key={p.id} className="hover:bg-slate-50 transition-colors">
                <td className="px-6 py-4 font-black uppercase">{p.name}</td>
                <td className="px-6 py-4"><span className="bg-slate-100 px-3 py-1 rounded-full text-[10px] font-black">{p.type}</span></td>
                <td className="px-6 py-4 font-bold">{p.stock} Units</td>
                <td className="px-6 py-4 font-black">₹{p.price}</td>
                <td className="px-6 py-4 flex justify-center gap-2">
                  <button onClick={() => handleEditClick(p)} className="p-2 hover:text-yellow-500"><Edit size={18} /></button>
                  <button onClick={() => handleDelete(p.id)} className="p-2 hover:text-red-500"><Trash2 size={18} /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

    {/* ... End of Battery Info Grid Section ... */}

      {/* --- ACCESSORY FEATURE SECTION --- */}
      {/* --- ACCESSORY FEATURE SECTION --- */}
      <hr className="my-6 border-slate-100" /> 

       <header className="flex justify-between items-end">
        <h1 className="text-3xl font-black text-slate-900 uppercase tracking-tight">
          Accessory <span className="text-yellow-500">Control</span>
        </h1>
        <div className="bg-slate-100 px-4 py-2 rounded-xl text-slate-600 font-bold text-sm">SKUs: {products.length + accessories.length}</div>
      </header>

      {/* Changed border-blue-50 to border-slate-100 to match Battery intake */}
      <section className="bg-white p-7 rounded-3xl border border-slate-100 shadow-lg">
        <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
          {/* Changed icon color to yellow-500 */}
          <Droplets className="text-yellow-500" size={20} /> 
          {isAccEditing ? 'Edit Maintenance Item' : 'New Accessory Intake'}
        </h2>
        
        <form onSubmit={handleAccSubmit} className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="space-y-1">
            <label className="text-[10px] font-black text-slate-400 uppercase ml-1">Accessory Name</label>
            <input 
              type="text" 
              required 
              placeholder="Accessory Name" 
              className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-yellow-500 transition-all"
              value={accFormData.name} 
              onChange={(e) => setAccFormData({...accFormData, name: e.target.value})} 
            />
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-black text-slate-400 uppercase ml-1">Category</label>
            <select 
              className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-yellow-500 transition-all"
              value={accFormData.category} 
              onChange={(e) => setAccFormData({...accFormData, category: e.target.value})}
            >
              <option value="Maintenance">Maintenance</option>
              <option value="Cables">Cables</option>
              <option value="Tools">Tools</option>
            </select>
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-black text-slate-400 uppercase ml-1">Price (₹)</label>
            <input 
              type="number" 
              step="0.01" 
              required 
              placeholder="Price (₹)" 
              className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-yellow-500"
              value={accFormData.price} 
              onChange={(e) => setAccFormData({...accFormData, price: e.target.value})} 
            />
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-black text-slate-400 uppercase ml-1">Stock Quantity</label>
            <input 
              type="number" 
              required 
              placeholder="Stock Quantity" 
              className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-yellow-500"
              value={accFormData.stockQuantity} 
              onChange={(e) => setAccFormData({...accFormData, stockQuantity: e.target.value})} 
            />
          </div>

          {/* Changed Button color to bg-slate-900 to match 'REGISTER PRODUCT' */}
          <button className="md:col-span-4 bg-slate-900 text-white font-black rounded-xl h-[52px] flex items-center justify-center gap-2 hover:bg-slate-800 shadow-md active:scale-95 transition-all">
            <Layers size={18}/> 
            {isAccEditing ? 'UPDATE ACCESSORY' : 'REGISTER ACCESSORY'}
          </button>
          
          {isAccEditing && (
            <button 
              type="button" 
              onClick={handleAccCancel} 
              className="md:col-span-4 text-xs text-slate-400 font-bold hover:text-red-500 underline text-center"
            >
              Cancel Edit
            </button>
          )}
        </form>
      </section>

      {/* TABLE SECTION (Remains the same structure) */}
      <section className="bg-white rounded-3xl border border-slate-100 shadow-xl overflow-hidden mt-6 mb-10">
        <table className="w-full text-left">
          <thead className="bg-slate-900 text-slate-400 text-[10px] font-black uppercase tracking-widest">
            <tr>
              <th className="px-6 py-4">Accessory Info</th>
              <th className="px-6 py-4">Category</th>
              <th className="px-6 py-4 text-center">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {accessories.map((acc) => (
              <tr key={acc.id} className="hover:bg-slate-50 transition-colors">
                <td className="px-6 py-4 font-black uppercase">{acc.name}</td>
                <td className="px-6 py-4">
                  {/* Changed label background to yellow-50 for consistency */}
                  <span className="bg-yellow-50 text-yellow-600 px-3 py-1 rounded-full text-[10px] font-black uppercase">
                    {acc.category}
                  </span>
                </td>
                <td className="px-6 py-4 text-center flex justify-center gap-2">
                   <button onClick={() => handleAccEditClick(acc)} className="p-2 text-slate-300 hover:text-yellow-500"><Edit size={18}/></button>
                   <button onClick={() => handleAccDelete(acc.id)} className="p-2 text-slate-300 hover:text-red-500"><Trash2 size={18}/></button>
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