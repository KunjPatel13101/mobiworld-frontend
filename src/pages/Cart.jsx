import React, {
  useContext,
  useState,
} from "react";
import "../css/Cart.css";
import { CartContext } from "../context/CartContext";
import {
  FaTrash,
  FaShieldAlt,
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

function Cart() {
  const {
    cartItems,
    removeFromCart,
    increaseQty,
    decreaseQty,
  } = useContext(CartContext);

  const navigate = useNavigate();

  const [coupon, setCoupon] =
    useState("");

  const [discount, setDiscount] =
    useState(0);

  const [message, setMessage] =
    useState("");

  // Price cleaner
  const cleanPrice = (price) => {
    return Number(
      String(price).replace(
        /[^0-9]/g,
        ""
      )
    );
  };

  const subtotal = cartItems.reduce(
    (total, item) => {
      const price = cleanPrice(
        item.price
      );

      return (
        total +
        price * item.quantity
      );
    },
    0
  );

  const delivery =
    cartItems.length > 0 ? 499 : 0;

  // Apply Coupon
  const applyCoupon = () => {
    if (coupon === "SAVE10") {
      const discountAmount =
        subtotal * 0.1;

      setDiscount(
        discountAmount
      );

      setMessage(
        "Coupon Applied: 10% OFF"
      );
    } else if (
      coupon === "MOBI500"
    ) {
      setDiscount(500);

      setMessage(
        "Coupon Applied: ₹500 OFF"
      );
    } else {
      setDiscount(0);

      setMessage(
        "Invalid Coupon Code"
      );
    }
  };

  const total =
    subtotal + delivery - discount;

  // Empty Cart
  if (cartItems.length === 0) {
    return (
      <>
        <Navbar />

        <section className="cart empty-cart">
          <h2>
            Your Cart Is Empty
          </h2>

          <p>
            Add your favorite
            smartphones and start
            shopping.
          </p>

          <button
            onClick={() =>
              navigate(
                "/products"
              )
            }
          >
            Shop Now
          </button>
        </section>
      </>
    );
  }

  return (
    <>
      <Navbar />

      <section className="cart">
        <div className="cart-container">
          {/* Cart Items */}
          <div className="cart-items">
            {cartItems.map((item) => (
              <div
                className="cart-card"
                key={item._id}
              >
                <img
                  src={item.image}
                  alt={item.name}
                />

                <div className="cart-info">
                  <h3>
                    {item.name}
                  </h3>

                  <p>
                    ₹{item.price}
                  </p>

                  <div className="quantity-box">
                    <button
                      onClick={() =>
                        decreaseQty(
                          item._id
                        )
                      }
                    >
                      -
                    </button>

                    <span>
                      {
                        item.quantity
                      }
                    </span>

                    <button
                      onClick={() =>
                        increaseQty(
                          item._id
                        )
                      }
                    >
                      +
                    </button>
                  </div>
                </div>

                <button
                  className="remove-btn"
                  onClick={() =>
                    removeFromCart(
                      item._id
                    )
                  }
                >
                  <FaTrash />
                </button>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="order-summary">
            <h2>
              Order Summary
            </h2>

            <div className="summary-row">
              <span>
                Subtotal
              </span>

              <span>
                ₹{subtotal}
              </span>
            </div>

            <div className="summary-row">
              <span>
                Delivery
              </span>

              <span>
                ₹{delivery}
              </span>
            </div>

            {discount > 0 && (
              <div className="summary-row">
                <span>
                  Discount
                </span>

                <span>
                  - ₹
                  {discount}
                </span>
              </div>
            )}

            <div className="summary-row total">
              <span>Total</span>

              <span>
                ₹{total}
              </span>
            </div>

            {/* Coupon */}
            <div className="coupon-box">
              <input
                type="text"
                placeholder="Enter Coupon Code"
                value={coupon}
                onChange={(e) =>
                  setCoupon(
                    e.target.value
                  )
                }
              />

              <button
                onClick={
                  applyCoupon
                }
              >
                Apply
              </button>
            </div>

            {message && (
              <p className="coupon-message">
                {message}
              </p>
            )}

            {/* Checkout */}
            <button
              className="checkout-btn"
              onClick={() =>
                navigate(
                  "/checkout"
                )
              }
            >
              Proceed To Checkout
            </button>

            {/* Secure */}
            <div className="secure-checkout">
              <FaShieldAlt />

              <span>
                Secure Checkout
              </span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Cart;