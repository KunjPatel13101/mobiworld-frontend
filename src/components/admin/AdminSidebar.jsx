import React from "react";
import {
  Link,
  useNavigate,
} from "react-router-dom";

function AdminSidebar() {
  const ADMIN_ROUTE =
    "/mobiworld-secure-admin-2026";

  const navigate = useNavigate();

  // Admin Logout
  const logoutAdmin = () => {
    localStorage.removeItem("admin_auth");
    localStorage.removeItem("admin_data");

    navigate("/");
  };

  return (
    <div className="admin-sidebar">
      <h2>Mobi Admin</h2>

      <Link to={ADMIN_ROUTE}>
        Dashboard
      </Link>

      <Link to={`${ADMIN_ROUTE}/products`}>
        Products
      </Link>

      <Link to={`${ADMIN_ROUTE}/add-product`}>
        Add Product
      </Link>

      <Link to={`${ADMIN_ROUTE}/orders`}>
        Orders
      </Link>

      <Link to={`${ADMIN_ROUTE}/users`}>
        Users
      </Link>

      {/* Settings */}
      <Link to={`${ADMIN_ROUTE}/settings`}>
        Settings
      </Link>

      {/* Logout Button */}
      <button
        className="admin-logout-btn"
        onClick={logoutAdmin}
      >
        Logout
      </button>
    </div>
  );
}

export default AdminSidebar;