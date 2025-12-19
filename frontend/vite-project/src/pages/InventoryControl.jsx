import React, { useState, useEffect } from 'react';
import api from '../api/axiosConfig';
import { 
  PackagePlus, Trash2, Edit, AlertTriangle, 
  CheckCircle, Loader2, IndianRupee, Layers 
} from 'lucide-react';

const InventoryControl = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  // Form state matching your Java Product Model
  const [formData, setFormData] = useState({
    name: '',
    brand: '',
    type: 'Inverter', // Default type
    capacityAh: '',
    warrantyMonths: '',
    price: '',
    stock: ''
  });

  useEffect(() => {
    fetchInventory();
  }, []);

  const fetchInventory = async () => {
    try {
      // FULL-STACK: Calls @GetMapping public List<Product> getAllProducts()
      const res = await api.get('/api/products');
      setProducts(res.data);
    } catch (err) {
      console.error("Fetch failed", err);
    } finally {
      setLoading(false);
    }
  };

 const handleSubmit = async (e) => {
  e.preventDefault();
  setActionLoading(true);
  setMessage({ type: '', text: '' }); // Reset message state

  try {
    // DATA TRANSFORMATION: Convert form strings to Backend types
    const productPayload = {
      name: formData.name,
      brand: formData.brand,
      type: formData.type,
      // Convert to Integer for MySQL 'int' columns
      capacityAh: parseInt(formData.capacityAh, 10),
      warrantyMonths: parseInt(formData.warrantyMonths, 10),
      stock: parseInt(formData.stock, 10),
      // Convert to Float for MySQL 'decimal' column
      price: parseFloat(formData.price)
    };

    // FULL-STACK: Calls @PostMapping in ProductController
    await api.post('/api/products', productPayload);
    
    setMessage({ 
      type: 'success', 
      text: 'Product successfully added to database!' 
    });

    // Reset form to initial values
    setFormData({ 
      name: '', brand: '', type: 'Inverter', 
      capacityAh: '', warrantyMonths: '', 
      price: '', stock: '' 
    });

    fetchInventory(); // Refresh the table list
  } catch (err) {
    // Log the specific backend reason for the error
    console.error("Backend Error Details:", err.response?.data);
    const errorMsg = err.response?.data?.message || "Could not save product.";
    setMessage({ type: 'error', text: `Backend Error: ${errorMsg}` });
  } finally {
    setActionLoading(false);
  }
};

  const handleDelete = async (id) => {
    if (window.confirm("Discontinue this product? This will remove it from the Catalog.")) {
      try {
        // FULL-STACK: Calls @DeleteMapping public void deleteProduct()
        await api.delete(`/api/products/${id}`);
        fetchInventory();
      } catch (err) {
        alert("Error removing product from database.");
      }
    }
  };

  if (loading) return <div className="flex justify-center p-20"><Loader2 className="animate-spin text-yellow-500" size={48}/></div>;

  return (
    <div className="max-w-7xl mx-auto p-6 space-y-10 animate-in fade-in duration-500">
      <header className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-black text-slate-900 uppercase tracking-tight">
            Inventory <span className="text-yellow-500">Control</span>
          </h1>
          <p className="text-slate-500 font-medium font-mono text-xs"></p>
        </div>
        <div className="bg-slate-100 px-4 py-2 rounded-xl text-slate-600 font-bold text-sm">
          Total SKUs: {products.length}
        </div>
      </header>

      {/* REGISTRATION FORM */}
      <section className="bg-white p-8 rounded-3xl border border-slate-100 shadow-xl">
        <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
          <PackagePlus className="text-yellow-500" /> New Product Intake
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
            <input type="text" required placeholder="Exide Inva Tubular" className="w-full p-4 bg-slate-50 border rounded-xl focus:border-yellow-500 outline-none"
              value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} />
          </div>
          
          <div className="space-y-1">
            <label className="text-[10px] font-black text-slate-400 uppercase ml-1">Brand</label>
            <input type="text" required placeholder="Exide" className="w-full p-4 bg-slate-50 border rounded-xl focus:border-yellow-500 outline-none"
              value={formData.brand} onChange={(e) => setFormData({...formData, brand: e.target.value})} />
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-black text-slate-400 uppercase ml-1">Category Type</label>
            <select className="w-full p-4 bg-slate-50 border rounded-xl outline-none"
              value={formData.type} onChange={(e) => setFormData({...formData, type: e.target.value})}>
              <option value="Four-wheeler">Four-wheeler</option>
              <option value="Inverter">Inverter</option>
              <option value="Two-wheeler">Two-wheeler</option>
            </select>
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-black text-slate-400 uppercase ml-1">Capacity (Ah)</label>
            <input type="number" required placeholder="150" className="w-full p-4 bg-slate-50 border rounded-xl"
              value={formData.capacityAh} onChange={(e) => setFormData({...formData, capacityAh: e.target.value})} />
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-black text-slate-400 uppercase ml-1">Warranty (Months)</label>
            <input type="number" required placeholder="36" className="w-full p-4 bg-slate-50 border rounded-xl"
              value={formData.warrantyMonths} onChange={(e) => setFormData({...formData, warrantyMonths: e.target.value})} />
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-black text-slate-400 uppercase ml-1">Price (₹)</label>
            <input type="number" step="0.01" required placeholder="14500.00" className="w-full p-4 bg-slate-50 border rounded-xl"
              value={formData.price} onChange={(e) => setFormData({...formData, price: e.target.value})} />
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-black text-slate-400 uppercase ml-1">Initial Stock</label>
            <input type="number" required placeholder="10" className="w-full p-4 bg-slate-50 border rounded-xl"
              value={formData.stock} onChange={(e) => setFormData({...formData, stock: e.target.value})} />
          </div>

          <button disabled={actionLoading} className="bg-slate-900 text-white font-black rounded-xl hover:bg-slate-800 transition-all flex items-center justify-center gap-2 shadow-lg active:scale-95 h-[58px] mt-5">
            {actionLoading ? <Loader2 className="animate-spin" /> : <Layers size={18}/>}
            REGISTER PRODUCT
          </button>
        </form>
      </section>

      {/* LIVE INVENTORY TABLE */}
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
                  <span className="bg-slate-100 text-slate-600 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-tighter">
                    {p.type}
                  </span>
                </td>
                <td className="px-6 py-4 font-mono font-bold text-slate-700">{p.capacityAh} Ah</td>
                <td className="px-6 py-4">
                  <div className={`flex items-center gap-2 font-bold ${p.stock <= 5 ? 'text-red-500' : 'text-green-600'}`}>
                    {p.stock <= 5 && <AlertTriangle size={14} />}
                    {p.stock} Units
                  </div>
                </td>
                <td className="px-6 py-4 font-black text-slate-900">₹ {p.price}</td>
                <td className="px-6 py-4">
                  <div className="flex justify-center gap-2">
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