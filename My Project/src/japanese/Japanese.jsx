// src/Japanese.jsx
import React from "react";
import "./JapaneseMenu.css";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

// Japanese Menu
export const japaneseMenu = [
  { id: "j1", name: "Sushi", price: 400, image: "/src/assets/images/Sushi.jpg", description: "Fresh vinegared rice paired with seafood or vegetables." },
  { id: "j2", name: "Ramen", price: 400, image: "/src/assets/images/Ramen.jpg", description: "Noodle soup served in a rich, flavorful broth with toppings." },
  { id: "j3", name: "Tempura", price: 500, image: "/src/assets/images/Tempura.jpg", description: "Crisp, light-battered fried seafood or vegetables." },
  { id: "j4", name: "Takoyaki", price: 350, image: "/src/assets/images/Takoyaki.jpg", description: "Soft octopus-filled balls topped with savory sauces." },
  { id: "j5", name: "Okonomiyaki", price: 550, image: "/src/assets/images/Okonomiyaki.jpg", description: "Savory Japanese pancake with veggies, meat, and toppings." },
  { id: "j6", name: "Tonkatsu", price: 600, image: "/src/assets/images/Tonkatsu.jpg", description: "Breaded and deep-fried pork cutlet served with tangy sauce." },
  { id: "j7", name: "Sashimi", price: 1500, image: "/src/assets/images/Sashimi.jpg", description: "7 thin slices of fresh raw fish served with soy and wasabi." }
];

export default function Japanese({ refreshCart }) {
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

  // Add to Cart (backend)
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
          user_id: user.id,           // Authenticated user's ID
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
    <div className="menu-container">
      <h1 className="menu-title">Japanese Food Menu</h1>

      <div className="menu-list">
        {japaneseMenu.map((item) => (
          <div key={item.id} className="menu-card-wide">
            <img src={item.image} alt={item.name} className="menu-img-wide" />

            <div className="menu-info">
              <h3 className="menu-name">{item.name}</h3>
              <p className="menudescription">{item.description}</p>
              <h4 className="menu-price">₹{item.price}</h4>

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
