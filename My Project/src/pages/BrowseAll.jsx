// src/pages/BrowseAll.jsx
import React, { useState } from "react"; // NOTE: Removed 'useContext'
import { useNavigate } from "react-router-dom"; 
import { useAuth } from "../context/AuthContext.jsx"; // <-- Using your custom hook
import "./BrowseAll.css";

// --- Menu Imports (Assuming these paths are correct) ---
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
    
    // Initialize the navigation function
    const navigate = useNavigate(); 
    
    // Access user state from the AuthContext using your custom hook
    const { user } = useAuth(); 

    // Define the handler inside the component so it can use 'navigate' and 'user'
    const handleBuy = (product) => {
    // If user is NOT logged in → go to SIGNUP instead of login
    if (!user) {
        navigate("/login");
    } else {
        navigate("/buy", { state: product });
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
                        <h4>₹{item.price}</h4>
                        <button className="buy-btn" onClick={() => handleBuy(item)}>Buy Now</button>
                    </div>
                ))}
            </div>
        </div>
    );
}