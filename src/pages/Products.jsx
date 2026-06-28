import React, {
  useState,
  useContext,
  useEffect,
} from "react";
import "../css/Products.css";
import {
  FaHeart,
  FaStar,
  FaArrowUp,
} from "react-icons/fa";
import {
  Link,
  useSearchParams,
} from "react-router-dom";
import { CartContext } from "../context/CartContext";
import { WishlistContext } from "../context/WishlistContext";
import Navbar from "../components/Navbar";
import QuickView from "../components/QuickView";
import axios from "axios";
import BASE_URL from "../config/api";

function Products() {
  const { addToCart, buyNow } =
    useContext(CartContext);

  const {
    addToWishlist,
    removeFromWishlist,
    isInWishlist,
  } = useContext(WishlistContext);

  const [searchParams] = useSearchParams();

  const brandFromURL =
    searchParams.get("brand") || "All";

  const [allProducts, setAllProducts] =
    useState([]);

  const [search, setSearch] = useState("");

  const [filterBrand, setFilterBrand] =
    useState(brandFromURL);

  const [showSuggestions, setShowSuggestions] =
    useState(false);

  const [sortOption, setSortOption] =
    useState("default");

  const [selectedProduct, setSelectedProduct] =
    useState(null);

  const [showTop, setShowTop] =
    useState(false);

  // Price Cleaner
  const productPriceCleaner = (
    price
  ) => {
    return String(price).replace(
      /[^0-9]/g,
      ""
    );
  };

  // Fetch Products
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios.get(
          `${BASE_URL}/api/products`
        );

        if (response.data.success) {
          setAllProducts(
            response.data.products
          );
        }
      } catch (error) {
        console.log(
          "Product Fetch Error:",
          error
        );
      }
    };

    fetchProducts();
  }, []);

  // Scroll Button
  useEffect(() => {
    const handleScroll = () => {
      setShowTop(window.scrollY > 400);
    };

    window.addEventListener(
      "scroll",
      handleScroll
    );

    return () =>
      window.removeEventListener(
        "scroll",
        handleScroll
      );
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // Suggestions
  const suggestions =
    allProducts.filter((product) =>
      product.name
        .toLowerCase()
        .includes(search.toLowerCase())
    );

  // Filter + Sort
  const filteredProducts =
    allProducts
      .filter((product) => {
        const matchesSearch =
          product.name
            .toLowerCase()
            .includes(
              search.toLowerCase()
            );

        const matchesBrand =
          filterBrand === "All" ||
          product.brand ===
            filterBrand;

        return (
          matchesSearch &&
          matchesBrand
        );
      })
      .sort((a, b) => {
        const priceA = Number(
          productPriceCleaner(a.price)
        );

        const priceB = Number(
          productPriceCleaner(b.price)
        );

        if (
          sortOption === "low-high"
        )
          return priceA - priceB;

        if (
          sortOption === "high-low"
        )
          return priceB - priceA;

        if (sortOption === "a-z")
          return a.name.localeCompare(
            b.name
          );

        if (sortOption === "z-a")
          return b.name.localeCompare(
            a.name
          );

        return 0;
      });

  return (
    <>
      <Navbar />

      {selectedProduct && (
        <QuickView
          product={selectedProduct}
          closeModal={() =>
            setSelectedProduct(null)
          }
          addToCart={addToCart}
          buyNow={buyNow}
        />
      )}

      <section className="products-page">
        <div className="products-top">
          <h2>All Products</h2>

          {/* Search */}
          <div className="search-box">
            <input
              type="text"
              placeholder="Search mobiles..."
              value={search}
              onChange={(e) => {
                setSearch(
                  e.target.value
                );
                setShowSuggestions(
                  true
                );
              }}
            />

            {showSuggestions &&
              search && (
                <div className="suggestions-box">
                  {suggestions
                    .slice(0, 5)
                    .map(
                      (product) => (
                        <p
                          key={
                            product._id
                          }
                          onClick={() => {
                            setSearch(
                              product.name
                            );
                            setShowSuggestions(
                              false
                            );
                          }}
                        >
                          {
                            product.name
                          }
                        </p>
                      )
                    )}
                </div>
              )}
          </div>

          {/* Brand Filter */}
          <select
            value={filterBrand}
            onChange={(e) =>
              setFilterBrand(
                e.target.value
              )
            }
          >
            <option>All</option>
            <option>Apple</option>
            <option>Samsung</option>
            <option>Google</option>
            <option>OnePlus</option>
            <option>Vivo</option>
            <option>Oppo</option>
            <option>Xiaomi</option>
          </select>

          {/* Sort */}
          <select
            value={sortOption}
            onChange={(e) =>
              setSortOption(
                e.target.value
              )
            }
          >
            <option value="default">
              Sort By
            </option>

            <option value="low-high">
              Price Low To High
            </option>

            <option value="high-low">
              Price High To Low
            </option>

            <option value="a-z">
              Name A-Z
            </option>

            <option value="z-a">
              Name Z-A
            </option>
          </select>
        </div>

        {/* Products */}
        <div className="products-grid">
          {filteredProducts.map(
            (product) => (
              <div
                className="product-card"
                key={product._id}
              >
                <div className="discount-badge">
                  {product.discount}
                </div>

                {/* Wishlist */}
                <div
                  className={`wishlist-icon ${
                    isInWishlist(
                      product._id
                    )
                      ? "active"
                      : ""
                  }`}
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
                </div>

                {/* Product Image */}
                <Link
                  to={`/products/${product._id}`}
                  className="product-image"
                >
                  <img
                    src={product.image}
                    alt={product.name}
                  />
                </Link>

                {/* Product Name */}
                <Link
                  to={`/products/${product._id}`}
                  className="product-link"
                >
                  <h3>
                    {product.name}
                  </h3>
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
                <p className="price">
                  ₹{product.price}
                </p>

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

                {/* Buy Now */}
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

                {/* Quick View */}
                <button
                  className="quick-view-btn"
                  onClick={() =>
                    setSelectedProduct(
                      product
                    )
                  }
                >
                  Quick View
                </button>
              </div>
            )
          )}
        </div>

        {/* Back To Top */}
        {showTop && (
          <button
            className="back-top-btn"
            onClick={scrollToTop}
          >
            <FaArrowUp />
          </button>
        )}
      </section>
    </>
  );
}

export default Products;