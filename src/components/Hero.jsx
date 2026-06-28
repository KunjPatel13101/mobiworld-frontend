import React from "react";
import "../css/Hero.css";
// import heroImg from "../assets/hero.png";
import { FaShieldAlt, FaTruck, FaStar } from "react-icons/fa";

function Hero() {
  return (
    <section className="hero">

      <div className="hero-left">

        <span className="offer-badge">🔥 Limited Edition 2026</span>

        <h1>
          Upgrade Your <br />
          <span>Smart Life</span> Today
        </h1>

        <p>
          Discover premium smartphones from Apple, Samsung, and OnePlus
          with exclusive deals, top performance, and trusted warranty only at
          <strong> Mobi World.</strong>
        </p>

        <div className="hero-buttons">
          <button className="shop-btn">Shop Now</button>
          <button className="explore-btn">Explore Deals</button>
        </div>

        <div className="hero-stats">
          <div className="stat-card">
            <h3>10K+</h3>
            <p>Happy Customers</p>
          </div>

          <div className="stat-card">
            <h3>50+</h3>
            <p>Top Brands</p>
          </div>

          <div className="stat-card">
            <h3>500+</h3>
            <p>Products</p>
          </div>
        </div>

        <div className="trust-badges">
          <div><FaShieldAlt /> 100% Genuine</div>
          <div><FaTruck /> Fast Delivery</div>
          <div><FaStar /> Premium Quality</div>
        </div>

      </div>

      <div className="hero-right">

        {/* <img src={heroImg} alt="Mobiles" /> */}

      </div>

    </section>
  );
}

export default Hero;