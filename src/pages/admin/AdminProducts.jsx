import React, {
  useState,
  useEffect,
} from "react";
import { useNavigate } from "react-router-dom";
import AdminSidebar from "../../components/admin/AdminSidebar";
import "../../css/Admin.css";
import axios from "axios";
import BASE_URL from "../../config/api";
import { toast } from "react-toastify";

function AdminProducts() {
  const navigate = useNavigate();

  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");

  // Fetch Products
  const fetchProducts = async () => {
    try {
      const response = await axios.get(
        `${BASE_URL}/api/products`
      );

      if (response.data.success) {
        setProducts(response.data.products);
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // Delete Product
  const deleteProduct = async (id) => {
    try {
      const response = await axios.delete(
        `${BASE_URL}/api/products/${id}`
      );

      if (response.data.success) {
        toast.success(
          "Product Deleted Successfully"
        );

        fetchProducts();
      }
    } catch (error) {
      toast.error(
        error.response?.data?.message
      );
    }
  };

  // Increase Stock
  const increaseStock = async (
    product
  ) => {
    try {
      await axios.put(
        `${BASE_URL}/api/products/${product._id}`,
        {
          stock:
            Number(product.stock) + 1,
        }
      );

      fetchProducts();
    } catch (error) {
      console.log(error);
    }
  };

  // Decrease Stock
  const decreaseStock = async (
    product
  ) => {
    if (product.stock <= 0) return;

    try {
      await axios.put(
        `${BASE_URL}/api/products/${product._id}`,
        {
          stock:
            Number(product.stock) - 1,
        }
      );

      fetchProducts();
    } catch (error) {
      console.log(error);
    }
  };

  // Edit Product
  const editProduct = (id) => {
    navigate(
      `/mobiworld-secure-admin-2026/edit-product/${id}`
    );
  };

  // Search Filter
  const filteredProducts =
    products.filter((product) =>
      product.name
        .toLowerCase()
        .includes(search.toLowerCase())
    );

  return (
    <section className="admin-panel">
      <AdminSidebar />

      <div className="admin-content">
        <div className="admin-top">
          <h1>
            All Products (
            {filteredProducts.length})
          </h1>

          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) =>
              setSearch(
                e.target.value
              )
            }
            className="admin-search"
          />
        </div>

        <div className="admin-products">
          {filteredProducts.length >
          0 ? (
            filteredProducts.map(
              (product) => (
                <div
                  className="admin-product-card"
                  key={product._id}
                >
                  <img
                    src={product.image}
                    alt={product.name}
                  />

                  <h3>
                    {product.name}
                  </h3>

                  <p>
                    Brand:{" "}
                    {product.brand}
                  </p>

                  <p>
                    ₹{product.price}
                  </p>

                  <p>
                    Discount:{" "}
                    {product.discount}
                  </p>

                  <p
                    className={
                      product.stock > 0
                        ? "stock-green"
                        : "stock-red"
                    }
                  >
                    Stock:{" "}
                    {product.stock}
                  </p>

                  {/* Stock Controls */}
                  <div className="stock-controls">
                    <button
                      onClick={() =>
                        decreaseStock(
                          product
                        )
                      }
                    >
                      -
                    </button>

                    <button
                      onClick={() =>
                        increaseStock(
                          product
                        )
                      }
                    >
                      +
                    </button>
                  </div>

                  {/* Buttons */}
                  <div className="admin-btns">
                    <button
                      onClick={() =>
                        editProduct(
                          product._id
                        )
                      }
                    >
                      Edit
                    </button>

                    <button
                      className="delete-btn"
                      onClick={() =>
                        deleteProduct(
                          product._id
                        )
                      }
                    >
                      Delete
                    </button>
                  </div>
                </div>
              )
            )
          ) : (
            <h2>No Products Found</h2>
          )}
        </div>
      </div>
    </section>
  );
}

export default AdminProducts;