// CarDetails.jsx
import React from "react";
import { useParams } from "react-router-dom";
import "../styles/CarDetails.css";

// Keep IDs in sync with Cars.jsx
const carData = {
  "Hyundai Creta": {
    name: "Hyundai Creta",
    price: "8,00,000",
    description:
      "This is a well-maintained 2020 Hyundai Creta in excellent condition. Comes with service history, insurance, and less driven. Ideal for city and highway driving.",
    image: "/images/car1.jpg",
  },
  "maruti-swift": {
    name: "Maruti Swift",
    price: "6,00,000",
    description: "This is a well-maintained 2017 Maruti Swift in excellent condition. Comes with service history, insurance, and less driven. Ideal for city and highway driving.",
    image: "/images/car2.jpg",
  },
  "Honda City": {
    name: "Honda City",
    price: "14,00,000",
    description: "This is a well-maintained 2019 Honda City in excellent condition. Comes with service history, insurance, and less driven. Ideal for city and highway driving.",
    image: "/images/car3.jpg",
  },
};

const CarDetails = () => {
  const { id } = useParams();
  const car = carData[id];

  if (!car) {
    return (
      <div style={{ textAlign: "center", padding: "50px" }}>
        <h2>❌ Car Not Found</h2>
        <p>It seems the car ID doesn't exist or is not defined in your data.</p>
      </div>
    );
  }

  return (
    <div className="car-details">
      <img src={car.image} alt={car.name} className="car-image" />
      <h2>{car.name}</h2>
      <p className="description">{car.description}</p>
      <p className="price">₹ {car.price}</p>
    </div>
  );
};

export default CarDetails;
