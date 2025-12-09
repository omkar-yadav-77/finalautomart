import React, { useState } from "react";
import "../styles/Login.css";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  // input बदललं की state update
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // BACKEND नाही → localStorage वापरून login check
  const handleSubmit = (e) => {
    e.preventDefault();

    // localStorage मधलं saved user data
    const savedUser = JSON.parse(localStorage.getItem("userData"));

    if (!savedUser) {
      alert("No user registered!");
      return;
    }

    // email आणि password match आहे का ते check
    if (
      formData.email === savedUser.email &&
      formData.password === savedUser.password
    ) {
      alert("Login successful!");
      navigate("/home"); // home किंवा dashboard
    } else {
      alert("Invalid email or password!");
    }
  };

  return (
    <div className="login-container">
      <form className="login-form" onSubmit={handleSubmit}>
        <h2>Login</h2>

        <label>Email</label>
        <input
          type="email"
          name="email"
          placeholder="Enter your email"
          value={formData.email}
          onChange={handleChange}
          required
        />

        <label>Password</label>
        <input
          type="password"
          name="password"
          placeholder="Enter your password"
          value={formData.password}
          onChange={handleChange}
          required
        />

        <button type="submit">Login</button>

        <p>
          Don't have an account? <a href="/register">Register</a>
        </p>
      </form>
    </div>
  );
};

export default Login;
