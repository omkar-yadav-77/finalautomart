import React, { useState } from "react";
import "../styles/SellCar.css";

const SellCar = () => {
  const [formData, setFormData] = useState({
    name: "",
    model: "",
    year: "",
    price: "",
    description: "",
    image: null,
  });

  const handleChange = (e) => {
    const { name, value, type, files } = e.target;
    if (type === "file") {
      setFormData({ ...formData, image: files[0] });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Selling Car:", formData);
    alert("Car listing submitted successfully!");
    // Reset form
    setFormData({
      name: "",
      model: "",
      year: "",
      price: "",
      description: "",
      image: null,
    });
  };

  return (
    <div className="sell-car-container">
      <h2>Sell Your Car</h2>
      <form className="sell-car-form" onSubmit={handleSubmit}>
        <label>Car Name</label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Enter car name"
          required
        />

        <label>Model</label>
        <input
          type="text"
          name="model"
          value={formData.model}
          onChange={handleChange}
          placeholder="Enter model"
          required
        />

        <label>Year</label>
        <input
          type="number"
          name="year"
          value={formData.year}
          onChange={handleChange}
          placeholder="Enter year"
          required
        />

        <label>Price (₹)</label>
        <input
          type="number"
          name="price"
          value={formData.price}
          onChange={handleChange}
          placeholder="Enter price"
          required
        />

        <label>Description</label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="Describe your car"
          required
        />

        <label>Car Image</label>
        <input
          type="file"
          name="image"
          accept="image/*"
          onChange={handleChange}
          required
        />

        <button type="submit">Submit Listing</button>
      </form>
    </div>
  );
};

export default SellCar;
