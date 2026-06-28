import React from "react";
import { Link } from "react-router-dom";
import "../css/RecentlyViewed.css";

function RecentlyViewed() {
  const viewedProducts =
    JSON.parse(
      localStorage.getItem("recently_viewed")
    ) || [];

  if (viewedProducts.length === 0) {
    return null;
  }

  return (
    <section className="recently-viewed">
      <h2>Recently Viewed</h2>

      <div className="recent-grid">
        {viewedProducts.map((product) => (
          <div
            className="recent-card"
            key={product.id}
          >
            <Link to={`/products/${product.id}`}>
              <img
                src={product.image}
                alt={product.name}
              />
            </Link>

            <h3>{product.name}</h3>

            <p>{product.price}</p>

            <Link
              to={`/products/${product.id}`}
              className="view-btn"
            >
              View Again
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}

export default RecentlyViewed;