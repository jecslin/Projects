// src/pages/BrowseAll.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom"; 
import { useAuth } from "../context/AuthContext.jsx"; 
import "./BrowseAll.css";

// --- Menu Imports ---
import { japaneseMenu } from "../japanese/Japanese";
import { indianMenu } from "../indian/Indian";
import { koreanMenu } from "../Korean/Korean";
import { chineseMenu } from "../chinese/chinese";
import { healthyMenu } from "../healthy/healthy";
import { pizzaMenu } from "../Pizza/Pizza";
import { burgerMenu } from "../burger/BurgerMenu";
// -------------------------------------------------------

const categories = [
    { name: "All", items: [...japaneseMenu, ...indianMenu, ...koreanMenu, ...chineseMenu, ...healthyMenu, ...pizzaMenu, ...burgerMenu] },
    { name: "Japanese", items: japaneseMenu },
    { name: "Indian", items: indianMenu },
    { name: "Korean", items: koreanMenu },
    { name: "Chinese", items: chineseMenu },
    { name: "Healthy", items: healthyMenu },
    { name: "Pizza", items: pizzaMenu },
    { name: "Burger", items: burgerMenu },
];

export default function BrowseAll() {
    const [selectedCategory, setSelectedCategory] = useState(categories[0]);
    const navigate = useNavigate();
    const { user } = useAuth(); 

    const API_BASE = "http://localhost:8070/api/cart"; // Backend cart endpoint

    // Buy Now
    const handleBuy = (product) => {
        if (!user) {
            navigate("/login");
        } else {
            navigate("/buy", { state: product });
        }
    };

    // Add to Cart
    const handleAddToCart = async (product) => {
        if (!user) {
            navigate("/login");
            return;
        }

        try {
            const res = await fetch(`${API_BASE}`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    user_id: user.id,
                    product_id: product.id,
                    product_name: product.name,
                    product_image: product.image,
                    price: product.price,
                    quantity: 1
                }),
            });

            const data = await res.json();

            if (data.success) {
                alert("Item added to cart 🛒");
            } else {
                alert("Failed to add to cart: " + data.message);
            }
        } catch (err) {
            console.error("Error adding to cart:", err);
            alert("Something went wrong. Please try again.");
        }
    };

    return (
        <div className="browse-all">
            <h1 style={{ textAlign: "center", marginTop: "20px" }}>All Dishes</h1>

            {/* Category Filter Buttons */}
            <div className="category-bar">
                {categories.map((cat) => (
                    <button
                        key={cat.name}
                        className={`category-btn ${selectedCategory.name === cat.name ? "active" : ""}`}
                        onClick={() => setSelectedCategory(cat)}
                    >
                        {cat.name}
                    </button>
                ))}
            </div>

            {/* Menu Items */}
            <div className="all-menu-container">
                {selectedCategory.items.map((item) => (
                    <div key={item.id} className="menu-card">
                        <img src={item.image} alt={item.name} className="menu-img" />
                        <h3>{item.name}</h3>
                        <p>{item.description}</p>
                        <h4>₹{item.price.toFixed(2)}</h4>

                        <div className="menu-actions">
                            <button className="buy-btnb" onClick={() => handleBuy(item)}>Buy Now</button>
                            <button className="cart-btnb" onClick={() => handleAddToCart(item)}>Add to Cart</button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
