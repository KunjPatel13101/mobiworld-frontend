import React, {
  useContext,
  useState,
} from "react";
import "../css/Checkout.css";
import { CartContext } from "../context/CartContext";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import axios from "axios";
import BASE_URL from "../config/api";

function Checkout() {
  const {
    cartItems,
    clearCart,
  } = useContext(CartContext);

  const navigate = useNavigate();

  const [paymentMethod, setPaymentMethod] =
    useState("COD");

  const [formData, setFormData] =
    useState({
      fullName: "",
      phone: "",
      address: "",
      city: "",
      state: "",
      pincode: "",
    });

  const [errors, setErrors] =
    useState({});

  const userData = JSON.parse(
    localStorage.getItem(
      "mobiworld_loggedin"
    )
  );

  const subtotal =
    cartItems.reduce(
      (total, item) => {
        const price = Number(
          item.price
            .toString()
            .replace(
              /[^0-9]/g,
              ""
            )
        );

        return (
          total +
          price *
            item.quantity
        );
      },
      0
    );

  const delivery =
    cartItems.length > 0
      ? 499
      : 0;

  const total =
    subtotal + delivery;

  // Handle Input
  const handleChange = (
    e
  ) => {
    setFormData({
      ...formData,
      [e.target.name]:
        e.target.value,
    });
  };

  // Validate Form
  const validateForm =
    () => {
      let newErrors = {};

      if (
        !formData.fullName.trim()
      ) {
        newErrors.fullName =
          "Full name is required";
      }

      if (
        !/^\d{10}$/.test(
          formData.phone
        )
      ) {
        newErrors.phone =
          "Phone number must be 10 digits";
      }

      if (
        !formData.address.trim()
      ) {
        newErrors.address =
          "Address is required";
      }

      if (
        !formData.city.trim()
      ) {
        newErrors.city =
          "City is required";
      }

      if (
        !formData.state.trim()
      ) {
        newErrors.state =
          "State is required";
      }

      if (
        !/^\d{6}$/.test(
          formData.pincode
        )
      ) {
        newErrors.pincode =
          "Pincode must be 6 digits";
      }

      setErrors(
        newErrors
      );

      return (
        Object.keys(
          newErrors
        ).length === 0
      );
    };

  // Place Order
  const handlePlaceOrder =
    async () => {
      if (
        !userData
      ) {
        toast.error(
          "Please login first"
        );
        navigate("/login");
        return;
      }

      if (
        cartItems.length === 0
      ) {
        toast.error(
          "Cart is empty"
        );
        return;
      }

      if (
        !validateForm()
      ) {
        toast.error(
          "Please fill all details properly"
        );
        return;
      }

      try {
        const orderData = {
          userId:
            userData._id,
          items:
            cartItems,
          total,
          paymentMethod,
          address:
            formData,
        };

        const response =
          await axios.post(
            `${BASE_URL}/api/orders/create`,
            orderData
          );

        if (
          response.data.success
        ) {
          toast.success(
            "Order placed successfully 🎉"
          );

          clearCart();

          setTimeout(() => {
            navigate(
              "/success"
            );
          }, 1500);
        }
      } catch (error) {
        console.log(
          error
        );

        toast.error(
          error.response?.data
            ?.message ||
            "Order Failed"
        );
      }
    };

  return (
    <section className="checkout">
      <div className="checkout-container">

        {/* Shipping Form */}
        <div className="checkout-form">
          <h2>
            Shipping Address
          </h2>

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
          {errors.fullName && (
            <p className="error">
              {
                errors.fullName
              }
            </p>
          )}

          <input
            type="text"
            name="phone"
            placeholder="Phone Number"
            value={
              formData.phone
            }
            onChange={
              handleChange
            }
          />
          {errors.phone && (
            <p className="error">
              {
                errors.phone
              }
            </p>
          )}

          <input
            type="text"
            name="address"
            placeholder="Address"
            value={
              formData.address
            }
            onChange={
              handleChange
            }
          />
          {errors.address && (
            <p className="error">
              {
                errors.address
              }
            </p>
          )}

          <input
            type="text"
            name="city"
            placeholder="City"
            value={
              formData.city
            }
            onChange={
              handleChange
            }
          />
          {errors.city && (
            <p className="error">
              {
                errors.city
              }
            </p>
          )}

          <input
            type="text"
            name="state"
            placeholder="State"
            value={
              formData.state
            }
            onChange={
              handleChange
            }
          />
          {errors.state && (
            <p className="error">
              {
                errors.state
              }
            </p>
          )}

          <input
            type="text"
            name="pincode"
            placeholder="Pincode"
            value={
              formData.pincode
            }
            onChange={
              handleChange
            }
          />
          {errors.pincode && (
            <p className="error">
              {
                errors.pincode
              }
            </p>
          )}

          <h2>
            Payment Method
          </h2>

          <div className="payment-options">
            <label>
              <input
                type="radio"
                checked={
                  paymentMethod ===
                  "COD"
                }
                onChange={() =>
                  setPaymentMethod(
                    "COD"
                  )
                }
              />
              Cash On Delivery
            </label>

            <label>
              <input
                type="radio"
                checked={
                  paymentMethod ===
                  "UPI"
                }
                onChange={() =>
                  setPaymentMethod(
                    "UPI"
                  )
                }
              />
              UPI Payment
            </label>

            <label>
              <input
                type="radio"
                checked={
                  paymentMethod ===
                  "Card"
                }
                onChange={() =>
                  setPaymentMethod(
                    "Card"
                  )
                }
              />
              Credit / Debit Card
            </label>
          </div>
        </div>

        {/* Order Summary */}
        <div className="checkout-summary">
          <h2>
            Order Summary
          </h2>

          {cartItems.map(
            (item) => (
              <div
                className="summary-item"
                key={item.id}
              >
                <span>
                  {item.name} ×{" "}
                  {
                    item.quantity
                  }
                </span>

                <span>
                  {item.price}
                </span>
              </div>
            )
          )}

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

          <div className="summary-row total">
            <span>
              Total
            </span>
            <span>
              ₹{total}
            </span>
          </div>

          <button
            onClick={
              handlePlaceOrder
            }
          >
            Place Order
          </button>
        </div>

      </div>
    </section>
  );
}

export default Checkout;