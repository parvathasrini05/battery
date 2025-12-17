import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { FaFilter, FaShoppingCart, FaCar, FaMotorcycle, FaTruck, FaHome, FaTools, FaTimes } from 'react-icons/fa';

const Shop = () => {
  const [items, setItems] = useState([]);
  const [view, setView] = useState('products');
  const [showFilters, setShowFilters] = useState(false); // State to toggle filter visibility
  
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [selectedVolts, setSelectedVolts] = useState([]);
  const [loading, setLoading] = useState(true);

  const vehicleTypes = ["Two Wheeler", "Car", "Auto", "Heavy Vehicle", "Inverter"];
  const voltTypes = ["12V", "24V", "48V", "72V"];
  const accessoryTypes = ["Distilled Water", "Stand", "Clamps"];

  useEffect(() => {
    fetchData();
  }, [view, selectedCategories, selectedVolts]);

  const fetchData = async () => {
    setLoading(true);
    try {
      let url = view === 'products' 
        ? 'http://localhost:30008/api/products' 
        : 'http://localhost:30008/api/accessories';
      
      const response = await axios.get(url, { 
        params: { 
          categories: selectedCategories.join(','), 
          volts: selectedVolts.join(',') 
        } 
      });
      setItems(response.data);
    } catch (err) {
      console.error("Error fetching shop data:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleCheck = (list, setList, value) => {
    if (list.includes(value)) {
      setList(list.filter(item => item !== value));
    } else {
      setList([...list, value]);
    }
  };

  return (
    <div className="container-fluid py-5 bg-light position-relative">
      <div className="container">
        
        {/* Top Control Bar */}
        <div className="d-flex justify-content-between align-items-center mb-4 bg-white p-3 rounded-4 shadow-sm">
          <div className="btn-group shadow-sm">
            <button 
              className={`btn ${view === 'products' ? 'btn-dark' : 'btn-outline-dark'}`}
              onClick={() => { setView('products'); setSelectedCategories([]); setSelectedVolts([]); }}
            >Batteries</button>
            <button 
              className={`btn ${view === 'accessories' ? 'btn-dark' : 'btn-outline-dark'}`}
              onClick={() => { setView('accessories'); setSelectedCategories([]); setSelectedVolts([]); }}
            >Accessories</button>
          </div>

          {/* THE TOGGLE BUTTON */}
          <button 
            className="btn btn-sunpower fw-bold d-flex align-items-center gap-2 px-4 shadow-sm"
            onClick={() => setShowFilters(!showFilters)}
          >
            {showFilters ? <><FaTimes/> Close Filters</> : <><FaFilter/> Filter Products</>}
          </button>
        </div>

        <div className="row">
          {/* COLLAPSIBLE SIDEBAR */}
          {showFilters && (
            <div className="col-lg-3 mb-4 animate__animated animate__fadeInLeft">
              <div className="card shadow border-0 rounded-4 p-4 sticky-top" style={{ top: '100px', borderLeft: '5px solid var(--sunpower-gold)' }}>
                <h5 className="fw-bold mb-4">Refine Search</h5>
                
                {view === 'products' ? (
                  <>
                    <p className="fw-bold small mb-3 text-uppercase text-muted border-bottom pb-1">Vehicle Category</p>
                    {vehicleTypes.map(type => (
                      <div className="form-check mb-2" key={type}>
                        <input className="form-check-input" type="checkbox" checked={selectedCategories.includes(type)} onChange={() => handleCheck(selectedCategories, setSelectedCategories, type)} />
                        <label className="form-check-label small">{type}</label>
                      </div>
                    ))}

                    <p className="fw-bold small mt-4 mb-3 text-uppercase text-muted border-bottom pb-1">Battery Voltage</p>
                    {voltTypes.map(volt => (
                      <div className="form-check mb-2" key={volt}>
                        <input className="form-check-input" type="checkbox" checked={selectedVolts.includes(volt)} onChange={() => handleCheck(selectedVolts, setSelectedVolts, volt)} />
                        <label className="form-check-label small">{volt}</label>
                      </div>
                    ))}
                  </>
                ) : (
                  <>
                    <p className="fw-bold small mb-3 text-uppercase text-muted border-bottom pb-1">Accessory Items</p>
                    {accessoryTypes.map(acc => (
                      <div className="form-check mb-2" key={acc}>
                        <input className="form-check-input" type="checkbox" checked={selectedCategories.includes(acc)} onChange={() => handleCheck(selectedCategories, setSelectedCategories, acc)} />
                        <label className="form-check-label small">{acc}</label>
                      </div>
                    ))}
                  </>
                )}

                <button className="btn btn-link btn-sm text-danger fw-bold mt-3 p-0" onClick={() => { setSelectedCategories([]); setSelectedVolts([]); }}>Reset All</button>
              </div>
            </div>
          )}

          {/* Product Grid - Width adjusts if filters are shown */}
          <div className={showFilters ? "col-lg-9" : "col-lg-12"}>
            <div className="row g-4">
              {loading ? (
                <div className="text-center w-100 py-5"><div className="spinner-border text-warning"></div></div>
              ) : (
                items.map(item => (
                  <div className={showFilters ? "col-md-6 col-xl-4" : "col-md-4 col-xl-3"} key={item.id}>
                     {/* ... Card Content Same As Previous ... */}
                     <div className="card h-100 border-0 shadow-sm rounded-4 hover-lift">
                        <div className="bg-light p-4 text-center rounded-top-4">
                           {item.category === 'Car' ? <FaCar size={50} className="text-warning opacity-50"/> : <FaTools size={50} className="text-warning opacity-50"/>}
                        </div>
                        <div className="card-body p-4">
                           <h5 className="fw-bold">{item.name}</h5>
                           <p className="small text-muted mb-3">{item.volt || item.category}</p>
                           <div className="d-flex justify-content-between">
                              <span className="fw-bold fs-5">₹{item.price}</span>
                              <button className="btn btn-sunpower btn-sm rounded-circle"><FaShoppingCart/></button>
                           </div>
                        </div>
                     </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Shop;