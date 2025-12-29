import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import axios from "axios"; // Keep axios for the actual API call
import "./Login.css";

export default function Login() {
  const { setUser } = useAuth();
  const navigate = useNavigate();

  const [Email, setEmail] = useState("");
  const [Password, setPassword] = useState("");

  const [error, setError] = useState("");

  const handleLogin = async () => {
    // Clear previous error message
    setError("");

    if (!Email || !Password) {
      setError("Please enter email and password");
      return;
    }

    try {
      const response = await axios.post("http://localhost:8070/login", {
        Email,
        Password,
      });

      if (response.data.success) {
        // Login success
        const user=response.data.user;

        localStorage.setItem("userId",user.id);
        localStorage.setItem("username",user.Username);
        localStorage.setItem("email",user.Email);
        localStorage.setItem("userpic",user.Userpic||"");
        localStorage.setItem("phone",user.Phone);

        setUser(user);

        navigate("/home");
      } else {
        // Login failure - using the message provided by the backend
        // Note: The backend is configured to send "No user found or invalid password"
        setError(response.data.message || "Login failed"); 
      }
    } catch (err) {
      // This catches network errors (e.g., server is down)
      console.error(err);
      setError("Error connecting to server. Please ensure the backend is running on port 8070.");
    }
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-card">
        <h2 className="auth-title">Welcome Back</h2>
        <p className="auth-subtitle">Login to continue ordering your favourite food 🍣🍜</p>

        {error && <p className="error-text">{error}</p>}

        <input
          className="auth-input"
          placeholder="Email Address"
          value={Email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          className="auth-input"
          type="password"
          placeholder="Password"
          value={Password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button className="auth-btn" onClick={handleLogin}>
          Login
        </button>

        <p className="auth-bottom-text">
          Don’t have an account?{" "}
          <span className="auth-link" onClick={() => navigate("/signup")}>
            Signup
          </span>
        </p>
      </div>
    </div>
  );
}