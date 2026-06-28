import React, { useState, useEffect } from "react";
import AdminSidebar from "../../components/admin/AdminSidebar";
import "../../css/Admin.css";
import axios from "axios";
import BASE_URL from "../../config/api";
import { toast } from "react-toastify";

function AddProduct() {
  const [products, setProducts] = useState([]);

  const [formData, setFormData] = useState({
    name: "",
    brand: "",
    price: "",
    stock: "",
    discount: "",
    image: "",
  });

  const [preview, setPreview] = useState("");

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

  // Handle Input
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Handle Image (Base64)
  const handleImage = (e) => {
    const file = e.target.files[0];

    if (file) {
      const reader = new FileReader();

      reader.onloadend = () => {
        setPreview(reader.result);

        setFormData((prev) => ({
          ...prev,
          image: reader.result,
        }));
      };

      reader.readAsDataURL(file);
    }
  };

  // Add Product
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(
        `${BASE_URL}/api/products/add`,
        formData
      );

      if (response.data.success) {
        toast.success("Product Added Successfully");

        setFormData({
          name: "",
          brand: "",
          price: "",
          stock: "",
          discount: "",
          image: "",
        });

        setPreview("");

        fetchProducts();
      }
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Failed To Add Product"
      );
    }
  };

  return (
    <section className="admin-panel">
      <AdminSidebar />

      <div className="admin-content">
        <h1>Add New Product</h1>

        <form
          className="add-product-form"
          onSubmit={handleSubmit}
        >
          <input
            type="text"
            name="name"
            placeholder="Product Name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="brand"
            placeholder="Brand Name"
            value={formData.brand}
            onChange={handleChange}
            required
          />

          <input
            type="number"
            name="price"
            placeholder="Price"
            value={formData.price}
            onChange={handleChange}
            required
          />

          <input
            type="number"
            name="stock"
            placeholder="Stock"
            value={formData.stock}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="discount"
            placeholder="Discount"
            value={formData.discount}
            onChange={handleChange}
          />

          <input
            type="file"
            accept="image/*"
            onChange={handleImage}
            required
          />

          {preview && (
            <img
              src={preview}
              alt="Preview"
              className="preview-img"
            />
          )}

          <button type="submit">
            Add Product
          </button>
        </form>

        {/* Product List */}
        <div className="admin-products">
          {products.map((product) => (
            <div
              className="admin-product-card"
              key={product._id}
            >
              <img
                src={product.image}
                alt={product.name}
              />

              <h3>{product.name}</h3>

              <p>Brand: {product.brand}</p>

              <p>₹{product.price}</p>

              <p>Stock: {product.stock}</p>

              <p>{product.discount}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default AddProduct;