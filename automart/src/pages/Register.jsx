import React, { useState } from "react";
import "../styles/Register.css";
import { useNavigate } from "react-router-dom";

const Register = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    username: "",
    email: "",
    mobile: "",
    password: "",
    otp: "",
  });

  const [generatedOtp, setGeneratedOtp] = useState("");

  // input fields change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // OTP Generate
  const generateOtp = () => {
    const otp = Math.floor(1000 + Math.random() * 9000);
    setGeneratedOtp(otp);
    alert("Your OTP is: " + otp); // demo purpose
  };

  // Form Submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.otp === "" || formData.otp != generatedOtp) {
      alert("Invalid OTP!");
      return;
    }

    try {
      const response = await fetch("http://localhost:8080/api/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username: formData.username,
          email: formData.email,
          mobile: formData.mobile,
          password: formData.password,
        }),
      });

      if (response.ok) {
        alert("Registered Successfully!");
        navigate("/login");
      } else {
        alert("Registration Failed!");
      }
    } catch (error) {
      console.log("Error:", error);
      alert("Something went wrong!");
    }
  };

  return (
    <div className="register-container">
      <form className="register-form" onSubmit={handleSubmit}>
        <h2>Register</h2>

        <label>Full Name</label>
        <input
          type="text"
          name="username"
          placeholder="Enter your full name"
          value={formData.username}
          onChange={handleChange}
          required
        />

        <label>Email</label>
        <input
          type="email"
          name="email"
          placeholder="Enter your email"
          value={formData.email}
          onChange={handleChange}
          required
        />

        <label>Mobile Number</label>
        <input
          type="number"
          name="mobile"
          placeholder="Enter your mobile number"
          value={formData.mobile}
          onChange={handleChange}
          required
        />

        {/* OTP */}
        <div className="otp-row">
          <div>
            <label>OTP</label>
            <input
              type="number"
              name="otp"
              placeholder="Enter OTP"
              value={formData.otp}
              onChange={handleChange}
              required
            />
          </div>

          <button type="button" onClick={generateOtp} className="send-otp-btn">
            Send OTP
          </button>
        </div>

        <label>Password</label>
        <input
          type="password"
          name="password"
          placeholder="Create a password"
          value={formData.password}
          onChange={handleChange}
          required
        />

        <button type="submit">Register</button>

        <p>
          Already have an account? <a href="/login">Login</a>
        </p>
      </form>
    </div>
  );
};

export default Register;
