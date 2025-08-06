import React from "react";
import { useParams } from "react-router-dom";
import Navbar from "../components/NavBar";
import Footer from "../components/Footer";
import "./CarDetails.css";

// Dummy data (Replace with API or state management)
const carData = [
  {
    id: "1",
    name: "Maruti Swift Dzire",
    image: "/images/car1.jpg",
    price: "₹6,00,000",
    year: "2020",
    fuel: "Petrol",
    transmission: "Manual",
    description: "Well-maintained, single owner, excellent condition.",
  },
  {
    id: "2",
    name: "Hyundai i20",
    image: "/images/car2.jpg",
    price: "₹7,50,000",
    year: "2021",
    fuel: "Diesel",
    transmission: "Automatic",
    description: "Top-end variant with all features and insurance.",
  },
  // Add more car objects as needed
];

function CarDetails() {
  const { id } = useParams();
  const car = carData.find((car) => car.id === id);

  if (!car) {
    return (
      <div>
        <Navbar />
        <div className="car-details-notfound">
          <h2>Car not found.</h2>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <>
      <Navbar />
      <div className="car-details-container">
        <div className="car-image">
          <img src={car.image} alt={car.name} />
        </div>
        <div className="car-info">
          <h2>{car.name}</h2>
          <p>
            <strong>Price:</strong> {car.price}
          </p>
          <p>
            <strong>Year:</strong> {car.year}
          </p>
          <p>
            <strong>Fuel Type:</strong> {car.fuel}
          </p>
          <p>
            <strong>Transmission:</strong> {car.transmission}
          </p>
          <p>
            <strong>Description:</strong> {car.description}
          </p>
          <button className="contact-seller-btn">Contact Seller</button>
        </div>
      </div>
      <Footer />
    </>
  );
}

export default CarDetails;
