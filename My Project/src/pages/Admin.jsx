import React, { useState, useEffect } from "react";
import "./Admin.css";

function Admin() {
  const adminDetails = {
    name: "Admin",
    email: "admin@dashboard.com",
    imageUrl: "/src/assets/images/adminpic.jpg",
  };

  const [users, setUsers] = useState([]);
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    // Fetch all users
    fetch("http://localhost:8070/api/admin/users")
      .then((res) => res.json())
      .then((data) => {
        if (data.success) setUsers(data.users);
      })
      .catch((err) => console.error("Error fetching users:", err));

    // Fetch all orders
    fetch("http://localhost:8070/api/admin/orders")
      .then((res) => res.json())
      .then((data) => {
        if (data.success) setOrders(data.orders);
      })
      .catch((err) => console.error("Error fetching orders:", err));
  }, []);

  return (
    <div className="admin-container">
      <h1>Admin Dashboard</h1>
      <div className="main-content">
        {/* Admin Panel */}
        <div className="admindetail panel">
          <img
            src={adminDetails.imageUrl}
            alt="Admin Profile"
            className="admin-pic"
          />
          <h3>{adminDetails.name}</h3>
          <h5>{adminDetails.email}</h5>
          <p>This panel shows the Admin details and status.</p>
        </div>

        {/* Users Table */}
        <div className="users panel">
          <h2>👥 User Management ({users.length})</h2>
          <table className="data-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Joined</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user.id}>
                  <td>{user.id}</td>
                  <td>{user.Username}</td>
                  <td>{user.Email}</td>
                  <td>{user.Phone}</td>
                  <td>{new Date(user.created_at).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Orders Table */}
        <div className="orders panel">
          <h2>📦 Orders Overview ({orders.length})</h2>
          <table className="data-table">
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Order Name</th>
                <th>Total</th>
                <th>Status</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => {
                // Safely convert total_amount to number
                const totalAmount = parseFloat(order.total_amount);
                return (
                  <tr key={order.order_id}>
                    <td>#{order.order_id}</td>
                    <td>{order.customer}</td>
                    <td>{order.order_name}</td>
                    <td>
                      Rs{" "}
                      {!isNaN(totalAmount)
                        ? totalAmount.toFixed(2)
                        : "0.00"}
                    </td>
                    <td className={`status-${order.status?.toLowerCase()}`}>
                      {order.status}
                    </td>
                    <td>
                      {order.order_date
                        ? new Date(order.order_date).toLocaleDateString()
                        : "-"}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <div className="foods">
          
        </div>
      </div>
    </div>
  );
}

export default Admin;
