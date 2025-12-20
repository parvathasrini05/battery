import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom'; // Added for navigation
import api from '../api/axiosConfig';
import ProductCard from '../components/ProductCard';
import { Search, Filter, Package, Droplets, X, ChevronDown, Loader2 } from 'lucide-react';

const Catalog = () => {
    const navigate = useNavigate(); // Initialize the navigate hook
    const [products, setProducts] = useState([]);
    const [accessories, setAccessories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    // Multi-select Filter State
    const [filters, setFilters] = useState({
        brands: [],
        warranty: [],
        type: [],
        capacity: []
    });

    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        setLoading(true);
        try {
            const [prodRes, accRes] = await Promise.all([
                api.get('/products'),
                api.get('/accessories')
            ]);
            setProducts(prodRes.data || []);
            setAccessories(accRes.data || []);
        } catch (err) {
            console.error("Error loading catalog:", err);
        } finally {
            setLoading(false);
        }
    };

    // Handler to redirect to Inventory Control page
    const redirectToInventory = () => {
        navigate('/admin/inventory'); // Ensure this matches your route path for InventoryControl
    };

    const handleChecklist = (category, value) => {
        setFilters(prev => {
            const current = prev[category];
            const updated = current.includes(value) 
                ? current.filter(item => item !== value) 
                : [...current, value];
            return { ...prev, [category]: updated };
        });
    };

    const filteredProducts = products.filter(p => {
        const matchesSearch = (p.name || '').toLowerCase().includes(searchTerm.toLowerCase()) || 
                             (p.brand || '').toLowerCase().includes(searchTerm.toLowerCase());
        
        const matchesBrand = filters.brands.length === 0 || filters.brands.includes(p.brand);
        const matchesWarranty = filters.warranty.length === 0 || filters.warranty.includes(p.warrantyMonths?.toString());
        const matchesType = filters.type.length === 0 || filters.type.includes(p.type);
        const matchesCapacity = filters.capacity.length === 0 || filters.capacity.includes(p.capacityAh?.toString());

        return matchesSearch && matchesBrand && matchesWarranty && matchesType && matchesCapacity;
    });

    const FilterSection = ({ title, category, options }) => (
        <div className="mb-8 border-b border-gray-100 pb-6">
            <h3 className="font-bold text-gray-900 mb-4 text-xs uppercase tracking-widest flex justify-between items-center">
                {title} <ChevronDown size={14} className="text-gray-400" />
            </h3>
            <div className="space-y-3">
                {options.map(opt => (
                    <label key={opt} className="flex items-center gap-3 cursor-pointer group">
                        <input 
                            type="checkbox" 
                            className="w-5 h-5 rounded border-gray-300 text-yellow-500 focus:ring-yellow-500 transition cursor-pointer"
                            checked={filters[category].includes(opt.toString())}
                            onChange={() => handleChecklist(category, opt.toString())}
                        />
                        <span className="text-sm text-gray-600 group-hover:text-yellow-600 transition-colors font-medium">{opt}</span>
                    </label>
                ))}
            </div>
        </div>
    );

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col relative overflow-x-hidden">
            <main className="flex-1 p-6 md:p-10 pt-32 mt-4 max-w-7xl mx-auto w-full">
                
                <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-12 gap-6 bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                    <div className="flex items-center gap-4 flex-wrap">
                        <h2 className="text-2xl md:text-3xl font-black text-slate-900 flex items-center gap-3">
                            <Package className="text-yellow-500" size={32} /> 
                            Lead-Acid Batteries
                        </h2>
                        <button 
                            onClick={() => setIsSidebarOpen(true)}
                            className="flex items-center gap-2 bg-slate-50 border-2 border-slate-200 px-6 py-2.5 rounded-full hover:border-yellow-500 hover:text-yellow-600 transition-all font-bold text-slate-700 shadow-sm"
                        >
                            <Filter size={18} /> 
                            <span>Filter</span>
                        </button>
                    </div>

                    <div className="relative w-full lg:w-96 group">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-yellow-500 transition-colors" size={20} />
                        <input 
                            type="text" 
                            placeholder="Search Brand or Model..." 
                            className="w-full pl-12 pr-6 py-4 bg-slate-50 border-2 border-slate-200 rounded-2xl focus:border-yellow-500 outline-none transition-all placeholder:text-slate-400 text-slate-900 font-medium"
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                </div>

                {loading ? (
                    <div className="flex justify-center py-24"><Loader2 className="animate-spin text-yellow-500 w-12 h-12" /></div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {filteredProducts.map((item, idx) => (
                            <ProductCard 
                                key={item.id || idx} 
                                item={item} 
                                type="battery" 
                                onUpdate={loadData} 
                                onEditClick={redirectToInventory} // Passing the redirect function
                                onDeleteClick={redirectToInventory} // Passing the redirect function
                            />
                        ))}
                    </div>
                )}

                <div className="mt-20 mb-10 border-t pt-16">
                    <h2 className="text-3xl font-black text-gray-900 flex items-center gap-3 mb-8">
                        <Droplets className="text-blue-500" size={32} /> Accessories & Maintenance
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {accessories.length > 0 ? (
                            accessories.map((item, idx) => (
                                <ProductCard 
                                    key={item.id || idx} 
                                    item={item} 
                                    type="accessory" 
                                    onUpdate={loadData} 
                                    onEditClick={redirectToInventory} // Passing the redirect function
                                    onDeleteClick={redirectToInventory} // Passing the redirect function
                                />
                            ))
                        ) : (
                            <div className="col-span-full py-10 text-gray-400 italic">No accessories currently available in stock.</div>
                        )}
                    </div>
                </div>
            </main>

            {isSidebarOpen && (
                <div 
                    className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[100] transition-opacity duration-300"
                    onClick={() => setIsSidebarOpen(false)}
                />
            )}

            <aside className={`fixed top-0 right-0 h-full w-full max-w-sm bg-white z-[110] shadow-2xl transform transition-transform duration-500 ease-out p-8 flex flex-col ${isSidebarOpen ? 'translate-x-0' : 'translate-x-full'}`}>
                <div className="flex justify-between items-center mb-10">
                    <div className="flex items-center gap-3">
                        <Filter className="text-yellow-500" size={24} />
                        <h2 className="text-2xl font-black text-gray-800 tracking-tight">Filters</h2>
                    </div>
                    <button 
                        onClick={() => setIsSidebarOpen(false)}
                        className="p-2 hover:bg-gray-100 rounded-full transition-colors group"
                    >
                        <X size={28} className="text-gray-400 group-hover:text-red-500" />
                    </button>
                </div>

                <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar">
                    <FilterSection title="Brands" category="brands" options={['Amaron', 'Exide', 'Luminous']} />
                    <FilterSection title="Battery Type" category="type" options={['Inverter', 'Automotive', 'Tubular']} />
                    <FilterSection title="Warranty (Months)" category="warranty" options={['18', '36', '48', '60']} />
                    <FilterSection title="Capacity (Ah)" category="capacity" options={['35', '100', '150', '200']} />
                </div>

                <div className="mt-8 pt-6 border-t space-y-3">
                    <button 
                        onClick={() => setIsSidebarOpen(false)}
                        className="w-full bg-yellow-500 text-white py-4 rounded-2xl font-black hover:bg-yellow-600 transition shadow-lg"
                    >
                        Apply Filters
                    </button>
                    <button 
                        onClick={() => setFilters({ brands: [], warranty: [], type: [], capacity: [] })}
                        className="w-full py-3 text-sm font-bold text-gray-400 hover:text-red-500 transition"
                    >
                        Reset All
                    </button>
                </div>
            </aside>
        </div>
    );
};

export default Catalog;