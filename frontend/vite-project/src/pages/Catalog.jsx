import React, { useEffect, useState } from 'react';
import api from '../api/axiosConfig';
import { Package, Search, Filter, Droplets, Battery as BatteryIcon } from 'lucide-react';

const Catalog = () => {
    const [products, setProducts] = useState([]);
    const [accessories, setAccessories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState("");

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            // Requirement: Only logged-in users can view the catalog
            const [prodRes, accRes] = await Promise.all([
                api.get('/products'),
                api.get('/accessories')
            ]);
            setProducts(prodRes.data);
            setAccessories(accRes.data);
            setLoading(false);
        } catch (err) {
            console.error("Error fetching catalog", err);
            setLoading(false);
        }
    };

    const filteredProducts = products.filter(p => 
        p.brand.toLowerCase().includes(searchTerm.toLowerCase()) || 
        p.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (loading) return <div className="text-center mt-20 text-xl">Loading SunPower Catalog...</div>;

    return (
        <div className="min-h-screen bg-gray-50 p-6">
            {/* Search and Header */}
            <div className="max-w-7xl mx-auto mb-10">
                <div className="flex justify-between items-center mb-6">
                    <h1 className="text-3xl font-bold text-gray-800 flex items-center gap-2">
                        <BatteryIcon className="text-yellow-500" /> Battery Catalog
                    </h1>
                    <div className="relative">
                        <Search className="absolute left-3 top-3 text-gray-400" size={20} />
                        <input 
                            type="text" 
                            placeholder="Search Brand or Model..." 
                            className="pl-10 pr-4 py-2 border rounded-full outline-none focus:ring-2 focus:ring-yellow-400"
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                </div>

                {/* Battery Section */}
                <h2 className="text-xl font-semibold mb-4 text-gray-700">Lead-Acid Batteries</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6 mb-12">
                    {filteredProducts.map(p => (
                        <div key={p.id} className="bg-white rounded-xl shadow-md p-5 border hover:shadow-lg transition">
                            <span className="bg-yellow-100 text-yellow-800 text-xs font-bold px-2 py-1 rounded">{p.brand}</span>
                            <h3 className="font-bold text-lg mt-2">{p.name}</h3>
                            <p className="text-sm text-gray-500">{p.type} | {p.capacityAh}Ah</p>
                            <div className="mt-4 flex justify-between items-center">
                                <span className="text-xl font-bold text-gray-900">${p.price}</span>
                                <button className="bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded-lg text-sm font-semibold transition">
                                    View Details
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Accessories Section */}
                <h2 className="text-xl font-semibold mb-4 text-gray-700 flex items-center gap-2">
                    <Droplets className="text-blue-500" /> Accessories
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
                    {accessories.map(a => (
                        <div key={a.id} className="bg-white rounded-xl shadow-md p-5 border border-blue-50">
                            <h3 className="font-bold text-lg">{a.name}</h3>
                            <p className="text-sm text-gray-500">{a.category}</p>
                            <div className="mt-4 flex justify-between items-center">
                                <span className="text-xl font-bold text-gray-900">${a.price}</span>
                                <button className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-semibold transition">
                                    Add to Cart
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Catalog;