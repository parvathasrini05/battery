import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Shop = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Replace with your actual backend URL from Eclipse
        axios.get('http://localhost:30008/api/products')
            .then(res => {
                setProducts(res.data);
                setLoading(false);
            })
            .catch(err => console.error("Error fetching products:", err));
    }, []);

    return (
        <div className="container-fluid mt-4">
            <div className="row">
                {/* Sidebar Filters */}
                <div className="col-md-3">
                    <div className="card shadow-sm p-3 mb-4 border-0">
                        <h5 className="fw-bold border-bottom pb-2">Filter Energy</h5>
                        <div className="mt-3">
                            <p className="fw-bold mb-1">Category</p>
                            <div className="form-check">
                                <input className="form-check-input" type="checkbox" id="solar" />
                                <label className="form-check-label" htmlFor="solar">Solar Batteries</label>
                            </div>
                            <div className="form-check">
                                <input className="form-check-input" type="checkbox" id="inverter" />
                                <label className="form-check-label" htmlFor="inverter">Inverter Series</label>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Product Grid */}
                <div className="col-md-9">
                    <h2 className="fw-bold mb-4">Available <span style={{color: 'var(--sunpower-orange)'}}>Power Solutions</span></h2>
                    {loading ? (
                        <div className="text-center">Loading batteries...</div>
                    ) : (
                        <div className="row row-cols-1 row-cols-md-3 g-4">
                            {products.map(product => (
                                <div className="col" key={product.id}>
                                    <div className="card h-100 border-0 shadow-sm">
                                        <div className="bg-light p-4 text-center">
                                            <img src="https://via.placeholder.com/150?text=Battery" alt="Product" className="img-fluid" />
                                        </div>
                                        <div className="card-body">
                                            <h5 className="card-title fw-bold">{product.name}</h5>
                                            <p className="card-text text-muted small">{product.capacity} Ah | {product.type}</p>
                                            <div className="d-flex justify-content-between align-items-center">
                                                <span className="fs-5 fw-bold text-dark">₹{product.price}</span>
                                                <button className="btn btn-sunpower btn-sm">Buy Now</button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Shop;