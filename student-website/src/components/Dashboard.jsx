
import React from "react";
import "./Dashboard.css";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Dashboard() {
  const orders = [
    { id: "#ORD001", customer: "Rahul Sharma", product: "iPhone 15", amount: "₹75,000", status: "Delivered" },
    { id: "#ORD002", customer: "Priya Patel", product: "MacBook Air", amount: "₹89,000", status: "Pending" },
    { id: "#ORD003", customer: "Amit Shah", product: "Headphones", amount: "₹3,500", status: "Cancelled" },
    { id: "#ORD004", customer: "Neha Joshi", product: "Smart Watch", amount: "₹5,999", status: "Delivered" },
  ];

  return (
    <div className="dashboard">

      {/* Sidebar */}
      <aside className="sidebar">
        <h2 className="logo">Shop<span>Ease.</span></h2>

        <p className="menu-title">MENU</p>
        <a className="active">▦ Dashboard</a>
        <a>🛍 Products</a>
        <a>📦 Orders</a>
        <a>👥 Customers</a>
        <a>📊 Analytics</a>
        <a>💬 Messages</a>

        <p className="menu-title">GENERAL</p>
        <a>⚙ Settings</a>
        <a>❓ Help Center</a>

        <div className="profile">
          <div className="avatar">SM</div>
          <div>
            <b>Admin User</b>
            <small>Administrator</small>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="main">

        <header className="topbar">
          <div>
            <h2>Dashboard</h2>
            <p>Welcome back! Here's what's happening today.</p>
          </div>
          <div className="top-actions">
            <input type="text" placeholder="Search anything..." />
            <button>🔔</button>
            <div className="avatar">SM</div>
          </div>
        </header>

        {/* Statistics */}
        <section className="stats">
          <div className="stat-card">
            <p>Total Revenue</p>
            <h2>₹2,45,890</h2>
            <small className="green">↑ 12.5% from last month</small>
            <span className="stat-icon">₹</span>
          </div>

          <div className="stat-card">
            <p>Total Orders</p>
            <h2>1,248</h2>
            <small className="green">↑ 8.2% from last month</small>
            <span className="stat-icon">📦</span>
          </div>

          <div className="stat-card">
            <p>Total Customers</p>
            <h2>8,549</h2>
            <small className="green">↑ 15.3% from last month</small>
            <span className="stat-icon">👥</span>
          </div>

          <div className="stat-card">
            <p>Total Products</p>
            <h2>356</h2>
            <small className="red">↓ 2.4% from last month</small>
            <span className="stat-icon">🛍</span>
          </div>
        </section>

        {/* Chart and Summary */}
        <section className="middle">
          <div className="panel sales-panel">
            <div className="panel-heading">
              <div>
                <h3>Sales Overview</h3>
                <p>Monthly revenue performance</p>
              </div>
              <select>
                <option>Last 7 Months</option>
                <option>Last 30 Days</option>
                <option>This Year</option>
              </select>
            </div>

            <div className="chart">
              {[45, 65, 40, 80, 55, 95, 70].map((height, i) => (
                <div className="bar-group" key={i}>
                  <div className="bar" style={{ height: `${height}%` }}></div>
                  <small>{["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul"][i]}</small>
                </div>
              ))}
            </div>
          </div>

          <div className="panel summary">
            <h3>Order Summary</h3>
            <p>Today's order statistics</p>

            <div className="summary-item">
              <span>Completed Orders</span><b>245</b>
            </div>
            <div className="summary-item">
              <span>Pending Orders</span><b>58</b>
            </div>
            <div className="summary-item">
              <span>Cancelled Orders</span><b>12</b>
            </div>
            <div className="summary-item">
              <span>Returned Orders</span><b>08</b>
            </div>
          </div>
        </section>

        {/* Recent Orders */}
        <section className="panel orders-panel">
          <div className="panel-heading">
            <div>
              <h3>Recent Orders</h3>
              <p>Latest customer purchases</p>
            </div>
            <button className="view-btn">View All</button>
          </div>

          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Customer</th>
                  <th>Product</th>
                  <th>Amount</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order) => (
                  <tr key={order.id}>
                    <td>{order.id}</td>
                    <td>{order.customer}</td>
                    <td>{order.product}</td>
                    <td>{order.amount}</td>
                    <td>
                      <span className={`status ${order.status.toLowerCase()}`}>
                        {order.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

      </main>
    </div>
  );
}

export default Dashboard;
