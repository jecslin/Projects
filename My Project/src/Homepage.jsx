import React from "react";
import "./HomePage.css";
import dishImage from "./assets/images/burger.png";
import background from "./assets/images/dark-food-bg.jpg";
import { Link } from "react-router-dom";
import InstagramIcon from "@mui/icons-material/Instagram";
import FacebookIcon from "@mui/icons-material/Facebook";
import GitHubIcon from '@mui/icons-material/GitHub';
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import logo from "./assets/images/logo1.png";
import profile from "./assets/images/img.jpeg"
import Category from "./Category";
import { useAuth } from "./context/AuthContext.jsx";

const HomePage = () => {
  const { user }=useAuth();
  return (
    <>
      <div className="hero-container">
        {/* Background */}
        <div
          className="background-food-image"
          style={{ backgroundImage: `url(${background})` }}
        ></div>

        {/* Header */}
        <div className="header">
          <div className="logo">Bite Hub</div>
          <img className="Logo" src={logo} alt="Logo" />

          <nav className="nav-menu">
            <Link to="/home">Home</Link>
            <Link to="/cart">Cart</Link>
            <Link to="/browse">Foods</Link>
            <Link to="/order">Order</Link>
            <Link to="/user">User</Link>
          </nav>

          <div className="you">
            <Link to="/user">
             <img
            className="pic"
            src={
              user?.Userpic
                ? `http://localhost:8070/uploads/${user.Userpic}`
                : "/default-avatar.png"
            }
            alt="Profile"
          />
            </Link>
          </div>
        </div>

        {/* Content */}
        <div className="content-wrapper">
          <div className="white-card">
            <div className="hero-content">
              <h1>Craving Something Delicious?</h1>

              <p className="body-text">
                Let your cravings guide you to something truly satisfying.We bring fresh, flavorful meals straight to you—anytime, anywhere.
              </p>

              <Link to="/browse">
              <button className="br-btn">BROWSE 🔍</button>
              </Link>
            </div>

            <div className="dish-image-wrapper">
              <img src={dishImage} alt="Dish" className="dish-image" />
            </div>

            <div className="category-section-container">
              <h2>Explore by Category</h2>
              <div className="cat">
                <Category />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Social Icons */}
      <aside className="social-icons">
        <a href="https://www.instagram.com/_jecs_________?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw=="><InstagramIcon /></a>
        <a href="#"><FacebookIcon /></a>
       <a href="https://github.com/jecslin"><GitHubIcon /></a>
        <a href="https://www.linkedin.com/in/jecslin-jeo-424a38395?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"><LinkedInIcon /></a>
      </aside>
    </>
  );
};

export default HomePage;
