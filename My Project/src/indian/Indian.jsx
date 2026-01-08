// src/Indian.jsx
import React from "react";
import "./indianmenu.css";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

// Indian Menu
export const indianMenu = [
  { id: "i1", name: "Biryani", price: 250, image: "/src/assets/images/Biryani.jpg", description: "Flavorful rice dish made with basmati rice, spices, and meat or vegetables." },
  { id: "i2", name: "Paneer Tikka", price: 70, image: "/src/assets/images/Paneer-Tikka.jpg", description: "Marinated paneer grilled until smoky and flavorful." },
  { id: "i3", name: "Masala Dosa", price: 30, image: "/src/assets/images/Masala-Dosa.jpg", description: "Crispy South Indian crepe filled with spiced potatoes, served with chutney and sambar." },
  { id: "i4", name: "Idli & Sambar", price: 10, image: "/src/assets/images/Idli-Sambar.jpg", description: "Steamed rice cakes served with lentil stew called sambar." },
  { id: "i5", name: "Butter Chicken", price: 90, image: "/src/assets/images/Butter-Chicken.jpg", description: "Tender chicken cooked in a rich, creamy tomato-based sauce." },
  { id: "i6", name: "Chappathi", price: 20, image: "/src/assets/images/Chappathy.jpg", description: "Soft, round Indian flatbread made from whole wheat flour." },
  { id: "i7", name: "Pazhampori Beef", price: 80, image: "/src/assets/images/pazhampori-beef.jpg", description: "Sweet banana fritters served with spicy beef fry or curry." }
];

export default function Indian({ refreshCart }) {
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
          user_id: user.id,           // Authenticated user's id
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
    <div className="menu-container1">
      <h1 className="menu-title1">Indian Food Menu</h1>

      <div className="menu-list">
        {indianMenu.map((item) => (
          <div key={item.id} className="menu-card-widei">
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
