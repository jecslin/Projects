import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import axios from "axios";
import "./Signup.css";

export default function Signup() {
    const { setUser } = useAuth();
    const navigate = useNavigate();

    // State for text fields
    const [users, setUsers] = useState({
        Username: "",
        Email: "",
        Password: "",
        Phone: "",
    });

    // State for file
    const [userpicFile, setUserpicFile] = useState(null);

    // Handle text and file changes
    const handleChange = (e) => {
        const { name, value, files } = e.target;

        if (name === "Userpic") {
            setUserpicFile(files[0]); // Save selected file
        } else {
            setUsers({ ...users, [name]: value });
        }
    };

    // Submit the form with FormData (required for file upload)
    const handleSubmit = async (e) => {
        e.preventDefault();

        // Create FormData for Multer
        const formData = new FormData();
        formData.append("Username", users.Username);
        formData.append("Email", users.Email);
        formData.append("Password", users.Password);
        formData.append("Phone", users.Phone);
        formData.append("Userpic", userpicFile);

        try {
            const response = await axios.post(
                "http://localhost:8070/signup",
                formData,
                {
                    headers: { "Content-Type": "multipart/form-data" },
                }
            );

            alert("User registered successfully!");

            // Save user in context
            setUser({
                id: response.data.id,
                username: users.Username,
                email: users.Email,
                phone: users.Phone,
            });

            // Reset form
            setUsers({
                Username: "",
                Email: "",
                Password: "",
                Phone: "",
            });
            setUserpicFile(null);

            navigate("/");
        } catch (err) {
            console.error("Signup error:", err.response?.data || err.message);
            alert("Signup failed! Check console for details.");
        }
    };

    return (
        <div className="auth-wrapper">
            <div className="auth-card">
                <h2 className="auth-title">Create an Account</h2>

                <form onSubmit={handleSubmit} method="POST" encType="multipart/form-data">

                    <input
                        className="auth-input"
                        name="Username"
                        placeholder="Username"
                        value={users.Username}
                        onChange={handleChange}
                        required
                    />

                    <input
                        className="auth-input"
                        type="file"
                        name="Userpic"
                        onChange={handleChange}
                        required
                    />

                    <input
                        className="auth-input"
                        name="Email"
                        placeholder="Email"
                        value={users.Email}
                        onChange={handleChange}
                        required
                    />

                    <input
                        className="auth-input"
                        name="Phone"
                        placeholder="Phone"
                        value={users.Phone}
                        onChange={handleChange}
                        required
                    />

                    <input
                        className="auth-input"
                        type="password"
                        name="Password"
                        placeholder="Password"
                        value={users.Password}
                        onChange={handleChange}
                        required
                    />

                    <button className="auth-btn" type="submit">
                        Sign Up
                    </button>
                </form>
            </div>
        </div>
    );
}
