import React from "react";
import Navbar from "../components/NavBar";
import Footer from "../components/Footer";
import CarList from "../components/CarList";
import "./Cars.css";

function Cars() {
  return (
    <>
      <Navbar />
      <div className="cars-page">
        <div className="cars-header">
          <h1>Browse All Cars</h1>
          <p>Find your dream car from our wide selection of vehicles.</p>
        </div>
        <CarList />
      </div>
      <Footer />
    </>
  );
}

export default Cars;
