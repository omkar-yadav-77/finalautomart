import React from "react";
import Navbar from "../components/NavBar";
import Footer from "../components/Footer";
import CarList from "../components/CarList";
import "./Home.css";

function Home() {
  return (
    <>
      <Navbar />
      <div className="home-container">
        <section className="hero">
          <div className="hero-content">
            <h1>Welcome to Automart</h1>
            <p>Your trusted online marketplace to buy and sell cars easily.</p>
            <a href="/cars" className="explore-btn">
              Explore Cars
            </a>
          </div>
        </section>

        <section className="featured-section">
          <h2>Featured Cars</h2>
          <CarList />
        </section>
      </div>
      <Footer />
    </>
  );
}

export default Home;
