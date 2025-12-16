import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { FaFilter, FaShoppingCart, FaBatteryFull, FaTools } from 'react-icons/fa';

const Shop = () => {
  const [items, setItems] = useState([]);
  const [view, setView] = useState('products'); // 'products' or 'accessories'
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, [view]);

  const fetchData = async () => {
    setLoading(true);
    try {
      // Switches between your Product and Accessory endpoints
      const endpoint = view === 'products' 
        ? 'http://localhost:30008/api/products' 
        : 'http://localhost:30008/api/accessories';
      
      const response = await axios.get(endpoint);
      setItems(response.data);
    } catch (err) {
      console.error("Error fetching data:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container-fluid py-5 bg-light" style={{ minHeight: '100vh' }}>
      <div className="container">
        <div className="row">
          
          {/* Sidebar Filters */}
          <div className="col-lg-3 mb-4">
            <div className="card shadow-sm border-0 rounded-4 p-4 sticky-top" style={{ top: '100px' }}>
              <h5 className="fw-bold mb-4"><FaFilter className="me-2 text-warning"/> Categories</h5>
              
              <div className="list-group list-group-flush">
                <button 
                  onClick={() => setView('products')}
                  className={`list-group-item list-group-item-action border-0 rounded-3 mb-2 ${view === 'products' ? 'bg-warning fw-bold' : ''}`}
                >
                  <FaBatteryFull className="me-2"/> Lithium Batteries
                </button>
                <button 
                  onClick={() => setView('accessories')}
                  className={`list-group-item list-group-item-action border-0 rounded-3 ${view === 'accessories' ? 'bg-warning fw-bold' : ''}`}
                >
                  <FaTools className="me-2"/> Accessories & Care
                </button>
              </div>

              <hr className="my-4"/>
              
              <div className="small text-muted">
                <p className="fw-bold text-dark mb-2">Battery Specs</p>
                <div className="form-check mb-2">
                  <input className="form-check-input" type="checkbox" id="v12" />
                  <label className="form-check-label" htmlFor="v12">12V High Crank</label>
                </div>
                <div className="form-check mb-2">
                  <input className="form-check-input" type="checkbox" id="v48" />
                  <label className="form-check-label" htmlFor="v48">48V Inverter Series</label>
                </div>
              </div>
            </div>
          </div>

          {/* Product/Accessory Display Grid */}
          <div className="col-lg-9">
            <div className="d-flex justify-content-between align-items-center mb-4">
              <h2 className="fw-bold m-0 text-dark">
                {view === 'products' ? 'Premium Batteries' : 'Maintenance & Gear'}
              </h2>
              <span className="badge bg-dark px-3 py-2 rounded-pill">{items.length} Items found</span>
            </div>

            {loading ? (
              <div className="text-center py-5">
                <div className="spinner-border text-warning" role="status"></div>
                <p className="mt-2">Connecting to SunPower Vault...</p>
              </div>
            ) : (
              <div className="row g-4">
                {items.map((item) => (
                  <div className="col-md-6 col-xl-4" key={item.id}>
                    <div className="card h-100 border-0 shadow-sm rounded-4 hover-lift">
                      <div className="position-relative">
                        <div className="bg-secondary bg-opacity-10 p-5 text-center rounded-top-4">
                           {/* Icon changes based on type */}
                           {view === 'products' ? <FaBatteryFull size={60} className="text-warning opacity-75"/> : <FaTools size={60} className="text-warning opacity-75"/>}
                        </div>
                        <span className="position-absolute top-0 end-0 m-3 badge bg-warning text-dark">New Gen</span>
                      </div>
                      
                      <div className="card-body p-4">
                        <h5 className="fw-bold text-truncate mb-1">{item.name}</h5>
                        <p className="text-muted small mb-3">
                            {view === 'products' ? `${item.capacity}Ah | ${item.type}` : item.category}
                        </p>
                        
                        <div className="d-flex justify-content-between align-items-center mt-auto">
                          <div>
                            <span className="text-muted small d-block text-decoration-line-through">₹{item.price + 500}</span>
                            <span className="fs-4 fw-bold text-dark">₹{item.price}</span>
                          </div>
                          <button className="btn btn-dark rounded-circle p-3 d-flex align-items-center justify-content-center shadow" style={{width: '50px', height: '50px'}}>
                            <FaShoppingCart />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
            
            {/* If no items are found in the database */}
            {!loading && items.length === 0 && (
                <div className="text-center py-5 bg-white rounded-4 shadow-sm mt-4">
                    <p className="text-muted">No items currently available in this category.</p>
                </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
};

export default Shop;