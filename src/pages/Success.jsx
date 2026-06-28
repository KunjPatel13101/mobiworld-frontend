import React from "react";
import "../css/Success.css";
import { FaCheckCircle } from "react-icons/fa";
import { Link } from "react-router-dom";

function Success() {
  // Get latest order
  const orders =
    JSON.parse(localStorage.getItem("mobiworld_orders")) || [];

  const latestOrder = orders[orders.length - 1];

  return (
    <section className="success-page">
      <div className="success-card">
        <FaCheckCircle className="success-icon" />

        <h2>Order Placed Successfully!</h2>

        <p>
          Thank you for shopping with <strong>Mobi World</strong>.
          Your order has been confirmed.
        </p>

        <div className="order-details">
          <p>
            <strong>Order ID:</strong>{" "}
            {latestOrder ? latestOrder.id : "N/A"}
          </p>

          <p>
            <strong>Estimated Delivery:</strong> 3 - 5 Days
          </p>
        </div>

        <Link to="/orders" className="continue-btn">
          Track Order
        </Link>
      </div>
    </section>
  );
}

export default Success;