import React from "react";
import "../css/Footer.css";
import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaWhatsapp,
} from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-box">
          <h2>Mobi World</h2>
          <p>
            Discover premium smartphones with the best offers, trusted quality,
            and fast delivery all over India.
          </p>
        </div>

        <div className="footer-box">
          <h3>Quick Links</h3>
          <ul>
            <li>Home</li>
            <li>Products</li>
            <li>Brands</li>
            <li>Offers</li>
            <li>Contact</li>
          </ul>
        </div>

        <div className="footer-box">
          <h3>Categories</h3>
          <ul>
            <li>iPhone</li>
            <li>Samsung</li>
            <li>OnePlus</li>
            <li>Vivo</li>
            <li>Oppo</li>
          </ul>
        </div>

        <div className="footer-box">
          <h3>Contact</h3>
          <p>Email: mobiworld@gmail.com</p>
          <p>Phone: +91 9876543210</p>
          <p>Location: Gujarat, India</p>

          <div className="social-icons">
            <FaFacebookF />
            <FaInstagram />
            <FaTwitter />
            <FaWhatsapp />
          </div>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© 2026 Mobi World. All Rights Reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;