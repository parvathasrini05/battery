import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { FaBox, FaTools, FaPlus, FaTrash, FaClipboardList, FaExclamationTriangle } from 'react-icons/fa';

const AdminDashboard = () => {
    const [activeTab, setActiveTab] = useState('inventory');
    const [products, setProducts] = useState([]);
    const [services, setServices] = useState([]);
    const [newItem, setNewItem] = useState({ name: '', category: 'Car', price: '', volt: '12V', capacity: '', stock: '' });

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const prodRes = await axios.get('http://localhost:30008/api/products');
            const servRes = await axios.get('http://localhost:30008/api/services');
            setProducts(prodRes.data);
            setServices(servRes.data);
        } catch (err) {
            console.error("Error loading admin data");
        }
    };

    const handleAddProduct = async (e) => {
        e.preventDefault();
        try {
            await axios.post('http://localhost:30008/api/products', newItem);
            alert("Item Added to SunPower Inventory!");
            fetchData(); // Refresh list
        } catch (err) {
            alert("Error adding item.");
        }
    };

    return (
        <div className="container-fluid py-4" style={{ minHeight: '90vh' }}>
            <div className="row">
                {/* Sidebar Navigation */}
                <div className="col-md-2 border-end">
                    <h5 className="fw-bold mb-4 text-warning">ADMIN PANEL</h5>
                    <div className="nav flex-column nav-pills">
                        <button className={`nav-link mb-2 text-start ${activeTab === 'inventory' ? 'active bg-warning text-dark' : 'text-dark'}`} onClick={() => setActiveTab('inventory')}><FaBox className="me-2"/> Inventory</button>
                        <button className={`nav-link mb-2 text-start ${activeTab === 'services' ? 'active bg-warning text-dark' : 'text-dark'}`} onClick={() => setActiveTab('services')}><FaClipboardList className="me-2"/> Service Tickets</button>
                    </div>
                </div>

                {/* Main Content Area */}
                <div className="col-md-10">
                    {activeTab === 'inventory' && (
                        <div>
                            <div className="d-flex justify-content-between align-items-center mb-4">
                                <h2 className="fw-bold">Inventory <span className="text-muted small">/ Batteries & Accessories</span></h2>
                                <button className="btn btn-dark" data-bs-toggle="modal" data-bs-target="#addModal"><FaPlus/> Add New Item</button>
                            </div>

                            <div className="table-responsive bg-white shadow-sm rounded-4">
                                <table className="table table-hover align-middle mb-0">
                                    <thead className="table-dark">
                                        <tr>
                                            <th>Name</th>
                                            <th>Category</th>
                                            <th>Voltage</th>
                                            <th>Price</th>
                                            <th>Action</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {products.map(p => (
                                            <tr key={p.id}>
                                                <td className="fw-bold">{p.name}</td>
                                                <td><span className="badge bg-light text-dark border">{p.category}</span></td>
                                                <td>{p.volt}</td>
                                                <td>₹{p.price}</td>
                                                <td><button className="btn btn-outline-danger btn-sm"><FaTrash/></button></td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )}

                    {activeTab === 'services' && (
                        <div>
                            <h2 className="fw-bold mb-4">Customer <span className="text-warning">Requests</span></h2>
                            <div className="row g-3">
                                {services.map(s => (
                                    <div className="col-md-4" key={s.id}>
                                        <div className="card border-0 shadow-sm rounded-4 p-3 border-start border-warning border-4">
                                            <h6 className="fw-bold mb-1">{s.customerName}</h6>
                                            <p className="small text-muted mb-2">{s.requestType}</p>
                                            <div className="bg-light p-2 rounded small mb-2">{s.issueDescription}</div>
                                            <button className="btn btn-sm btn-dark w-100">Update Status</button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* ADD PRODUCT MODAL */}
            <div className="modal fade" id="addModal" tabIndex="-1">
                <div className="modal-dialog">
                    <div className="modal-content rounded-4 border-0">
                        <form onSubmit={handleAddProduct}>
                            <div className="modal-header bg-warning border-0">
                                <h5 className="modal-title fw-bold">Add to Stock</h5>
                                <button type="button" className="btn-close" data-bs-dismiss="modal"></button>
                            </div>
                            <div className="modal-body">
                                <div className="mb-3">
                                    <label className="form-label small fw-bold">Item Name</label>
                                    <input type="text" className="form-control" onChange={(e) => setNewItem({...newItem, name: e.target.value})} required placeholder="e.g., Heavy Vehicle Li-Ion 24V"/>
                                </div>
                                <div className="row">
                                    <div className="col-md-6 mb-3">
                                        <label className="form-label small fw-bold">Category</label>
                                        <select className="form-select" onChange={(e) => setNewItem({...newItem, category: e.target.value})}>
                                            <option value="Car">Car</option>
                                            <option value="Two Wheeler">Two Wheeler</option>
                                            <option value="Heavy Vehicle">Heavy Vehicle</option>
                                            <option value="Inverter">Inverter</option>
                                            <option value="Accessory">Accessory (Stand/Water)</option>
                                        </select>
                                    </div>
                                    <div className="col-md-6 mb-3">
                                        <label className="form-label small fw-bold">Voltage</label>
                                        <select className="form-select" onChange={(e) => setNewItem({...newItem, volt: e.target.value})}>
                                            <option value="12V">12V</option>
                                            <option value="24V">24V</option>
                                            <option value="48V">48V</option>
                                            <option value="N/A">N/A (For Accessories)</option>
                                        </select>
                                    </div>
                                </div>
                                <div className="mb-3">
                                    <label className="form-label small fw-bold">Price (₹)</label>
                                    <input type="number" className="form-control" onChange={(e) => setNewItem({...newItem, price: e.target.value})} required />
                                </div>
                            </div>
                            <div className="modal-footer border-0">
                                <button type="submit" className="btn btn-warning fw-bold w-100 py-2">Save Product</button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;