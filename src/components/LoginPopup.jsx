import React, {
  useState,
} from "react";
import {
  Link,
  useNavigate,
} from "react-router-dom";
import "../css/LoginPopup.css";
import axios from "axios";
import BASE_URL from "../config/api";
import { toast } from "react-toastify";

function LoginPopup({
  closePopup,
}) {
  const navigate =
    useNavigate();

  const [loading, setLoading] =
    useState(false);

  const [formData, setFormData] =
    useState({
      fullName: "",
      email: "",
      password: "",
    });

  // Handle Input
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]:
        e.target.value,
    });
  };

  // Login
  const handleLogin =
    async () => {
      if (
        !formData.fullName.trim() ||
        !formData.email.trim() ||
        !formData.password.trim()
      ) {
        toast.error(
          "Please fill all fields"
        );
        return;
      }

      // Admin Settings
      const savedSettings =
        JSON.parse(
          localStorage.getItem(
            "mobiworld_settings"
          )
        ) || {
          adminName:
            "Mobi World Admin",
          adminEmail:
            "admin@mobiworld.com",
          adminPassword:
            "admin123",
        };

      // Admin Login
      if (
        formData.email ===
          savedSettings.adminEmail &&
        formData.password ===
          savedSettings.adminPassword
      ) {
        localStorage.setItem(
          "admin_auth",
          "true"
        );

        localStorage.setItem(
          "admin_data",
          JSON.stringify({
            ...formData,
            role: "admin",
            fullName:
              savedSettings.adminName,
          })
        );

        localStorage.removeItem(
          "mobiworld_loggedin"
        );

        toast.success(
          "Admin Login Successful"
        );

        closePopup();

        navigate(
          "/mobiworld-secure-admin-2026"
        );
        return;
      }

      // User Login
      try {
        setLoading(true);

        const response =
          await axios.post(
            `${BASE_URL}/api/user/login`,
            {
              email:
                formData.email,
              password:
                formData.password,
            }
          );

        if (
          response.data.success
        ) {
          localStorage.setItem(
            "mobiworld_token",
            response.data.token
          );

          localStorage.setItem(
            "mobiworld_loggedin",
            JSON.stringify({
              ...response.data.user,
              role: "user",
            })
          );

          toast.success(
            response.data.message
          );

          closePopup();

          navigate("/");
        }
      } catch (error) {
        console.log(error);

        toast.error(
          error.response?.data
            ?.message ||
            "Login Failed"
        );
      } finally {
        setLoading(false);
      }
    };

  return (
    <div className="login-overlay">
      <div className="login-popup">
        <button
          className="close-btn"
          onClick={closePopup}
        >
          ✕
        </button>

        <h2>
          Login Required
        </h2>

        <p>
          Please login to continue shopping
        </p>

        <input
          type="text"
          name="fullName"
          placeholder="Full Name"
          value={
            formData.fullName
          }
          onChange={
            handleChange
          }
        />

        <input
          type="email"
          name="email"
          placeholder="Email Address"
          value={
            formData.email
          }
          onChange={
            handleChange
          }
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={
            formData.password
          }
          onChange={
            handleChange
          }
        />

        <button
          className="login-submit"
          onClick={
            handleLogin
          }
          disabled={loading}
        >
          {loading
            ? "Logging in..."
            : "Login"}
        </button>

        <div className="signup-link">
          <p>
            New user?{" "}
            <Link to="/register">
              Create Account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default LoginPopup;