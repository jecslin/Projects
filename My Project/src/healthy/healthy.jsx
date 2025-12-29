// src/healthy/Healthy.jsx
import React from "react";
import "./healthy.css";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

// ✅ Healthy Menu (string paths just like BurgerMenu)
export const healthyMenu = [
  {
    id: "h1",
    name: "Quinoa Salad",
    price: 50.99,
    image: "/src/assets/images/Quinoa Salad.jpg",
    description: "A fresh mix of quinoa, veggies, and light dressing for a nutritious meal."
  },
  {
    id: "h2",
    name: "Vegetable Stir-Fry",
    price: 70.99,
    image: "/src/assets/images/Vegetable Stir-Fry.jpg",
    description: "Colorful veggies sautéed lightly for a crisp and healthy dish."
  },
  {
    id: "h3",
    name: "Spinach & Lentil Soup",
    price: 57.99,
    image: "/src/assets/images/Spinach & Lentil Soup.jpg",
    description: "A warm, hearty soup packed with protein-rich lentils and spinach."
  },
  {
    id: "h4",
    name: "Grilled Veggie & Sausage Bowl",
    price: 49.49,
    image: "/src/assets/images/Grilled Veggie & Sausage Bowl.jpg",
    description: "A wholesome bowl of grilled vegetables paired with lean sausage."
  },
  {
    id: "h5",
    name: "Chickpea Salad",
    price: 34.79,
    image: "/src/assets/images/Chickpea Salad.jpg",
    description: "A refreshing salad made with chickpeas, herbs, and fresh veggies."
  },
  {
    id: "h6",
    name: "Sweet Potato Hash",
    price: 54.79,
    image: "/src/assets/images/Sweet Potato Hash.jpg",
    description: "A flavorful mix of sweet potatoes and veggies cooked to perfection."
  },
];

export default function Healthy() {
  const navigate = useNavigate();
  const { user } = useAuth();

  const handleBuy = (product) => {
    if (!user) navigate("/login");
    else navigate("/buy", { state: product });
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
