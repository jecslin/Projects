// src/pages/BuyPage.jsx
import React, { useState } from "react";
import { useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "./BuyPage.css";

export default function BuyPage() {
    const location = useLocation();
    const { user } = useAuth();
    const currentUserId = user?.id;

    const product = location.state;

    const [quantity, setQuantity] = useState(1);
    const [address, setAddress] = useState("");

    if (!product) {
        return <h2>No product found. Please select an item from the menu.</h2>;
    }

    const total = (product.price * quantity).toFixed(2);

    const handlePayment = async () => {
        if (!currentUserId) {
            alert("Error: User must be logged in to place an order.");
            return;
        }

        if (!address.trim()) {
            alert("Please enter a valid delivery address.");
            return;
        }

        const orderData = {
            user_id: currentUserId,
            order_name: product.name,         // ✅ product name
            product_image: product.image,     // ✅ image URL
            total_amount: parseFloat(total),
            shipping_address: address.trim()
        };

        try {
            const response = await fetch("http://localhost:8070/api/orders/create", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(orderData),
            });

            const result = await response.json();

            if (!response.ok || result.success === false) {
                throw new Error(result.message || "Failed to place order.");
            }

            alert(
                `Order Confirmed! (Order ID: ${result.orderId})\n\n` +
                `Item: ${product.name}\n` +
                `Total: ₹${total}\n` +
                `Delivering to: ${address.trim()}`
            );

        } catch (error) {
            console.error("Order placement failed:", error);
            alert(`Payment/Order failed! Error: ${error.message}`);
        }
    };

    return (
        <div className="full">
            <div className="buy-container">
                <div className="product-box">
                    <img src={product.image} className="product-img" alt={product.name} />
                    <h2 className="product-name">{product.name}</h2>
                    <p className="product-price">Price: <strong>₹{product.price}</strong></p>
                    <p className="total-price">Total: <strong>₹{total}</strong></p>
                </div>

                <div className="form-box">
                    <label>Quantity</label>
                    <input
                        type="number"
                        min="1"
                        value={quantity}
                        onChange={(e) => setQuantity(Number(e.target.value))}
                    />

                    <label>Delivery Address</label>
                    <textarea
                        placeholder="Enter your Address"
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                    />

                    <button className="payment-btn" onClick={handlePayment}>
                        Proceed to Payment
                    </button>
                </div>
            </div>
        </div>
    );
}
