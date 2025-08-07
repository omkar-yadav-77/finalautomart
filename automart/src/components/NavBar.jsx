import React from "react";
import { Link } from "react-router-dom";
import "./NavBar.css";

const NavBar = () => {
  return (
    <nav className="navbar">
      <div className="logo">
        <Link to="/">AutoMart</Link>
      </div>
      <ul className="nav-links">
        <li>
          <Link to="/Home">Home</Link>
        </li>
        <li>
          <Link to="/cars">Cars</Link>
        </li>
        <li>
          <Link to="/sell-car">Sell Car</Link>
        </li>
      </ul>
    </nav>
  );
};

export default NavBar;
