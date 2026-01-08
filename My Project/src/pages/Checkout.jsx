// src/pages/Checkout.jsx
import React, { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import "./Checkout.css";

export default function Checkout() {
  const { user } = useAuth();
  const currentUserId = user?.id;

  const [cartItems, setCartItems] = useState([]);
  const [address, setAddress] = useState("");
  const [loading, setLoading] = useState(false);

  // 1️⃣ Fetch user cart from DB
  useEffect(() => {
    if (!currentUserId) return;

    const fetchCart = async () => {
      try {
        const res = await fetch(`http://localhost:8070/api/cart/${currentUserId}`);
        const data = await res.json();

        if (!res.ok || !data.success) throw new Error(data.message || "Failed to fetch cart");

        setCartItems(data.cart);
      } catch (err) {
        console.error("Failed to fetch cart:", err);
      }
    };

    fetchCart();
  }, [currentUserId]);

  // 2️⃣ Update quantity in DB
  const updateQuantity = async (cartId, newQty) => {
    if (newQty < 1) return;

    try {
      const res = await fetch(`http://localhost:8070/api/cart/${cartId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ quantity: newQty }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) throw new Error(data.message);

      setCartItems(prev =>
        prev.map(item =>
          item.cart_id === cartId ? { ...item, quantity: newQty } : item
        )
      );
    } catch (err) {
      console.error("Quantity update failed:", err);
    }
  };

  // 3️⃣ Remove item from cart
  const removeItem = async (cartId) => {
    try {
      const res = await fetch(`http://localhost:8070/api/cart/${cartId}`, { method: "DELETE" });
      const data = await res.json();
      if (!res.ok || !data.success) throw new Error(data.message);

      setCartItems(prev => prev.filter(item => item.cart_id !== cartId));
    } catch (err) {
      console.error("Remove item failed:", err);
    }
  };

  // 4️⃣ Calculate total amount
  const totalAmount = cartItems
    .reduce((sum, item) => sum + item.price * item.quantity, 0)
    .toFixed(2);

  // 5️⃣ Handle payment and create orders & transactions
  const handlePayment = async () => {
    if (!currentUserId) {
      alert("Error: You must be logged in to place an order.");
      return;
    }

    if (!address.trim()) {
      alert("Please enter a valid delivery address.");
      return;
    }

    setLoading(true);

    try {
      // Loop through cart items and create order + transaction for each
      for (const item of cartItems) {
        const orderData = {
          user_id: currentUserId,
          order_name: item.product_name,
          product_image: item.product_image,
          total_amount: parseFloat((item.price * item.quantity).toFixed(2)),
          shipping_address: address.trim(),
          quantity: item.quantity,
        };

        // 1️⃣ Create Order
        const orderResponse = await fetch("http://localhost:8070/api/orders/create", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(orderData),
        });

        const orderResult = await orderResponse.json();
        if (!orderResponse.ok || orderResult.success === false) {
          throw new Error(orderResult.message || "Failed to place order.");
        }

        // 2️⃣ Record Transaction
        const transactionData = {
          user_id: currentUserId,
          username: user?.Username || "Unknown",
          product_name: item.product_name,
          total_amount: parseFloat((item.price * item.quantity).toFixed(2)),
        };

        const transactionResponse = await fetch(
          "http://localhost:8070/api/transactions/create",
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(transactionData),
          }
        );

        const transactionResult = await transactionResponse.json();
        if (!transactionResponse.ok || transactionResult.success === false) {
          throw new Error(transactionResult.message || "Failed to record transaction.");
        }
      }

      // 3️⃣ Clear cart after successful payment
      await fetch(`http://localhost:8070/api/cart/user/${currentUserId}`, { method: "DELETE" });

      alert(`✅ Order Confirmed!\nGrand Total: ₹${totalAmount}\nDelivering to: ${address.trim()}`);
      setCartItems([]);
      setAddress("");

    } catch (error) {
      console.error("Order/Transaction failed:", error);
      alert(`Payment/Order failed! Error: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  if (cartItems.length === 0) {
    return (
      <div className="checkout-empty">
        <h2>Your cart is empty. Please add items to proceed.</h2>
      </div>
    );
  }

  return (
    <div className="full">
      <div className="buy-container">
        {/* Cart Items */}
        <div className="checkout-items">
          {cartItems.map((item) => (
            <div key={item.cart_id} className="product-box">
              <img src={item.product_image} className="product-img" alt={item.product_name} />
              <h2 className="product-name">{item.product_name}</h2>
              <p className="product-price">Price: <strong>₹{item.price}</strong></p>
              <p className="total-price">Total: <strong>₹{(item.price * item.quantity).toFixed(2)}</strong></p>

              <label>Quantity</label>
              <input
                type="number"
                min="1"
                value={item.quantity}
                onChange={(e) => updateQuantity(item.cart_id, Number(e.target.value))}
              />

              <button className="remove-btn" onClick={() => removeItem(item.cart_id)}>
                Remove
              </button>
            </div>
          ))}
        </div>

        {/* Checkout Form */}
        <div className="form-box">
          <label>Delivery Address</label>
          <textarea
            placeholder="Enter your address"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
          />

          <p className="grand-total">Grand Total: <strong>₹{totalAmount}</strong></p>

          <button className="payment-btn" onClick={handlePayment} disabled={loading}>
            {loading ? "Processing..." : "Proceed to Payment"}
          </button>
        </div>
      </div>
    </div>
  );
}
