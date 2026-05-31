import React, { useState, useEffect } from 'react';
import './Gallery.css';

import img1 from '../assets/mug1.jpeg';
import img2 from '../assets/mug2.jpeg';
import img3 from '../assets/mug3.jpeg';
import img4 from '../assets/mug4.jpeg';
import img5 from '../assets/mug5.jpeg';
import img6 from '../assets/mug6.jpeg';
import img7 from '../assets/mug7.jpeg';
import img8 from '../assets/mug8.jpeg';
import img9 from '../assets/mug9.jpeg';
import img10 from '../assets/mug10.jpeg';
import img11 from '../assets/mug11.jpeg';

const Gallery = () => {
  const products = [
    { id: 1, name: 'Lavender Mist', price: 15.00, img: img1, desc: 'A soothing lavender ceramic mug, perfect for your morning tea.' },
    { id: 2, name: 'Matcha Mood', price: 18.50, img: img2, desc: 'Artistic floral patterns designed for elegance and style.' },
    { id: 3, name: 'Violet Swirl', price: 12.99, img: img3, desc: 'Unique hand-painted swirls that make every sip special.' },
    { id: 4, name: 'Morning Pink', price: 11.00, img: img4, desc: 'A classic pink mug to start your day with a smile.' },
    { id: 5, name: 'Dreamy Grape', price: 16.00, img: img5, desc: 'Deep grape color ceramic for those who love bold aesthetics.' },
    { id: 6, name: 'Soft Blossom', price: 13.50, img: img6, desc: 'Delicate pink shades inspired by spring blossoms.' },
    { id: 7, name: 'Orchid Sky', price: 14.00, img: img7, desc: 'Bright orchid art that brings energy to your desk.' },
    { id: 8, name: 'Pastel Charm', price: 10.50, img: img8, desc: 'Chic pastel mug with a minimalist and modern touch.' },
    { id: 9, name: 'Magenta Sunset', price: 19.00, img: img9, desc: 'Rich magenta tones that capture the beauty of a sunset.' },
    { id: 10, name: 'Neon Purple', price: 13.00, img: img10, desc: 'Modern neon purple design for a vibrant coffee break.' },
    { id: 11, name: 'Pink Glow', price: 14.99, img: img11, desc: 'Soft pink artwork that glows with elegance.' }
  ];

  const [cart, setCart] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);

  useEffect(() => {
    const stored = localStorage.getItem("mugArtCart");
    if (stored) {
      setCart(JSON.parse(stored));
    }
  }, []);

  const addItemToCart = (name, price) => {
    let updatedCart = [...cart];
    let existingItem = updatedCart.find(item => item.name === name);
    if (existingItem) {
      existingItem.qty += 1;
    } else {
      updatedCart.push({ name: name, price: price, qty: 1 });
    }
    setCart(updatedCart);
    localStorage.setItem("mugArtCart", JSON.stringify(updatedCart));
    setSelectedProduct(null);
  };

  const clearCart = () => {
    setCart([]);
    localStorage.removeItem("mugArtCart");
  };

  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
  const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);

  return (
    <div className="gallery-page-wrapper">
      <nav className="navbar navbar-expand-lg navbar-light sticky-top shadow-sm custom-navbar">
        <div className="container">
          <a className="navbar-brand custom-logo" href="/">
            <span className="text-purple">MUG</span><span className="text-pink">ART</span>
          </a>
          <div className="ms-auto d-flex align-items-center">
            <a href="/" className="nav-link text-decoration-none">Home</a>
            <a href="/about" className="nav-link text-decoration-none">About Us</a>
            <a href="/collections" className="nav-link text-decoration-none">Collections</a>
            <a href="/contact" className="nav-link text-decoration-none">Contact Us</a>
            <a href="#calculator-section" className="nav-link text-decoration-none ms-3 me-2 position-relative text-pink">
              🛒 <span id="cartBadge" className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-pink">{totalQty}</span>
            </a>
          </div>
        </div>
      </nav>

      <div className="container my-5 py-4 text-center">
        <h2 className="display-4 fw-bold text-purple">Our Masterpieces</h2>
        <p className="text-muted">Select your favorite mugs to calculate total cost</p>
      </div>

      <main className="container mb-5">
        <div className="row row-cols-1 row-cols-md-3 g-5">
          {products.map(product => (
            <div className="col" key={product.id}>
              <div className="card h-100 product-card shadow-sm" onClick={() => setSelectedProduct(product)} style={{ cursor: 'pointer' }}>
                <img src={product.img} className="card-img-top" alt={product.name} />
                <div className="card-body text-center">
                  <h5 className="fw-bold">{product.name}</h5>
                  <p className="text-muted">${product.price.toFixed(2)}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>

      <section className="calculation-section py-5" id="calculator-section">
        <div className="container">
          <div className="row g-5">
            <div className="col-md-6">
              <div className="calc-box shadow-sm p-4 h-100">
                <h3 className="text-purple fw-bold mb-4">Items Total Cost</h3>
                <div id="priceFieldsContainer">
                  {[0, 1, 2].map((index) => {
                    const item = cart[index];
                    return (
                      <div className="mb-3" id={`field${index + 1}`} key={index} style={{ display: item ? 'block' : 'none' }}>
                        <label className="form-label fw-bold">Mug {index + 1} Price ($)</label>
                        <input type="text" id={`price${index + 1}`} className="form-control" value={item ? (item.price * item.qty).toFixed(2) : ''} readOnly />
                      </div>
                    );
                  })}
                </div>
                <div className="mt-4 pt-2 border-top">
                  <label className="form-label fw-bold text-pink fs-5">Total Order Cost ($)</label>
                  <input type="text" id="totalOutput" className="form-control form-control-lg bg-light fw-bold text-center" readOnly value={totalPrice.toFixed(2)} />
                </div>
                <button onClick={clearCart} className="btn btn-outline-secondary btn-sm w-100 mt-3">Reset All</button>
              </div>
            </div>

            <div className="col-md-6">
              <div className="calc-box shadow-sm p-4 h-100">
                <h3 className="text-purple fw-bold mb-4">Product Order List</h3>
                <div className="table-responsive">
                  <table id="productTable" className="table table-bordered bg-white text-center">
                    <thead className="table-light">
                      <tr>
                        <th>Product Name</th>
                        <th>Quantity</th>
                      </tr>
                    </thead>
                    <tbody>
                      {cart.map((item, index) => (
                        <tr key={index}>
                          <td>{item.name}</td>
                          <td>{item.qty}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <div className="mt-3 px-2">
                  <span className="fw-bold">Total Quantity Count:</span>
                  <span id="totalQtyLabel" className="fw-bold text-purple ms-2">{totalQty}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {selectedProduct && (
        <div className="modal d-block" tabIndex="-1" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog modal-dialog-centered modal-lg">
            <div className="modal-content">
              <div className="modal-body p-5">
                <div className="row align-items-center">
                  <div className="col-md-6">
                    <img src={selectedProduct.img} className="img-fluid rounded shadow" alt={selectedProduct.name} />
                  </div>
                  <div className="col-md-6">
                    <h2 className="text-purple fw-bold">{selectedProduct.name}</h2>
                    <h3 className="text-pink my-3">${selectedProduct.price.toFixed(2)}</h3>
                    <p className="lead">{selectedProduct.desc}</p>
                    <button className="btn btn-pink w-100 mt-4" onClick={() => addItemToCart(selectedProduct.name, selectedProduct.price)}>Order Now</button>
                    <button className="btn btn-outline-secondary w-100 mt-2" onClick={() => setSelectedProduct(null)}>Close</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Gallery;