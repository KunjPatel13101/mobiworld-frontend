import React, {
  useState,
  useEffect,
} from "react";
import AdminSidebar from "../../components/admin/AdminSidebar";
import "../../css/Admin.css";
import axios from "axios";
import BASE_URL from "../../config/api";
import { toast } from "react-toastify";

function AdminOrders() {
  const [orders, setOrders] =
    useState([]);

  // Fetch Orders
  const fetchOrders =
    async () => {
      try {
        const response =
          await axios.get(
            `${BASE_URL}/api/orders/all`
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
      }
    };

  useEffect(() => {
    fetchOrders();
  }, []);

  // Update Order Status
  const updateStatus =
    async (
      orderId,
      newStatus
    ) => {
      try {
        const response =
          await axios.put(
            `${BASE_URL}/api/orders/update/${orderId}`,
            {
              status:
                newStatus,
            }
          );

        if (
          response.data.success
        ) {
          toast.success(
            "Order status updated"
          );

          fetchOrders();
        }
      } catch (error) {
        console.log(error);

        toast.error(
          "Status update failed"
        );
      }
    };

  return (
    <section className="admin-panel">
      <AdminSidebar />

      <div className="admin-content">
        <h1>
          All Orders (
          {orders.length})
        </h1>

        <div className="admin-orders">
          {orders.length >
          0 ? (
            orders.map(
              (order) => (
                <div
                  className="admin-order-card"
                  key={
                    order._id
                  }
                >
                  {/* Order Top */}
                  <div className="order-top-box">
                    <h3>
                      Order ID:
                      {
                        order._id
                      }
                    </h3>

                    <span className="order-status">
                      {
                        order.status
                      }
                    </span>
                  </div>

                  {/* Customer Info */}
                  <div className="order-user-info">
                    <p>
                      <strong>
                        Customer:
                      </strong>{" "}
                      {
                        order
                          .address
                          ?.fullName
                      }
                    </p>

                    <p>
                      <strong>
                        Phone:
                      </strong>{" "}
                      {
                        order
                          .address
                          ?.phone
                      }
                    </p>

                    <p>
                      <strong>
                        Payment:
                      </strong>{" "}
                      {
                        order.paymentMethod
                      }
                    </p>

                    <p>
                      <strong>
                        Address:
                      </strong>{" "}
                      {
                        order
                          .address
                          ?.address
                      }
                    </p>

                    <p>
                      <strong>
                        Date:
                      </strong>{" "}
                      {new Date(
                        order.createdAt
                      ).toLocaleDateString()}
                    </p>
                  </div>

                  {/* Ordered Products */}
                  <div className="admin-order-products">
                    {order.items.map(
                      (
                        item,
                        index
                      ) => (
                        <div
                          className="admin-order-product"
                          key={
                            index
                          }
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

                  {/* Order Bottom */}
                  <div className="order-bottom-box">
                    <h3>
                      Total: ₹
                      {
                        order.total
                      }
                    </h3>

                    <select
                      value={
                        order.status
                      }
                      onChange={(
                        e
                      ) =>
                        updateStatus(
                          order._id,
                          e.target
                            .value
                        )
                      }
                    >
                      <option>
                        Pending
                      </option>
                      <option>
                        Shipped
                      </option>
                      <option>
                        Delivered
                      </option>
                      <option>
                        Cancelled
                      </option>
                    </select>
                  </div>
                </div>
              )
            )
          ) : (
            <h2>
              No Orders Found
            </h2>
          )}
        </div>
      </div>
    </section>
  );
}

export default AdminOrders;