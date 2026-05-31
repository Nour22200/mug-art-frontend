import React from 'react';
import './Home.css';

const Home = () => {
  return (
    <div className="home-page-wrapper">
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

      <header className="hero-bg d-flex align-items-center text-center text-white">
        <div className="container">
          <h1 className="display-2 fw-bold mb-3">
            <span className="text-purple">MUG</span><span className="text-pink">ART</span>
          </h1>
          <p className="lead fs-3 mb-4 text-light">Where Every Sip Tells a Beautiful Artistic Story</p>
          <a href="/collections" className="btn btn-pink btn-lg shadow">Explore Our Masterpieces</a>
        </div>
      </header>
    </div>
  );
};

export default Home;