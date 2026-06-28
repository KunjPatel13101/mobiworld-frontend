import React from "react";
import "../css/Brands.css";
import { useNavigate } from "react-router-dom";
import { FaApple } from "react-icons/fa";
import {
  SiSamsung,
  SiOneplus,
  SiVivo,
  SiOppo,
  SiXiaomi
} from "react-icons/si";

function Brands() {
  const navigate = useNavigate();

  const brands = [
    { name: "Apple", icon: <FaApple /> },
    { name: "Samsung", icon: <SiSamsung /> },
    { name: "OnePlus", icon: <SiOneplus /> },
    { name: "Vivo", icon: <SiVivo /> },
    { name: "Oppo", icon: <SiOppo /> },
    { name: "Xiaomi", icon: <SiXiaomi /> },
  ];

  const handleBrandClick = (brandName) => {
    navigate(`/products?brand=${brandName}`);
  };

  return (
    <section className="brands">
      <div className="brands-header">
        <h2>Shop By Brands</h2>
        <p>Choose your favorite premium smartphone brand</p>
      </div>

      <div className="brands-container">
        {brands.map((brand, index) => (
          <div
            className="brand-card"
            key={index}
            onClick={() => handleBrandClick(brand.name)}
          >
            <div className="brand-icon">{brand.icon}</div>
            <h3>{brand.name}</h3>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Brands;