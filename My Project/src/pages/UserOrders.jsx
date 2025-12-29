import React, { useEffect, useState } from "react";
import "./userOrders.css";

const UserOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    const fetchOrders = async () => {
      try {
        const userId = localStorage.getItem("userId");
        if (!userId) throw new Error("User not logged in");

        const res = await fetch(
          `http://localhost:8070/api/orders/user/${userId}`,
          { signal: controller.signal }
        );

        if (!res.ok) throw new Error("Failed to fetch orders");

        const data = await res.json();
        if (data.success && Array.isArray(data.orders)) {
          setOrders(data.orders);
        } else {
          setOrders([]);
        }
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message || "Something went wrong");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
    return () => controller.abort();
  }, []);

  if (loading) return <p className="status-text">Loading orders...</p>;
  if (error) return <p className="error-text">{error}</p>;

  return (
    <div className="orders-container">
      <h2 className="orders-title">My Orders</h2>

      {orders.length === 0 ? (
        <p className="status-text">No orders found.</p>
      ) : (
        <ul className="orders-list">
          {orders.map(order => (
            <li key={order._id} className="order-card">
              <img
                src={order.product_image || "/default-product.png"}
                alt={order.order_name}
                className="order-image"
              />

              <div className="order-info">
                <p><strong>Item:</strong> {order.order_name}</p>
                <p><strong>Total:</strong> ₹{order.total}</p>
                <p><strong>Status:</strong> {order.status}</p>
                <p><strong>Date:</strong> {new Date(order.createdAt).toLocaleDateString()}</p>
                <p><strong>Shipping:</strong> {order.shipping_address}</p>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default UserOrders;
