// src/components/CarList.jsx
import React from "react";
import "./CarList.css";
import CarCard from "./CarCard";

const CarList = ({ cars }) => {
  return (
    <div className="car-list">
      {cars.map((car) => (
        <CarCard key={car.id} car={car} />
      ))}
    </div>
  );
};

export default CarList;
