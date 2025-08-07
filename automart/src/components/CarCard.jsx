// src/components/CarCard.jsx
import React from "react";
import "./CarCard.css";
import { Link } from "react-router-dom";

const CarCard = ({ car }) => {
  return (
    <div className="car-card">
      <img src={car.image} alt={car.name} className="car-image" />
      <div className="car-info">
        <h3>{car.name}</h3>
        <p>{car.description}</p>
        <p className="car-price">₹ {car.price}</p>

        {/* ✅ Proper dynamic route link */}
        <Link to={`/car/${car.id}`} className="details-btn">
          View Details
        </Link>
      </div>
    </div>
  );
};

export default CarCard;
