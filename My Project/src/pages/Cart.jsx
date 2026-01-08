// src/Cart.jsx
import React, { useState, useEffect } from "react";
import "./Cart.css";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Cart() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch cart from backend
  const fetchCart = async () => {
    if (!user) return;

    try {
      const res = await fetch(`http://localhost:8070/api/cart/${user.id}`);
      const data = await res.json();
      if (data.success) {
        // Make sure price is a number
        const formatted = data.cart.map(item => ({
          ...item,
          price: Number(item.price),
          quantity: Number(item.quantity),
        }));
        setCartItems(formatted);
      }
    } catch (err) {
      console.error("Failed to fetch cart:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCart();
  }, [user]);

  if (!user) return <p>Please login to view your cart.</p>;
  if (loading) return <p>Loading cart...</p>;

  // Update quantity
  const updateQuantity = async (cartId, delta) => {
    const item = cartItems.find(i => i.cart_id === cartId);
    if (!item) return;
    const newQty = item.quantity + delta;
    if (newQty < 1) return;

    try {
      await fetch(`http://localhost:8070/api/cart/${cartId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ quantity: newQty }),
      });

      setCartItems(prev =>
        prev.map(i =>
          i.cart_id === cartId ? { ...i, quantity: newQty } : i
        )
      );
    } catch (err) {
      console.error("Failed to update quantity:", err);
    }
  };

  // Remove item
  const removeItem = async (cartId) => {
    try {
      await fetch(`http://localhost:8070/api/cart/${cartId}`, {
        method: "DELETE",
      });
      setCartItems(prev => prev.filter(i => i.cart_id !== cartId));
    } catch (err) {
      console.error("Failed to remove item:", err);
    }
  };

  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  if (cartItems.length === 0) return <p>Your cart is empty!</p>;

  return (
    <div className="cart-container">
      <h1>Your Cart 🛒</h1>
      <div className="cart-items">
        {cartItems.map(item => (
          <div key={item.cart_id} className="cart-card">
            <img
              src={item.product_image}
              alt={item.product_name}
              className="cart-img"
            />
            <div className="cart-info">
              <h3>{item.product_name}</h3>
              <p>₹{item.price.toFixed(2)}</p>
              <div className="cart-qty">
                <button onClick={() => updateQuantity(item.cart_id, -1)}>-</button>
                <span>{item.quantity}</span>
                <button onClick={() => updateQuantity(item.cart_id, 1)}>+</button>
              </div>
              <button
                className="remove-btn"
                onClick={() => removeItem(item.cart_id)}
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>

      <h2>Total: ₹{total.toFixed(2)}</h2>
      <button className="checkout-btn" onClick={() => navigate("/checkout")}>
        Checkout
      </button>
    </div>
  );
}
