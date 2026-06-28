import React, { useContext } from "react";
import "../css/FeaturedProducts.css";
import { FaHeart, FaStar } from "react-icons/fa";
import { Link } from "react-router-dom";
import { CartContext } from "../context/CartContext";
import { WishlistContext } from "../context/WishlistContext";

import phone1 from "../assets/1.jpg";
import phone2 from "../assets/2.jpg";
import phone3 from "../assets/3.jpg";
import phone4 from "../assets/4.jpg";
import phone5 from "../assets/5.jpg";
import phone6 from "../assets/6.jpg";

function FeaturedProducts() {
  const { addToCart } = useContext(CartContext);

  const {
    addToWishlist,
    removeFromWishlist,
    isInWishlist,
  } = useContext(WishlistContext);

  const products = [
    {
      id: 1,
      image: phone1,
      name: "iPhone 17 Pro Max",
      price: "₹1,29,999",
      stock: 10
    },
    {
      id: 2,
      image: phone2,
      name: "Samsung S26 Ultra",
      price: "₹1,14,999",
      stock: 5
    },
    {
      id: 3,
      image: phone3,
      name: "Google Pixel 12 Pro",
      price: "₹74,999",
      stock: 0
    },
    {
      id: 4,
      image: phone4,
      name: "Samsung Fold Z5",
      price: "₹59,999",
      stock: 2
    },
    {
      id: 5,
      image: phone5,
      name: "iPad Pro",
      price: "₹64,999",
      stock: 8
    },
    {
      id: 6,
      image: phone6,
      name: "Vivo X100 Pro",
      price: "₹54,999",
      stock: 1
    }
  ];

  return (
    <section className="featured-products">
      <div className="products-header">
        <h2>Top Selling Products</h2>
        <p>Explore our top selling smartphones</p>
      </div>

      <div className="products-grid">
        {products.map((product) => (
          <div className="product-card" key={product.id}>

            {/* Wishlist */}
            <div
              className={`wishlist-icon ${
                isInWishlist(product.id) ? "active" : ""
              }`}
              onClick={() =>
                isInWishlist(product.id)
                  ? removeFromWishlist(product.id)
                  : addToWishlist(product)
              }
            >
              <FaHeart />
            </div>

            {/* Product Image */}
            <Link to={`/products/${product.id}`}>
              <img src={product.image} alt={product.name} />
            </Link>

            {/* Product Name */}
            <Link
              to={`/products/${product.id}`}
              className="product-link"
            >
              <h3>{product.name}</h3>
            </Link>

            {/* Rating */}
            <div className="rating">
              <FaStar />
              <FaStar />
              <FaStar />
              <FaStar />
              <FaStar />
            </div>

            {/* Price */}
            <p className="price">{product.price}</p>

            {/* Stock */}
            <p
              className={`stock ${
                product.stock === 0
                  ? "out"
                  : product.stock <= 2
                  ? "low"
                  : "in"
              }`}
            >
              {product.stock === 0
                ? "Out Of Stock"
                : product.stock <= 2
                ? `Only ${product.stock} Left`
                : "In Stock"}
            </p>

            {/* Add To Cart */}
            <button
              disabled={product.stock === 0}
              onClick={() => addToCart(product)}
            >
              {product.stock === 0 ? "Out Of Stock" : "Add To Cart"}
            </button>

          </div>
        ))}
      </div>
    </section>
  );
}

export default FeaturedProducts;