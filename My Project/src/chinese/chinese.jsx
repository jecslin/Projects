// src/chinese/Chinese.jsx
import React from "react";
import "./chinese.css";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

// ✅ Chinese Menu (using string image paths like BurgerMenu)
export const chineseMenu = [
  {
    id: "c1",
    name: "Kung Pao Chicken",
    price: 50.99,
    image: "/src/assets/images/Kung Pao Chicken.jpg",
    description: "Fresh vinegared rice rolls paired with seafood or vegetables."
  },
  {
    id: "c2",
    name: "Sweet and Sour Pork",
    price: 70.99,
    image: "/src/assets/images/Sweet and Sour Pork.jpg",
    description: "Warm noodle soup served with rich broth, veggies, and toppings."
  },
  {
    id: "c3",
    name: "Mapo Tofu",
    price: 57.99,
    image: "/src/assets/images/Mapo Tofu.jpg",
    description: "Crispy, light-battered fried seafood or vegetables."
  },
  {
    id: "c4",
    name: "Peking Duck",
    price: 49.49,
    image: "/src/assets/images/Peking Duck.jpg",
    description: "Soft, savory octopus-filled balls topped with sauces."
  },
  {
    id: "c5",
    name: "Chow Mein",
    price: 34.79,
    image: "/src/assets/images/Chow Mein.jpg",
    description: "Savory pancake mixed with veggies, meat, and tasty toppings."
  },
  {
    id: "c6",
    name: "Sichuan Hot and Sour Soup",
    price: 54.79,
    image: "/src/assets/images/Sichuan Hot and Sour Soup.jpg",
    description: "Crispy breaded pork cutlet served with tangy sauce."
  },
  {
    id: "c7",
    name: "Hot Pot",
    price: 94.79,
    image: "/src/assets/images/Hot Pot.jpg",
    description: "Thinly sliced fresh raw fish served with soy and wasabi."
  },
];

export default function Chinese() {
  const navigate = useNavigate();
  const { user } = useAuth();

  const handleBuy = (product) => {
    if (!user) navigate("/login");
    else navigate("/buy", { state: product });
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
