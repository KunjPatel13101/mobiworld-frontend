import React, {
  useState,
  useContext,
} from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FaShoppingCart,
  FaHeart,
  FaBars,
  FaTimes,
  FaEllipsisV,
  FaUserCircle,
} from "react-icons/fa";
import { CartContext } from "../context/CartContext";
import { toast } from "react-toastify";
import "../css/Navbar.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [infoOpen, setInfoOpen] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [otpMode, setOtpMode] = useState(false);
  const [otp, setOtp] = useState("");
  const [generatedOtp, setGeneratedOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");

  const { cartItems } = useContext(CartContext);
  const navigate = useNavigate();

  const loggedInUser = JSON.parse(
    localStorage.getItem("mobiworld_loggedin")
  );

  const totalItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const handleLogout = () => {
    localStorage.removeItem("mobiworld_loggedin");
    localStorage.removeItem("admin_auth");
    localStorage.removeItem("admin_data");

    toast.success("Logged out successfully 👋");

    setInfoOpen(false);
    setMenuOpen(false);

    navigate("/");
  };

  const generateOtp = () => {
    const newOtp = Math.floor(
      1000 + Math.random() * 9000
    ).toString();

    setGeneratedOtp(newOtp);

    toast.info(`OTP: ${newOtp}`);
  };

  const verifyOtp = () => {
    if (!otp || !newPassword) {
      toast.error("Fill all fields");
      return;
    }

    if (otp === generatedOtp) {
      const updatedUser = {
        ...loggedInUser,
        password: newPassword,
      };

      localStorage.setItem(
        "mobiworld_loggedin",
        JSON.stringify(updatedUser)
      );

      toast.success("Password Updated");

      setOtpMode(false);
      setOtp("");
      setNewPassword("");
    } else {
      toast.error("Wrong OTP");
    }
  };

  const renderInfoDropdown = () => (
    <div className="info-dropdown">
      <p>
        <strong>Name:</strong>{" "}
        {loggedInUser.fullName}
      </p>

      <p>
        <strong>Email:</strong>{" "}
        {loggedInUser.email}
      </p>

      <p>
        <strong>Password:</strong>{" "}
        {showPassword
          ? loggedInUser.password
          : "******"}
      </p>

      <button
        onClick={() =>
          setShowPassword(!showPassword)
        }
      >
        {showPassword ? "Hide" : "Show"} Password
      </button>

      {!otpMode ? (
        <button
          onClick={() => {
            setOtpMode(true);
            generateOtp();
          }}
        >
          Forgot Password
        </button>
      ) : (
        <>
          <input
            type="text"
            placeholder="Enter OTP"
            value={otp}
            onChange={(e) =>
              setOtp(e.target.value)
            }
          />

          <input
            type="password"
            placeholder="New Password"
            value={newPassword}
            onChange={(e) =>
              setNewPassword(e.target.value)
            }
          />

          <button onClick={verifyOtp}>
            Verify OTP
          </button>
        </>
      )}

      <button
        className="logout-btn"
        onClick={handleLogout}
      >
        Logout
      </button>
    </div>
  );

  return (
    <nav className="navbar">
      <div className="logo">
        <Link to="/">Mobi World</Link>
      </div>

      <ul
        className={
          menuOpen ? "nav-links active" : "nav-links"
        }
      >
        <li><Link to="/">Home</Link></li>
        <li><Link to="/products">Products</Link></li>
        <li><Link to="/offers">Offers</Link></li>
        <li><Link to="/orders">Orders</Link></li>
        <li><Link to="/contact">Contact</Link></li>

        {/* Mobile Info */}
        {loggedInUser && (
          <li className="mobile-info">
            <div className="mobile-info-box">
              <button
                className="info-btn"
                onClick={() =>
                  setInfoOpen(!infoOpen)
                }
              >
                <FaUserCircle />
              </button>

              {infoOpen && renderInfoDropdown()}
            </div>
          </li>
        )}
      </ul>

      <div className="nav-icons">
        <Link to="/wishlist">
          <FaHeart />
        </Link>

        <Link to="/cart" className="cart-icon">
          <FaShoppingCart />
          {totalItems > 0 && (
            <span className="cart-count">
              {totalItems}
            </span>
          )}
        </Link>

        {loggedInUser && (
          <div className="user-box">
            <button
              className="info-btn"
              onClick={() =>
                setInfoOpen(!infoOpen)
              }
            >
              <FaEllipsisV />
            </button>

            {infoOpen && renderInfoDropdown()}
          </div>
        )}
      </div>

      <div
        className="menu-icon"
        onClick={() =>
          setMenuOpen(!menuOpen)
        }
      >
        {menuOpen ? <FaTimes /> : <FaBars />}
      </div>
    </nav>
  );
}

export default Navbar;