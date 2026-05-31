import React from 'react';
import './Home.css';

const Contact = () => {
  return (
    <div className="contact-page-wrapper">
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

      <section className="contact-section" style={{ minHeight: '75vh', display: 'flex', alignItems: 'center' }}>
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-md-8 col-lg-6">
              <div className="contact-form-container shadow">
                <h2 className="text-center fw-bold text-purple mb-4">Get In Touch</h2>
                <form onSubmit={(e) => e.preventDefault()}>
                  <div className="mb-3">
                    <label className="form-label fw-bold">Full Name</label>
                    <input type="text" className="form-control form-control-lg rounded-3" required />
                  </div>
                  <div className="mb-3">
                    <label className="form-label fw-bold">Email Address</label>
                    <input type="email" className="form-control form-control-lg rounded-3" required />
                  </div>
                  <div className="mb-4">
                    <label className="form-label fw-bold">Your Message</label>
                    <textarea className="form-control form-control-lg rounded-3" rows="4" required></textarea>
                  </div>
                  <button type="submit" className="btn btn-pink w-100 btn-lg rounded-pill shadow-sm">Send Message</button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer>
        <div className="container">
          <p className="mb-2 fw-bold text-white">&copy; 2026 MUG ART. All Rights Reserved.</p>
          <p className="small mb-0 text-muted">Designed with passion for unique coffee lovers.</p>
        </div>
      </footer>
    </div>
  );
};

export default Contact;