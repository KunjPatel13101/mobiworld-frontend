import React, {
  useEffect,
  useState,
} from "react";
import "../css/Orders.css";
import Navbar from "../components/Navbar";
import axios from "axios";
import BASE_URL from "../config/api";
import { toast } from "react-toastify";

function Orders() {
  const [orders, setOrders] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  const userData = JSON.parse(
    localStorage.getItem(
      "mobiworld_loggedin"
    )
  );

  // Fetch User Orders
  const fetchOrders =
    async () => {
      try {
        const response =
          await axios.get(
            `${BASE_URL}/api/orders/user/${userData._id}`
          );

        if (
          response.data.success
        ) {
          setOrders(
            response.data.orders
          );
        }
      } catch (error) {
        console.log(error);

        toast.error(
          "Failed to fetch orders"
        );
      } finally {
        setLoading(false);
      }
    };

  useEffect(() => {
    if (userData?._id) {
      fetchOrders();
    } else {
      setLoading(false);
    }
  }, []);

  // Loading State
  if (loading) {
    return (
      <>
        <Navbar />
        <section className="orders empty-orders">
          <h2>
            Loading Orders...
          </h2>
        </section>
      </>
    );
  }

  // Not Logged In
  if (!userData) {
    return (
      <>
        <Navbar />
        <section className="orders empty-orders">
          <h2>
            Please Login First
          </h2>
          <p>
            Login to view your
            orders.
          </p>
        </section>
      </>
    );
  }

  // No Orders
  if (orders.length === 0) {
    return (
      <>
        <Navbar />

        <section className="orders empty-orders">
          <h2>No Orders Yet</h2>
          <p>
            Your placed orders
            will appear here.
          </p>
        </section>
      </>
    );
  }

  return (
    <>
      <Navbar />

      <section className="orders">
        <h2>
          My Orders (
          {orders.length})
        </h2>

        <div className="orders-container">
          {orders.map(
            (order) => (
              <div
                className="order-card"
                key={order._id}
              >
                {/* Top */}
                <div className="order-top">
                  <h3>
                    Order ID:
                    {order._id}
                  </h3>

                  <span
                    className={`status ${order.status
                      .toLowerCase()
                      .replace(
                        / /g,
                        "-"
                      )}`}
                  >
                    {order.status}
                  </span>
                </div>

                <p>
                  Date:{" "}
                  {new Date(
                    order.createdAt
                  ).toLocaleDateString()}
                </p>

                <p>
                  Payment:{" "}
                  {
                    order.paymentMethod
                  }
                </p>

                {/* Tracking */}
                <div className="tracking-bar">
                  {[
                    "Pending",
                    "Shipped",
                    "Delivered",
                  ].map(
                    (
                      step,
                      i
                    ) => (
                      <div
                        key={i}
                        className={`track-step ${
                          [
                            "Pending",
                            "Shipped",
                            "Delivered",
                          ].indexOf(
                            order.status
                          ) >= i
                            ? "active"
                            : ""
                        }`}
                      >
                        <span></span>
                        <p>
                          {step}
                        </p>
                      </div>
                    )
                  )}
                </div>

                {/* Items */}
                <div className="order-items">
                  {order.items.map(
                    (
                      item,
                      index
                    ) => (
                      <div
                        key={index}
                        className="order-item"
                      >
                        <img
                          src={
                            item.image
                          }
                          alt={
                            item.name
                          }
                          onError={(
                            e
                          ) => {
                            e.target.src =
                              "/placeholder.png";
                          }}
                        />

                        <div>
                          <h4>
                            {
                              item.name
                            }
                          </h4>

                          <p>
                            ₹
                            {
                              item.price
                            }
                          </p>

                          <p>
                            Qty:
                            {
                              item.quantity
                            }
                          </p>
                        </div>
                      </div>
                    )
                  )}
                </div>

                {/* Total */}
                <div className="order-total">
                  Total: ₹
                  {order.total}
                </div>
              </div>
            )
          )}
        </div>
      </section>
    </>
  );
}

export default Orders;