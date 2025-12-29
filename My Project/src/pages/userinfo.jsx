import React, { useEffect, useState } from "react";
import "./userinfo.css";
import { useAuth } from "../context/AuthContext.jsx";

const UserInfo = () => {
  const [user, setUser] = useState(null);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState({});
  const [avatarPreview, setAvatarPreview] = useState(null);
  const [avatarFile, setAvatarFile] = useState(null);
  const [passwordData, setPasswordData] = useState({ currentPassword: "", newPassword: "" });
  const { logout } = useAuth();

  useEffect(() => {
    const controller = new AbortController();
    const signal = controller.signal;

    const fetchData = async () => {
      try {
        const id = localStorage.getItem("userId");
        if (!id) throw new Error("No user logged in");

        // Fetch user
        const userRes = await fetch(`http://localhost:8070/api/users/${id}`, { signal });
        if (!userRes.ok) throw new Error(`Failed to fetch user: ${userRes.statusText}`);
        const userData = await userRes.json();
        if (!userData.success) throw new Error(userData.message || "Failed to fetch user");
        setUser(userData.user);
        setFormData({
          Username: userData.user.Username || "",
          Email: userData.user.Email || "",
          Phone: userData.user.Phone || ""
        });

        // Fetch orders
        const ordersRes = await fetch(`http://localhost:8070/api/orders/user/${id}`, { signal });
        if (!ordersRes.ok) throw new Error(`Failed to fetch orders: ${ordersRes.statusText}`);
        const ordersData = await ordersRes.json();
        if (ordersData.success && Array.isArray(ordersData.orders)) setOrders(ordersData.orders);
      } catch (err) {
        if (err.name !== "AbortError") setError(err.message || "Error fetching data");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
    return () => controller.abort();
  }, []);

  const handleLogout = () => {
    logout();
    localStorage.removeItem("userId");
    window.location.href = "/";
  };

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setAvatarFile(file);
      setAvatarPreview(URL.createObjectURL(file));
    }
  };

  const handlePasswordChange = (e) => {
    setPasswordData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSave = async () => {
    const id = localStorage.getItem("userId");

    try {
      const form = new FormData();
      form.append("Username", formData.Username);
      form.append("Email", formData.Email);
      form.append("Phone", formData.Phone);
      if (avatarFile) form.append("Userpic", avatarFile);

      // Include password fields if changing password
      if (passwordData.currentPassword && passwordData.newPassword) {
        form.append("currentPassword", passwordData.currentPassword);
        form.append("newPassword", passwordData.newPassword);
      }

      const res = await fetch(`http://localhost:8070/api/users/${id}`, {
        method: "PUT",
        body: form
      });

      const data = await res.json();
      if (data.success) {
        setUser(data.user);
        setEditing(false);
        setAvatarFile(null);
        setAvatarPreview(null);
        setPasswordData({ currentPassword: "", newPassword: "" });
      } else {
        setError(data.message || "Failed to update profile.");
      }
    } catch (err) {
      console.error(err);
      setError("Something went wrong while updating profile.");
    }
  };

  if (loading) return <p>Loading...</p>;
  if (error) return <p className="error">{error}</p>;
  if (!user) return <p>User not found.</p>;

  return (
    <div className="user-info-container">

      {/* PROFILE CARD */}
      <div className="user-info-card">
        <img
          className="user-info-avatar"
          src={avatarPreview || (user.Userpic ? `http://localhost:8070/uploads/${user.Userpic}` : "/default-avatar.png")}
          alt="User Avatar"
        />
        <button className="logout" onClick={handleLogout}>Logout</button>

        {editing ? (
          <>
            <input type="file" accept="image/*" onChange={handleAvatarChange} />
            <input type="text" name="Username" value={formData.Username} onChange={handleChange} placeholder="Username" />
            <input type="email" name="Email" value={formData.Email} onChange={handleChange} placeholder="Email" />
            <input type="text" name="Phone" value={formData.Phone} onChange={handleChange} placeholder="Phone" />

            {/* Password change */}
            <input type="password" name="currentPassword" value={passwordData.currentPassword} onChange={handlePasswordChange} placeholder="Current Password" />
            <input type="password" name="newPassword" value={passwordData.newPassword} onChange={handlePasswordChange} placeholder="New Password" />

            <button className="save-btn" onClick={handleSave}>Save</button>
            <button className="cancel-btn" onClick={() => { setEditing(false); setAvatarPreview(null); setPasswordData({ currentPassword: "", newPassword: "" }); }}>Cancel</button>
          </>
        ) : (
          <>
            <h2 className="user-info-name">{user.Username}</h2>
            <div className="user-info-details">
              <p><strong>Email:</strong> {user.Email}</p>
              <p><strong>Phone:</strong> {user.Phone}</p>
              <p><strong>Joined:</strong> {new Date(user.created_at).toDateString()}</p>
            </div>
            <button className="edit-btn" onClick={() => setEditing(true)}>Edit Profile</button>
          </>
        )}
      </div>

      {/* USER ORDERS */}
      <div className="user-orders-card">
        <h2 className="order-title">Order Details</h2>
        {orders.length === 0 ? <p>No orders found.</p> : (
          <ul className="order-list">
            {orders.map(order => (
              <li key={order._id} className="order-item">
                <img className="order-product-img" src={order.product_image || "/default-product.png"} alt={order.order_name || "Ordered Product"} />
                <p><strong>Item:</strong> {order.order_name}</p>
                <p><strong>Total:</strong> ₹{order.total}</p>
                <p><strong>Status:</strong> {order.status}</p>
                <p><strong>Date:</strong> {new Date(order.createdAt).toLocaleDateString()}</p>
                <p><strong>Shipping:</strong> {order.shipping_address}</p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default UserInfo;
