import React, {
  useContext,
  useEffect,
  useState,
} from "react";
import { useParams, Link } from "react-router-dom";
import "../css/ProductDetails.css";
import { CartContext } from "../context/CartContext";
import { WishlistContext } from "../context/WishlistContext";
import { FaHeart, FaStar } from "react-icons/fa";
import Navbar from "../components/Navbar";
import RecentlyViewed from "../components/RecentlyViewed";
import axios from "axios";
import BASE_URL from "../config/api";

function ProductDetails() {
  const { id } = useParams();

  const { addToCart, buyNow } =
    useContext(CartContext);

  const {
    addToWishlist,
    removeFromWishlist,
    isInWishlist,
  } = useContext(WishlistContext);

  const [allProducts, setAllProducts] =
    useState([]);

  const [product, setProduct] =
    useState(null);

  // Fetch Products
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios.get(
          `${BASE_URL}/api/products`
        );

        if (response.data.success) {
          const products =
            response.data.products;

          setAllProducts(products);

          const foundProduct =
            products.find(
              (item) => item._id === id
            );

          setProduct(foundProduct);
        }
      } catch (error) {
        console.log(error);
      }
    };

    fetchProducts();
  }, [id]);

  // Recently Viewed
  useEffect(() => {
    if (product) {
      let viewed =
        JSON.parse(
          localStorage.getItem(
            "recently_viewed"
          )
        ) || [];

      viewed = viewed.filter(
        (item) =>
          item._id !== product._id
      );

      viewed.unshift(product);

      if (viewed.length > 6) {
        viewed.pop();
      }

      localStorage.setItem(
        "recently_viewed",
        JSON.stringify(viewed)
      );
    }
  }, [product]);

  if (!product) {
    return <h2>Product Not Found</h2>;
  }

  const relatedProducts =
    allProducts.filter(
      (item) =>
        item.brand === product.brand &&
        item._id !== product._id
    );

  return (
    <>
      <Navbar />

      <section className="product-details">
        <div className="details-container">

          {/* Product Image */}
          <div className="details-image">
            <img
              src={product.image}
              alt={product.name}
            />
          </div>

          {/* Product Info */}
          <div className="details-content">
            <h2>{product.name}</h2>

            <div className="rating">
              <FaStar />
              <FaStar />
              <FaStar />
              <FaStar />
              <FaStar />
            </div>

            <p className="price">
              ₹{product.price}
            </p>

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

            <p className="description">
              Experience premium
              performance, stunning
              camera quality, powerful
              battery life and flagship
              technology.
            </p>

            <div className="details-buttons">
              <button
                disabled={
                  product.stock === 0
                }
                onClick={() =>
                  addToCart(product)
                }
              >
                {product.stock === 0
                  ? "Out Of Stock"
                  : "Add To Cart"}
              </button>

              <button
                className="buy-now-btn"
                disabled={
                  product.stock === 0
                }
                onClick={() =>
                  buyNow(product)
                }
              >
                Buy Now
              </button>

              <button
                className="wishlist-btn"
                onClick={() =>
                  isInWishlist(
                    product._id
                  )
                    ? removeFromWishlist(
                        product._id
                      )
                    : addToWishlist(
                        product
                      )
                }
              >
                <FaHeart />
              </button>
            </div>
          </div>
        </div>

        {/* Related Products */}
        <div className="related-products">
          <h2>Related Products</h2>

          <div className="related-grid">
            {relatedProducts
              .slice(0, 4)
              .map((item) => (
                <div
                  className="related-card"
                  key={item._id}
                >
                  <Link
                    to={`/products/${item._id}`}
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                    />
                  </Link>

                  <h3>{item.name}</h3>

                  <p>₹{item.price}</p>

                  <button
                    onClick={() =>
                      buyNow(item)
                    }
                  >
                    Buy Now
                  </button>
                </div>
              ))}
          </div>
        </div>

        {/* Recently Viewed */}
        <RecentlyViewed />
      </section>
    </>
  );
}

export default ProductDetails;