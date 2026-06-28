import React, {
  useState,
  useEffect,
} from "react";
import {
  useParams,
  useNavigate,
} from "react-router-dom";
import AdminSidebar from "../../components/admin/AdminSidebar";
import "../../css/Admin.css";

function EditProduct() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    id: "",
    name: "",
    brand: "",
    price: "",
    stock: "",
    discount: "",
    image: "",
  });

  const [preview, setPreview] = useState("");

  // Load Product
  useEffect(() => {
    const defaultProducts =
      JSON.parse(
        localStorage.getItem("all_products")
      ) || [];

    const adminProducts =
      JSON.parse(
        localStorage.getItem("admin_products")
      ) || [];

    const allProducts = [
      ...defaultProducts,
      ...adminProducts,
    ];

    const product = allProducts.find(
      (item) => item.id === Number(id)
    );

    if (product) {
      setFormData(product);
      setPreview(product.image);
    }
  }, [id]);

  // Handle Input Change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Handle Image Change
  const handleImage = (e) => {
    const file = e.target.files[0];

    if (file) {
      const imageUrl =
        URL.createObjectURL(file);

      setFormData({
        ...formData,
        image: imageUrl,
      });

      setPreview(imageUrl);
    }
  };

  // Update Product
  const handleUpdate = (e) => {
    e.preventDefault();

    const defaultProducts =
      JSON.parse(
        localStorage.getItem("all_products")
      ) || [];

    const adminProducts =
      JSON.parse(
        localStorage.getItem("admin_products")
      ) || [];

    const updatedDefault =
      defaultProducts.map((product) =>
        product.id === Number(id)
          ? formData
          : product
      );

    const updatedAdmin =
      adminProducts.map((product) =>
        product.id === Number(id)
          ? formData
          : product
      );

    localStorage.setItem(
      "all_products",
      JSON.stringify(updatedDefault)
    );

    localStorage.setItem(
      "admin_products",
      JSON.stringify(updatedAdmin)
    );

    alert("Product Updated Successfully");

    navigate(
      "/mobiworld-secure-admin-2026/products"
    );
  };

  return (
    <section className="admin-panel">
      <AdminSidebar />

      <div className="admin-content">
        <h1 className="edit-product-title">
          Edit Product
        </h1>

        <div className="edit-product-box">
          <form
            className="add-product-form"
            onSubmit={handleUpdate}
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
              type="text"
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
            />

            {preview && (
              <img
                src={preview}
                alt="Preview"
                className="preview-img"
              />
            )}

            <button type="submit">
              Update Product
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

export default EditProduct;