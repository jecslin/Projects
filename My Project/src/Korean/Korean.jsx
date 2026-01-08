// src/Korean.jsx
import React from "react";
import "./Korean.css";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

// Korean Menu
export const koreanMenu = [
  { id: "k1", name: "Kimchi", price: 50.99, image: "/src/assets/images/Kimchijpg.jpg", description: "Fresh, fermented cabbage served with spices and seasonings." },
  { id: "k2", name: "Bibimbap", price: 70.99, image: "/src/assets/images/Bibimbap.jpg", description: "Mixed rice with vegetables, egg, and spicy gochujang sauce." },
  { id: "k3", name: "Bulgogi (불고기)", price: 57.99, image: "/src/assets/images/Bulgogi.jpg", description: "Marinated thin beef slices grilled or stir-fried with vegetables." },
  { id: "k4", name: "Jajangmyeon (짜장면)", price: 49.49, image: "/src/assets/images/Jajangmyeon.jpg", description: "Noodles in rich black bean sauce with vegetables and meat." },
  { id: "k5", name: "Tteokbokki (떡볶이)", price: 34.79, image: "/src/assets/images/Tteokbokki.jpg", description: "Spicy stir-fried rice cakes with fish cakes and sauce." },
  { id: "k6", name: "Samgyeopsal (삼겹살)", price: 54.79, image: "/src/assets/images/Samgyeopsal.jpg", description: "Grilled pork belly served with lettuce and dipping sauces." },
  { id: "k7", name: "Korean Fried Chicken", price: 94.79, image: "/src/assets/images/Korean fried chicken.jpg", description: "Crispy fried chicken coated in sweet and spicy Korean sauce." }
];

export default function Korean({ refreshCart }) {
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
      const res = await fetch(API_BASE, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          user_id: user.id,          // Authenticated user's ID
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
        if (refreshCart) refreshCart(); // optional callback to refresh cart page
      } else {
        alert("Failed to add to cart: " + data.message);
      }
    } catch (err) {
      console.error("Error adding to cart:", err);
      alert("Something went wrong. Please try again.");
    }
  };

  return (
    <div className="menu-containerk">
      <h1 className="menu-title">Korean Food Menu</h1>

      <div className="menu-list">
        {koreanMenu.map((item) => (
          <div key={item.id} className="menu-card-wide">
            <img src={item.image} alt={item.name} className="menu-img-wide" />

            <div className="menu-info">
              <h3 className="menu-name">{item.name}</h3>
              <p className="menudescription">{item.description}</p>
              <h4 className="menu-price">₹{item.price.toFixed(2)}</h4>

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
