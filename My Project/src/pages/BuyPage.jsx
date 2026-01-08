// src/pages/BuyPage.jsx
import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "./BuyPage.css";

export default function BuyPage() {
    const location = useLocation();
    const navigate = useNavigate();
    const { user } = useAuth();
    const currentUserId = user?.id;

    const product = location.state;

    const [quantity, setQuantity] = useState(1);
    const [address, setAddress] = useState("");
    const [loading, setLoading] = useState(false);

    if (!product) {
        return <h2>No product found. Please select an item from the menu.</h2>;
    }

    const total = (product.price * quantity).toFixed(2);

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
            // 1️⃣ Prepare order data
            const orderData = {
                user_id: currentUserId,
                order_name: product.name,
                product_image: product.image,
                total_amount: parseFloat(total),
                shipping_address: address.trim()
            };

            // Create order
            const orderResponse = await fetch("http://localhost:8070/api/orders/create", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(orderData),
            });

            const orderResult = await orderResponse.json();

            if (!orderResponse.ok || orderResult.success === false) {
                throw new Error(orderResult.message || "Failed to place order.");
            }

            // 2️⃣ Prepare transaction data
            const transactionData = {
                user_id: currentUserId,
                username: user?.Username || "Unknown", // fallback in case username is missing
                product_name: product.name,
                total_amount: parseFloat(total)
            };

            console.log("Sending Transaction Data:", transactionData); // debug

            // Create transaction
            const transactionResponse = await fetch("http://localhost:8070/api/transactions/create", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(transactionData),
            });

            const transactionResult = await transactionResponse.json();

            if (!transactionResponse.ok || transactionResult.success === false) {
                throw new Error(transactionResult.message || "Failed to record transaction.");
            }

            alert(
                `✅ Order Confirmed!\n\n` +
                `Order ID: ${orderResult.orderId}\n` +
                `Item: ${product.name}\n` +
                `Quantity: ${quantity}\n` +
                `Total: ₹${total}\n` +
                `Delivering to: ${address.trim()}`
            );

            // Redirect to order history page
            navigate("/order");

        } catch (error) {
            console.error("Order/Transaction failed:", error);
            alert(`Payment/Order failed! Error: ${error.message}`);
        } finally {
            setLoading(false);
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
                        placeholder="Enter your address"
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                    />

                    <button
                        className="payment-btn"
                        onClick={handlePayment}
                        disabled={loading}
                    >
                        {loading ? "Processing..." : "Proceed to Payment"}
                    </button>
                </div>
            </div>
        </div>
    );
}
