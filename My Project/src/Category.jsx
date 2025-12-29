import React from 'react';
import './Category.css';
import { useNavigate } from "react-router-dom";


const Category = () => {
  const navigate = useNavigate();

  const categories = [
    { id: 1, name: 'Indian', icon: '🍛', color: '#FF8A65', path: "/indian" },
    { id: 2, name: 'Healthy', icon: '🥗', color: '#76FF03', path: "/healthy" },
    { id: 3, name: 'Pizza', icon: '🍕', color: '#FF3D00', path: "/pizza" },
    { id: 4, name: 'Burger', icon: '🍔', color: '#FFC107', path: "/burger" },
    { id: 5, name: 'Korean', icon: '🍜', color: '#546E7A', path: "/korean" },
    { id: 6, name: 'Chinese', icon: '🥢', color: '#C62828', path: "/chinese" },
    { id: 7, name: 'Japanese', icon: '🍣', color: '#7B1FA2', path: "/japanese" },
  ];

  return (
    <div className="category-section">
      <div className="category-list">
        {categories.map((cat) => (
          <div 
            key={cat.id} 
            className="category-item"
            onClick={() => navigate(cat.path)}   
            style={{ cursor: "pointer" }}
          >
            <div 
              className="category-card" 
              style={{ backgroundColor: cat.color }}
            >
              <span className="category-icon">{cat.icon}</span>
            </div>
            <span className="category-name">{cat.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Category;
