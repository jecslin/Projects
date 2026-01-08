// src/Healthy.jsx
import React from "react";
import "./healthy.css";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

// Healthy Menu
export const healthyMenu = [
  { id: "h1", name: "Quinoa Salad", price: 50.99, image: "/src/assets/images/Quinoa Salad.jpg", description: "A fresh mix of quinoa, veggies, and light dressing for a nutritious meal." },
  { id: "h2", name: "Vegetable Stir-Fry", price: 70.99, image: "/src/assets/images/Vegetable Stir-Fry.jpg", description: "Colorful veggies sautéed lightly for a crisp and healthy dish." },
  { id: "h3", name: "Spinach & Lentil Soup", price: 57.99, image: "/src/assets/images/Spinach & Lentil Soup.jpg", description: "A warm, hearty soup packed with protein-rich lentils and spinach." },
  { id: "h4", name: "Grilled Veggie & Sausage Bowl", price: 49.49, image: "/src/assets/images/Grilled Veggie & Sausage Bowl.jpg", description: "A wholesome bowl of grilled vegetables paired with lean sausage." },
  { id: "h5", name: "Chickpea Salad", price: 34.79, image: "/src/assets/images/Chickpea Salad.jpg", description: "A refreshing salad made with chickpeas, herbs, and fresh veggies." },
  { id: "h6", name: "Sweet Potato Hash", price: 54.79, image: "/src/assets/images/Sweet Potato Hash.jpg", description: "A flavorful mix of sweet potatoes and veggies cooked to perfection." }
];

export default function Healthy({ refreshCart }) {
  const navigate = useNavigate();
  const { user } = useAuth();
  const API_BASE = "http://localhost:8070/api/cart"; 

  // Buy Now
  const handleBuy = (product) => {
    if (!user) {
      navigate("/login");
    } else {
      navigate("/buy", { state: product });
    }
  };

  // Add to Cart (backend integration)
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
          user_id: user.id,           // Must match your AuthContext user id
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
        if (refreshCart) refreshCart(); // optional: refresh cart page
      } else {
        alert("Failed to add to cart: " + data.message);
      }
    } catch (err) {
      console.error("Error adding to cart:", err);
      alert("Something went wrong. Please try again.");
    }
  };

  return (
    <div className="menu-containerh">
      <h1 className="menu-titleh">Healthy Food Menu</h1>

      <div className="menu-list">
        {healthyMenu.map((item) => (
          <div key={item.id} className="menu-card-wideh">
            <img src={item.image} alt={item.name} className="menu-img-wide" />

            <div className="menu-info">
              <h3 className="menu-name">{item.name}</h3>
              <h5 className="menudescription">{item.description}</h5>

              <div className="menu-price">₹{item.price.toFixed(2)}</div>

              <div className="menu-actions">
                <button className="buy-btn" onClick={() => handleBuy(item)}>Buy Now</button>
                <button className="cart-btn" onClick={() => handleAddToCart(item)}>Add to Cart</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
