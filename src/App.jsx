import { Routes, Route, Navigate } from "react-router-dom";
import ProtectedRoute from "./components/ProtectedRoute";
import WhatsAppButton from "./components/WhatsAppButton";

import Home from "./pages/Home";
import Products from "./pages/Products";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import Success from "./pages/Success";
import Wishlist from "./pages/Wishlist";
import ProductDetails from "./pages/ProductDetails";
import Orders from "./pages/Orders";
import Offers from "./pages/Offers";
import Contact from "./pages/Contact";
import Register from "./pages/Register";

/* Admin Pages */
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminProducts from "./pages/admin/AdminProducts";
import AddProduct from "./pages/admin/AddProduct";
import EditProduct from "./pages/admin/EditProduct";
import AdminOrders from "./pages/admin/AdminOrders";
import AdminUsers from "./pages/admin/AdminUsers";
import Settings from "./pages/admin/Settings";

/* Secret Admin Path */
const ADMIN_ROUTE = "/mobiworld-secure-admin-2026";

/* Admin Protection */
function AdminRoute({ children }) {
  const isAdmin =
    localStorage.getItem("admin_auth") === "true";

  return isAdmin ? children : <Navigate to="/" />;
}

function App() {
  return (
    <>
      <Routes>
        {/* Public Pages */}
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route
          path="/products/:id"
          element={<ProductDetails />}
        />
        <Route path="/offers" element={<Offers />} />
        <Route path="/contact" element={<Contact />} />

        {/* User Protected Pages */}
        <Route
          path="/cart"
          element={
            <ProtectedRoute>
              <Cart />
            </ProtectedRoute>
          }
        />

        <Route
          path="/checkout"
          element={
            <ProtectedRoute>
              <Checkout />
            </ProtectedRoute>
          }
        />

        <Route
          path="/success"
          element={
            <ProtectedRoute>
              <Success />
            </ProtectedRoute>
          }
        />

        <Route
          path="/wishlist"
          element={
            <ProtectedRoute>
              <Wishlist />
            </ProtectedRoute>
          }
        />

        <Route
          path="/orders"
          element={
            <ProtectedRoute>
              <Orders />
            </ProtectedRoute>
          }
        />

        {/* Register */}
        <Route
          path="/register"
          element={<Register />}
        />

        {/* Old Admin Redirect */}
        <Route
          path="/admin"
          element={<Navigate to={ADMIN_ROUTE} />}
        />

        {/* Secure Admin Routes */}
        <Route
          path={ADMIN_ROUTE}
          element={
            <AdminRoute>
              <AdminDashboard />
            </AdminRoute>
          }
        />

        <Route
          path={`${ADMIN_ROUTE}/products`}
          element={
            <AdminRoute>
              <AdminProducts />
            </AdminRoute>
          }
        />

        <Route
          path={`${ADMIN_ROUTE}/add-product`}
          element={
            <AdminRoute>
              <AddProduct />
            </AdminRoute>
          }
        />

        <Route
          path={`${ADMIN_ROUTE}/edit-product/:id`}
          element={
            <AdminRoute>
              <EditProduct />
            </AdminRoute>
          }
        />

        <Route
          path={`${ADMIN_ROUTE}/orders`}
          element={
            <AdminRoute>
              <AdminOrders />
            </AdminRoute>
          }
        />

        <Route
          path={`${ADMIN_ROUTE}/users`}
          element={
            <AdminRoute>
              <AdminUsers />
            </AdminRoute>
          }
        />

        {/* Settings Route */}
        <Route
          path={`${ADMIN_ROUTE}/settings`}
          element={
            <AdminRoute>
              <Settings />
            </AdminRoute>
          }
        />

        {/* Invalid Routes Redirect */}
        <Route
          path="*"
          element={<Navigate to="/" />}
        />
      </Routes>

      {/* Global WhatsApp Button */}
      <WhatsAppButton />
    </>
  );
}

export default App;