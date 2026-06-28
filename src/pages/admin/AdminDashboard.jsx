import React, {
  useEffect,
  useState,
} from "react";
import AdminSidebar from "../../components/admin/AdminSidebar";
import "../../css/Admin.css";
import axios from "axios";
import BASE_URL from "../../config/api";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Legend,
  BarChart,
  Bar,
  Cell,
} from "recharts";

function AdminDashboard() {
  const [stats, setStats] =
    useState({
      products: 0,
      orders: 0,
      users: 0,
      revenue: 0,
      pending: 0,
      delivered: 0,
      lowStock: 0,
      growth: 0,
    });

  const [weeklyData, setWeeklyData] =
    useState([]);

  const [monthlyData, setMonthlyData] =
    useState([]);

  const fetchDashboardData =
    async () => {
      try {
        const [
          productRes,
          orderRes,
          userRes,
        ] = await Promise.all([
          axios.get(
            `${BASE_URL}/api/products`
          ),
          axios.get(
            `${BASE_URL}/api/orders/all`
          ),
          axios.get(
            `${BASE_URL}/api/user/all`
          ),
        ]);

        const products =
          productRes.data.products ||
          [];

        const orders =
          orderRes.data.orders || [];

        const users =
          userRes.data.users || [];

        const revenue =
          orders.reduce(
            (total, order) =>
              total +
              Number(order.total),
            0
          );

        const pendingOrders =
          orders.filter(
            (order) =>
              order.status ===
              "Pending"
          ).length;

        const deliveredOrders =
          orders.filter(
            (order) =>
              order.status ===
              "Delivered"
          ).length;

        const lowStockProducts =
          products.filter(
            (product) =>
              Number(
                product.stock
              ) <= 2
          ).length;

        // Weekly Data
        const weeklyAnalytics =
          [
            "Mon",
            "Tue",
            "Wed",
            "Thu",
            "Fri",
            "Sat",
            "Sun",
          ].map((day, index) => ({
            day,
            sales: Math.floor(
              revenue / 7 +
                index * 1000
            ),
            orders: Math.floor(
              orders.length / 7 +
                index
            ),
          }));

        // Monthly Data
        const monthlyAnalytics =
          [
            {
              month: "Jan",
              products:
                Math.floor(
                  products.length *
                    0.4
                ),
              orders:
                Math.floor(
                  orders.length *
                    0.4
                ),
              users:
                Math.floor(
                  users.length *
                    0.4
                ),
              revenue:
                Math.floor(
                  revenue * 0.4
                ),
            },
            {
              month: "Feb",
              products:
                Math.floor(
                  products.length *
                    0.7
                ),
              orders:
                Math.floor(
                  orders.length *
                    0.7
                ),
              users:
                Math.floor(
                  users.length *
                    0.7
                ),
              revenue:
                Math.floor(
                  revenue * 0.7
                ),
            },
            {
              month: "Mar",
              products:
                products.length,
              orders:
                orders.length,
              users:
                users.length,
              revenue:
                revenue,
            },
          ];

        const previousRevenue =
          50000;

        const growth =
          previousRevenue > 0
            ? (
                ((revenue -
                  previousRevenue) /
                  previousRevenue) *
                100
              ).toFixed(2)
            : 0;

        setWeeklyData(
          weeklyAnalytics
        );

        setMonthlyData(
          monthlyAnalytics
        );

        setStats({
          products:
            products.length,
          orders:
            orders.length,
          users:
            users.length,
          revenue,
          pending:
            pendingOrders,
          delivered:
            deliveredOrders,
          lowStock:
            lowStockProducts,
          growth,
        });
      } catch (error) {
        console.log(
          "Dashboard Error:",
          error
        );
      }
    };

  useEffect(() => {
    fetchDashboardData();

    const interval =
      setInterval(() => {
        fetchDashboardData();
      }, 10000);

    return () =>
      clearInterval(
        interval
      );
  }, []);

  const colors = [
    "#00E5FF",
    "#FF9800",
    "#4CAF50",
    "#FF4081",
    "#9C27B0",
    "#FFC107",
    "#03A9F4",
  ];

  return (
    <section className="admin-panel">
      <AdminSidebar />

      <div className="admin-content">
        <h1>Dashboard</h1>

        {/* Stats Cards */}
        <div className="dashboard-cards">
          <div className="card">
            <h3>Total Products</h3>
            <p>{stats.products}</p>
          </div>

          <div className="card">
            <h3>Total Orders</h3>
            <p>{stats.orders}</p>
          </div>

          <div className="card">
            <h3>Total Users</h3>
            <p>{stats.users}</p>
          </div>

          <div className="card">
            <h3>Total Revenue</h3>
            <p>₹{stats.revenue}</p>
          </div>

          <div className="card">
            <h3>Pending Orders</h3>
            <p>{stats.pending}</p>
          </div>

          <div className="card">
            <h3>Delivered Orders</h3>
            <p>{stats.delivered}</p>
          </div>

          <div className="card">
            <h3>Low Stock</h3>
            <p>{stats.lowStock}</p>
          </div>

          <div className="card">
            <h3>Growth</h3>
            <p>{stats.growth}%</p>
          </div>
        </div>

        {/* Weekly Chart */}
        <div className="chart-box">
          <h2>
            Weekly Sales Analytics
          </h2>

          <ResponsiveContainer
            width="100%"
            height={350}
          >
            <BarChart
              data={weeklyData}
            >
              <CartesianGrid stroke="#333" />
              <XAxis dataKey="day" />
              <YAxis />
              <Tooltip />
              <Legend />

              <Bar dataKey="sales">
                {weeklyData.map(
                  (
                    entry,
                    index
                  ) => (
                    <Cell
                      key={index}
                      fill={
                        colors[
                          index %
                            colors.length
                        ]
                      }
                    />
                  )
                )}
              </Bar>

              <Bar
                dataKey="orders"
                fill="#ffffff"
              />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Monthly Chart */}
        <div className="chart-box">
          <h2>
            Monthly Analytics
          </h2>

          <ResponsiveContainer
            width="100%"
            height={350}
          >
            <LineChart
              data={monthlyData}
            >
              <CartesianGrid stroke="#333" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Legend />

              <Line
                type="monotone"
                dataKey="products"
                stroke="#00E5FF"
              />

              <Line
                type="monotone"
                dataKey="orders"
                stroke="#FF9800"
              />

              <Line
                type="monotone"
                dataKey="users"
                stroke="#4CAF50"
              />

              <Line
                type="monotone"
                dataKey="revenue"
                stroke="#FF4081"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </section>
  );
}

export default AdminDashboard;