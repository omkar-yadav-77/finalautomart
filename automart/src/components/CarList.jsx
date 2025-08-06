import "./CarList.css";

function CarList({ cars }) {
  return (
    <div className="car-list">
      {cars.map((car, index) => (
        <div className="car-card" key={index}>
          <img src={car.image} alt={car.name} />
          <h3>{car.name}</h3>
          <p>{car.description}</p>
          <p className="price">₹ {car.price}</p>
          <button>View Details</button>
        </div>
      ))}
    </div>
  );
}

export default CarList;
