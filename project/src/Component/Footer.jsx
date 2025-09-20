import React from 'react';

const Footer = () => {
  return (
    <footer style={{ backgroundColor: '#f8f9fa', padding: '40px 0', marginTop: '50px' }}>
      <div className="container">
        <div className="row">
          {/* About Store */}
          <div style={{ display: "grid" }} className="col-lg-4 col-md-6 col-small-12 mb-3">
            <h5>About Our Store</h5>
            <p style={{ textAlign: 'justify', lineHeight: '1.8' }}>
              Our store is dedicated to offering the best products at the most competitive prices.  
              With fast shipping, reliable support, and a commitment to quality, we aim to give you the best shopping experience.
            </p>
          </div>

          {/* Quick Links */}
          <div style={{ display: "grid" }} className="col-lg-4 col-md-6 col-small-12 mb-3">
            <h5>Quick Links</h5>
            <ul style={{ listStyle: 'none', padding: 0, lineHeight: '2' }}>
              <li><a href="/products" style={{ textDecoration: 'none', color: '#333' }}>Products</a></li>
              <li><a href="/about" style={{ textDecoration: 'none', color: '#333' }}>About Us</a></li>
              <li><a href="/contact" style={{ textDecoration: 'none', color: '#333' }}>Contact</a></li>
              <li><a href="/faq" style={{ textDecoration: 'none', color: '#333' }}>FAQ</a></li>
            </ul>
          </div>

          {/* Contact Us */}
          <div style={{ display: "grid" }} className="col-lg-4 col-md-6 col-small-12 mb-3">
            <h5>Contact Us</h5>
            <ul style={{ listStyle: 'none', padding: 0, lineHeight: '2' }}>
              <li>Phone: +1 (555) 123-4567</li>
              <li>Email: info@shop.com</li>
              <li>Address: 123 Example Street, New York, NY</li>
            </ul>
            <div style={{ marginTop: '15px' }}>
              <a href="#" style={{ margin: '0 5px' }}>Instagram</a>
              <a href="#" style={{ margin: '0 5px' }}>Telegram</a>
              <a href="#" style={{ margin: '0 5px' }}>WhatsApp</a>
            </div>
          </div>
        </div>
        <hr />
        <p style={{ textAlign: 'center', marginTop: '20px', fontSize: '14px', color: '#777' }}>
          © {new Date().getFullYear()} All rights reserved | Your Store
        </p>
      </div>
    </footer>
  );
};

export default Footer;
