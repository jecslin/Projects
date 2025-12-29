// src/pages/BurgerMenu.jsx
import React from "react";
import "./BurgerMenu.css";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export const burgerMenu = [
  {
    id: "b1",
    name: "BBQ Burger",
    price: 25.99,
    image: "/src/assets/images/BBQ Burger.jpg",
    description: "Juicy grilled patty topped with smoky BBQ sauce and fresh veggies."
  },
  {
    id: "b2",
    name: "Mushroom Swiss Burger",
    price: 22.99,
    image: "/src/assets/images/Mushroom Swiss Burger.jpg",
    description: "Savory mushrooms and melted Swiss cheese over a tender burger patty."
  },
  {
    id: "b3",
    name: "Paneer Burger",
    price: 27.99,
    image: "/src/assets/images/Paneer Burger.jpg",
    description: "Crispy paneer patty layered with spices, veggies, and creamy sauce."
  },
  {
    id: "b4",
    name: "Cheese Burger",
    price: 29.49,
    image: "/src/assets/images/Cheese Burger.jpg",
    description: "Classic cheesy goodness with a soft bun and a perfectly cooked patty."
  },
  {
    id: "b5",
    name: "Veggie Burger",
    price: 24.79,
    image: "/src/assets/images/Classic Veggie Burger.jpg",
    description: "Wholesome veggie patty served with fresh lettuce, tomato, and sauce."
  }
];

export default function BurgerMenu() {
  const navigate = useNavigate();
  const { user } = useAuth();

  const handleBuy = (product) => {
    if (!user) {
      navigate("/login");
    } else {
      navigate("/buy", { state: product });
    }
  };

  return (
    <div className="menu-container2">
      <h1 className="menu-title">Burger Menu</h1>

      <div className="menu-list">
        {burgerMenu.map((item) => (
          <div key={item.id} className="menu-card-wide">
            <img src={item.image} alt={item.name} className="menu-img-wide" />

            <div className="menu-info">
              <h3 className="menu-name">{item.name}</h3>
              <h5 className="menudescription">{item.description}</h5>
              <div className="menu-price">₹{item.price.toFixed(2)}</div>

              <button className="buy-btn" onClick={() => handleBuy(item)}>
                Buy Now
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
