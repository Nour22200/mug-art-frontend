import React from 'react';
import './Home.css';

const About = () => {
  return (
    <div className="about-page-wrapper">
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
          </div>
        </div>
      </nav>

      <section className="features-section text-center" style={{ minHeight: '85vh', display: 'flex', alignItems: 'center' }}>
        <div className="container">
          <h2 className="display-5 fw-bold text-purple mb-5">Why Choose Our Art?</h2>
          <div className="row g-4">
            <div className="col-md-4">
              <div className="feature-box h-100 shadow-sm">
                <div className="fs-1 mb-3">🎨</div>
                <h4 className="fw-bold text-pink">Hand-Painted Art</h4>
                <p className="text-muted mb-0">Every single mug is uniquely crafted and painted by professional artists.</p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="feature-box h-100 shadow-sm">
                <div className="fs-1 mb-3">☕</div>
                <h4 className="fw-bold text-pink">Premium Ceramic</h4>
                <p className="text-muted mb-0">High-quality materials designed to keep your favorite drinks warm and cozy.</p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="feature-box h-100 shadow-sm">
                <div className="fs-1 mb-3">✨</div>
                <h4 className="fw-bold text-pink">Exclusive Designs</h4>
                <p className="text-muted mb-0">Limited edition collections that bring vibrant energy directly to your desk.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;