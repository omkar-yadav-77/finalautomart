import React from "react";
import AdminSidebar from "../../components/AdminSidebar";
import "./Sold.css";

function Sold() {
  const soldCars = [
    { id: 1, name: "Hyundai i20", buyer: "Ravi Sharma", price: "₹6,80,000" },
    { id: 2, name: "Honda City", buyer: "Sneha Patil", price: "₹9,20,000" },
    {
      id: 3,
      name: "Mahindra XUV 700",
      buyer: "Vikram Kale",
      price: "₹15,40,000",
    },
  ];

  return (
    <div className="sold-page">
      <AdminSidebar />
      <div className="sold-content">
        <h1>Sold Cars</h1>
        <table className="sold-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Car Name</th>
              <th>Buyer</th>
              <th>Sold Price</th>
            </tr>
          </thead>
          <tbody>
            {soldCars.map((car) => (
              <tr key={car.id}>
                <td>{car.id}</td>
                <td>{car.name}</td>
                <td>{car.buyer}</td>
                <td>{car.price}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Sold;
