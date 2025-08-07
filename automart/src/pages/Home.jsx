import React from "react";
import { Link } from "react-router-dom";
import "../styles/Home.css";

const Home = () => {
  return (
    <div className="home-container">
      <header className="hero">
        <h1>Find Your Dream Car</h1>
        <p>Buy & Sell Cars at the Best Prices</p>
        <Link to="/cars" className="hero-btn">
          Browse Cars
        </Link>
      </header>
    </div>
  );
};

export default Home;
