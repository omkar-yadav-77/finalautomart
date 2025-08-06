import "./CarCard.css";

function CarCard({ car }) {
  return (
    <div className="car-card">
      <img src={car.image} alt={car.name} />
      <div className="car-info">
        <h3>{car.name}</h3>
        <p>{car.description}</p>
        <p className="price">₹ {car.price}</p>
        <button>View Details</button>
      </div>
    </div>
  );
}

export default CarCard;
