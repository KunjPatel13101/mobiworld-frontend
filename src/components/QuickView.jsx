import React from "react";
import "../css/QuickView.css";
import { FaTimes, FaStar } from "react-icons/fa";

function QuickView({ product, closeModal, addToCart }) {
  if (!product) return null;

  return (
    <div className="quickview-overlay">
      <div className="quickview-box">

        <button
          className="quick-close"
          onClick={closeModal}
        >
          <FaTimes />
        </button>

        <div className="quickview-content">

          <div className="quickview-image">
            <img
              src={product.image}
              alt={product.name}
            />
          </div>

          <div className="quickview-details">
            <h2>{product.name}</h2>

            <div className="quick-rating">
              <FaStar />
              <FaStar />
              <FaStar />
              <FaStar />
              <FaStar />
            </div>

            <h3>{product.price}</h3>

            <p>
              Premium smartphone with powerful
              performance, stunning camera and
              long-lasting battery.
            </p>

            <button
              onClick={() => {
                addToCart(product);
                closeModal();
              }}
            >
              Add To Cart
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}

export default QuickView;