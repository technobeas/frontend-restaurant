import React from "react";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        
        {/* Brand / About */}
        <div className="footer-section">
          <h3 className="footer-title">YourStore</h3>
          <p className="footer-text">
            A modern ecommerce experience built for simplicity, speed,
            and great user experience.
          </p>
        </div>

        {/* Contact */}
        <div className="footer-section">
          <h4 className="footer-heading">Contact Us</h4>
          <p className="footer-text">
             123 Market Street, New Delhi, India
          </p>
          <p className="footer-text">
             support@yourstore.com
          </p>
          <p className="footer-text">
             +91 98765 43210
          </p>
        </div>

        {/* Links */}
        <div className="footer-section">
          <h4 className="footer-heading">Quick Links</h4>
          <ul className="footer-links">
            <li>About</li>
            <li>Privacy Policy</li>
            <li>Terms & Conditions</li>
            <li>Help</li>
          </ul>
        </div>

      </div>

      {/* Bottom */}
      <div className="footer-bottom">
         {new Date().getFullYear()} YourStore. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
