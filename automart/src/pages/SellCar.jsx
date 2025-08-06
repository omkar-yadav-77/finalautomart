import React, { useState } from "react";
import Navbar from "../components/NavBar";
import Footer from "../components/Footer";
import "./SellCar.css";

function SellCar() {
  const [car, setCar] = useState({
    title: "",
    brand: "",
    model: "",
    year: "",
    price: "",
    image: "",
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setCar({ ...car, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const cars = JSON.parse(localStorage.getItem("cars")) || [];
    cars.push(car);
    localStorage.setItem("cars", JSON.stringify(cars));
    setMessage("Car listed successfully!");
    setCar({
      title: "",
      brand: "",
      model: "",
      year: "",
      price: "",
      image: "",
    });
  };

  return (
    <>
      <Navbar />
      <div className="sellcar-container">
        <form className="sellcar-form" onSubmit={handleSubmit}>
          <h2>Sell Your Car</h2>
          {message && <p className="success">{message}</p>}
          <input
            type="text"
            name="title"
            placeholder="Car Title"
            value={car.title}
            onChange={handleChange}
            required
          />
          <input
            type="text"
            name="brand"
            placeholder="Brand"
            value={car.brand}
            onChange={handleChange}
            required
          />
          <input
            type="text"
            name="model"
            placeholder="Model"
            value={car.model}
            onChange={handleChange}
            required
          />
          <input
            type="number"
            name="year"
            placeholder="Year"
            value={car.year}
            onChange={handleChange}
            required
          />
          <input
            type="number"
            name="price"
            placeholder="Price"
            value={car.price}
            onChange={handleChange}
            required
          />
          <input
            type="text"
            name="image"
            placeholder="Image URL"
            value={car.image}
            onChange={handleChange}
          />
          <button type="submit">Submit Listing</button>
        </form>
      </div>
      <Footer />
    </>
  );
}

export default SellCar;
