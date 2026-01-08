// src/Pizza.jsx
import React from "react";
import "./pizza.css";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

// Pizza Menu
export const pizzaMenu = [
  { id: "p1", name: "Margherita Pizza", price: 50.99, image: "/src/assets/images/Margherita Pizza.jpg", description: "Classic pizza topped with fresh tomatoes, mozzarella, and basil." },
  { id: "p2", name: "Pepperoni Pizza", price: 70.99, image: "/src/assets/images/Pepperoni Pizza.jpg", description: "Loaded with spicy pepperoni slices and melted mozzarella cheese." },
  { id: "p3", name: "Veggie Supreme", price: 57.99, image: "/src/assets/images/Veggie Supreme Pizza.jpg", description: "A colorful mix of fresh vegetables on a cheesy, flavorful base." },
  { id: "p4", name: "BBQ Chicken Pizza", price: 49.49, image: "/src/assets/images/BBQ Chicken Pizza.jpg", description: "Smoky BBQ sauce topped with tender chicken and melted cheese." },
  { id: "p5", name: "Four Cheese Pizza", price: 34.79, image: "/src/assets/images/Four Cheese Pizza .jpg", description: "A rich blend of four cheeses for a creamy, indulgent flavor." },
  { id: "p6", name: "Hawaiian Pizza", price: 54.79, image: "/src/assets/images/Hawaiian Pizza.jpg", description: "A sweet and savory combo of ham, pineapple, and melted cheese." },
  { id: "p7", name: "Paneer Tikka Pizza", price: 94.79, image: "/src/assets/images/Paneer Tikka Pizza.jpg", description: "Indian-style pizza topped with spicy paneer tikka and veggies." }
];

export default function Pizza({ refreshCart }) {
  const navigate = useNavigate();
  const { user } = useAuth();
  const API_BASE = "http://localhost:8070/api/cart"; // backend cart API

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
        if (refreshCart) refreshCart(); // optional callback to update cart page
      } else {
        alert("Failed to add to cart: " + data.message);
      }
    } catch (err) {
      console.error("Error adding to cart:", err);
      alert("Something went wrong. Please try again.");
    }
  };

  return (
    <div className="menu-containerp">
      <h1 className="menu-titlep">Pizza Menu</h1>

      <div className="menu-list">
        {pizzaMenu.map((item) => (
          <div key={item.id} className="menu-card-widep">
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
