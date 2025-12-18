import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Navbar from '../components/Navbar';
import AddProductModal from '../components/AddProductModal'; // New component
import { Package, Wrench, ShieldAlert, TrendingUp, Plus, Edit, Trash2, Loader2 } from 'lucide-react';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('inventory');
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // 1. Fetch products from Spring Boot on load
  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await axios.get('http://localhost:3008/api/products');
      setProducts(response.data); // Data from getAllProducts()
    } catch (error) {
      console.error("Error fetching inventory:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // 2. Handle product deletion
  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to remove this product?")) {
      try {
        const token = localStorage.getItem('token');
        await axios.delete(`http://localhost:3008/api/products/${id}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        fetchProducts(); // Refresh list after delete
      } catch (error) {
        alert("Failed to delete product.");
      }
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 pt-20">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
          <div>
            <h1 className="text-4xl font-black text-slate-900">Admin Console</h1>
            <p className="text-slate-500 mt-2">Manage your inventory, services, and warranty claims.</p>
          </div>
          <button 
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2 bg-yellow-500 text-slate-900 px-6 py-3 rounded-xl font-bold hover:shadow-lg transition-all"
          >
            <Plus size={20} /> Add New Product
          </button>
        </div>

        {/* Stats Grid - Now shows real count */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          <StatCard icon={<Package size={24} />} label="Total Models" value={products.length} color="bg-blue-500" />
          <StatCard icon={<Wrench size={24} />} label="Pending Services" value="12" color="bg-orange-500" />
          <StatCard icon={<ShieldAlert size={24} />} label="Warranty Claims" value="5" color="bg-red-500" />
          <StatCard icon={<TrendingUp size={24} />} label="Low Stock Items" value={products.filter(p => p.stock < 5).length} color="bg-green-500" />
        </div>

        {/* Management Tabs */}
        <div className="bg-white rounded-[2.5rem] shadow-xl border border-slate-100 overflow-hidden">
          <div className="flex border-b border-slate-100 bg-slate-50/50">
            <TabBtn active={activeTab === 'inventory'} onClick={() => setActiveTab('inventory')} label="Inventory" />
            <TabBtn active={activeTab === 'services'} onClick={() => setActiveTab('services')} label="Service Requests" />
            <TabBtn active={activeTab === 'warranty'} onClick={() => setActiveTab('warranty')} label="Warranty Database" />
          </div>

          <div className="p-8">
            {activeTab === 'inventory' && (
              loading ? (
                <div className="flex flex-col items-center py-20 text-slate-400 gap-4">
                  <Loader2 className="animate-spin" size={40} />
                  <p className="font-bold">Syncing with Database...</p>
                </div>
              ) : (
                <InventoryTable products={products} onDelete={handleDelete} />
              )
            )}
            {activeTab === 'services' && <div className="py-20 text-center text-slate-400 font-bold">Service Request module loading...</div>}
            {activeTab === 'warranty' && <div className="py-20 text-center text-slate-400 font-bold">Warranty Management module loading...</div>}
          </div>
        </div>
      </div>

      {/* Add Product Modal */}
      <AddProductModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onProductAdded={fetchProducts} 
      />
    </div>
  );
};

// --- Updated Table Components ---

const InventoryTable = ({ products, onDelete }) => (
  <div className="overflow-x-auto">
    <table className="w-full text-left">
      <thead>
        <tr className="text-slate-400 text-sm uppercase tracking-widest border-b border-slate-100">
          <th className="pb-4 font-bold">Battery Model</th>
          <th className="pb-4 font-bold">Brand / Type</th>
          <th className="pb-4 font-bold">Spec (Ah)</th>
          <th className="pb-4 font-bold">Price</th>
          <th className="pb-4 font-bold">Stock</th>
          <th className="pb-4 font-bold text-right">Actions</th>
        </tr>
      </thead>
      <tbody className="divide-y divide-slate-50">
        {products.map((product) => (
          <InventoryRow key={product.id} product={product} onDelete={onDelete} />
        ))}
      </tbody>
    </table>
  </div>
);

const InventoryRow = ({ product, onDelete }) => (
  <tr className="group hover:bg-slate-50 transition-colors">
    <td className="py-5">
      <p className="font-bold text-slate-800">{product.name}</p>
      <p className="text-xs text-slate-400 uppercase font-bold">{product.type}</p>
    </td>
    <td className="py-5 text-slate-500 font-medium">{product.brand}</td>
    <td className="py-5 text-slate-500">{product.capacityAh} Ah</td>
    <td className="py-5 font-black text-slate-900">₹{product.price.toLocaleString()}</td>
    <td className="py-5">
      <span className={`px-3 py-1 rounded-lg font-mono font-bold ${product.stock < 5 ? 'bg-red-100 text-red-600' : 'bg-slate-100 text-slate-600'}`}>
        {product.stock.toString().padStart(2, '0')}
      </span>
    </td>
    <td className="py-5 text-right">
      <div className="flex justify-end gap-2">
        <button className="p-2 text-slate-400 hover:text-blue-500 transition-colors"><Edit size={18} /></button>
        <button 
          onClick={() => onDelete(product.id)}
          className="p-2 text-slate-400 hover:text-red-500 transition-colors"
        >
          <Trash2 size={18} />
        </button>
      </div>
    </td>
  </tr>
);

// StatCard and TabBtn helper components remain identical to your previous code
const StatCard = ({ icon, label, value, color }) => (
  <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex items-center gap-5">
    <div className={`${color} p-4 rounded-2xl text-white shadow-lg`}>{icon}</div>
    <div>
      <p className="text-sm font-bold text-slate-400 uppercase tracking-wider">{label}</p>
      <p className="text-2xl font-black text-slate-900">{value}</p>
    </div>
  </div>
);

const TabBtn = ({ active, onClick, label }) => (
  <button onClick={onClick} className={`px-8 py-5 font-bold transition-all ${active ? 'text-yellow-600 border-b-4 border-yellow-500 bg-white' : 'text-slate-400 hover:text-slate-600'}`}>
    {label}
  </button>
);

export default AdminDashboard;