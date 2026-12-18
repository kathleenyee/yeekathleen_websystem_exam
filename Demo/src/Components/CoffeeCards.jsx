import React from "react";
import "./CoffeeCards.css";

function CoffeeCards({ coffeeData }) {
  return (
    <div className="cards-container">
      {coffeeData?.map((coffee) => (
        <div className="card" key={coffee.id}>
          <img src={coffee.image} alt={coffee.title} />
          <h2>{coffee.title}</h2>
          <p>Fresh Brew</p>
        </div>
      ))}
    </div>
  );
}

export default CoffeeCards;