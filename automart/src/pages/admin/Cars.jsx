import React, { useState } from "react";
import AdminSidebar from "../../components/AdminSidebar";
import "../../../styles/adminCars.css";

function AdminCars() {
  const [cars, setCars] = useState([
    {
      id: 1,
      name: "Maruti Suzuki Baleno",
      model: "2023",
      price: "₹8,00,000",
    },
    {
      id: 2,
      name: "Tata Nexon EV",
      model: "2022",
      price: "₹14,50,000",
    },
    {
      id: 3,
      name: "Kia Seltos",
      model: "2021",
      price: "₹11,20,000",
    },
  ]);

  const handleDelete = (id) => {
    const updatedCars = cars.filter((car) => car.id !== id);
    setCars(updatedCars);
  };

  return (
    <div className="cars-page">
      <AdminSidebar />
      <div className="cars-content">
        <h1>Manage Cars</h1>
        <table className="cars-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Car Name</th>
              <th>Model</th>
              <th>Price</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {cars.map((car) => (
              <tr key={car.id}>
                <td>{car.id}</td>
                <td>{car.name}</td>
                <td>{car.model}</td>
                <td>{car.price}</td>
                <td>
                  <button
                    className="delete-btn"
                    onClick={() => handleDelete(car.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default AdminCars;
