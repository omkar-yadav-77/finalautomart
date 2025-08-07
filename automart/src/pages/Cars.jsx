// Cars.jsx
import React from "react";
import "../styles/Cars.css";
import CarList from "../components/CarList";

const carData = [
  {
    id: "Hyundai Creta",
    name: "Hyundai Creta",
    price: "8,00,000",
    description: "A reliable and fuel-efficient sedan.",
    image: "/images/car1.jpg",
  },
  {
    id: "maruti-swift",
    name: "maruti-swift",
    price: "6,00,000",
    description: "A compact hatchback perfect for city driving.",
    image: "/images/car2.jpg",
  },
  {
    id: "Honda City",
    name: "Honda City",
    price: "14,00,000",
    description: "A rugged SUV built for adventure.",
    image: "/images/car3.jpg",
  },
];

const Cars = () => {
  return (
    <div className="cars-page">
      <h2>Available Cars</h2>
      <CarList cars={carData} />
    </div>
  );
};

export default Cars;
