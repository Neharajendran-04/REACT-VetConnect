import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaPaw } from "react-icons/fa";
import { loginApi } from "../../services/apiServices";
import "./Login.css";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    // Clear previous message
    setMessage("");
    setMessageType("");

    try {
      const response = await loginApi({ email, password });

      if (response.data.length > 0) {
        const loggedInUser = response.data[0];

        // Save logged-in user
        localStorage.setItem(
          "loggedInUser",
          JSON.stringify(loggedInUser)
        );

        // Redirect based on role
        if (loggedInUser.role === "user") {
          navigate("/user/dashboard");
        } else if (loggedInUser.role === "admin") {
          navigate("/admin/dashboard");
        } else {
          setMessage(
            "Invalid user role. Please contact the administrator."
          );
          setMessageType("error");
        }
      } else {
        setMessage("Invalid email or password.");
        setMessageType("error");
      }
    } catch (error) {
      console.error("Login error:", error);

      setMessage("Something went wrong. Please try again.");
      setMessageType("error");
    }
  };

  return (
    <div className="login-page">
      <div className="login-card">

        <Link to="/" className="back-home">
          ← Back to Home
        </Link>

        <div className="login-brand">
          <FaPaw />
          <span>VetConnect</span>
        </div>

        <h1>Welcome Back!</h1>

        <p>Login to continue caring for your pets.</p>

        {/* Error message */}
        {message && (
          <div className={`login-message ${messageType}`}>
            {message}
          </div>
        )}

        <form onSubmit={handleLogin}>
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            type="email"
            placeholder="Email Address"
            required
          />

          <input
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            type="password"
            placeholder="Password"
            required
          />

          <button type="submit">
            Login
          </button>
        </form>

        <p className="register-text">
          Don't have an account?{" "}
          <Link to="/register">Register</Link>
        </p>

      </div>
    </div>
  );
}

export default Login;