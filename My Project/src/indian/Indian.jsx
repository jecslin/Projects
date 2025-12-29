// src/indian/Indian.jsx
import React from "react";
import "./indianmenu.css";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

// ✅ Indian menu using string-based image paths (no imports)
export const indianMenu = [
  {
    id: "i1",
    name: "Biryani",
    price: 250,
    image: "/src/assets/images/Biryani.jpg",
    description: "Flavorful rice dish made with basmati rice, spices, and meat or vegetables."
  },
  {
    id: "i2",
    name: "Paneer Tikka",
    price: 70,
    image: "/src/assets/images/Paneer-Tikka.jpg",
    description: "Marinated paneer grilled until smoky and flavorful."
  },
  {
    id: "i3",
    name: "Masala Dosa",
    price: 30,
    image: "/src/assets/images/Masala-Dosa.jpg",
    description: "Crispy South Indian crepe filled with spiced potatoes, served with chutney and sambar."
  },
  {
    id: "i4",
    name: "Idli & Sambar",
    price: 10,
    image: "/src/assets/images/Idli-Sambar.jpg",
    description: "Steamed rice cakes served with lentil stew called sambar."
  },
  {
    id: "i5",
    name: "Butter Chicken",
    price: 90,
    image: "/src/assets/images/Butter-Chicken.jpg",
    description: "Tender chicken cooked in a rich, creamy tomato-based sauce."
  },
  {
    id: "i6",
    name: "Chappathi",
    price: 20,
    image: "/src/assets/images/Chappathy.jpg",
    description: "Soft, round Indian flatbread made from whole wheat flour."
  },
  {
    id: "i7",
    name: "Pazhampori Beef",
    price: 80,
    image: "/src/assets/images/pazhampori-beef.jpg",
    description: "Sweet banana fritters served with spicy beef fry or curry."
  },
];

export default function Indian() {
  const navigate = useNavigate();
  const { user } = useAuth();

  const handleBuy = (product) => {
    if (!user) navigate("/login");
    else navigate("/buy", { state: product });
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
