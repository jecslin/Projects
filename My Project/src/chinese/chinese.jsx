import React from "react";
import "./chinese.css";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

// Chinese Menu
export const chineseMenu = [
  { id: "c1", name: "Kung Pao Chicken", price: 50.99, image: "/src/assets/images/Kung Pao Chicken.jpg", description: "Spicy stir-fried chicken with peanuts and vegetables." },
  { id: "c2", name: "Sweet and Sour Pork", price: 70.99, image: "/src/assets/images/Sweet and Sour Pork.jpg", description: "Crispy pork tossed in sweet and tangy sauce." },
  { id: "c3", name: "Mapo Tofu", price: 57.99, image: "/src/assets/images/Mapo Tofu.jpg", description: "Silky tofu cooked in spicy Sichuan chili sauce." },
  { id: "c4", name: "Peking Duck", price: 49.49, image: "/src/assets/images/Peking Duck.jpg", description: "Crispy roasted duck served with pancakes and hoisin." },
  { id: "c5", name: "Chow Mein", price: 34.79, image: "/src/assets/images/Chow Mein.jpg", description: "Stir-fried noodles with vegetables and sauces." },
  { id: "c6", name: "Sichuan Hot and Sour Soup", price: 54.79, image: "/src/assets/images/Sichuan Hot and Sour Soup.jpg", description: "Spicy and tangy soup with tofu and mushrooms." },
  { id: "c7", name: "Hot Pot", price: 94.79, image: "/src/assets/images/Hot Pot.jpg", description: "Interactive meal with meats and veggies cooked in broth." }
];

export default function Chinese({ refreshCart }) {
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
          user_id: user.id,         // Make sure AuthContext provides user.id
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
        if (refreshCart) refreshCart(); // refresh cart page if needed
      } else {
        alert("Failed to add to cart: " + data.message);
      }
    } catch (err) {
      console.error("Error adding to cart:", err);
      alert("Something went wrong. Please try again.");
    }
  };

  return (
    <div className="menu-containerc">
      <h1 className="menu-titlec">Chinese Food Menu</h1>

      <div className="menu-list">
        {chineseMenu.map((item) => (
          <div key={item.id} className="menu-card-widec">
            <img src={item.image} alt={item.name} className="menu-img-wide" />

            <div className="menu-info">
              <h3 className="menu-name">{item.name}</h3>
              <h5 className="menudescription">{item.description}</h5>

              <div className="menu-price">₹{item.price.toFixed(2)}</div>

              <div className="menu-actions">
                <button className="buy-btn1" onClick={() => handleBuy(item)}>Buy Now</button>
                <button className="cart-btn1" onClick={() => handleAddToCart(item)}>Add to Cart</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
