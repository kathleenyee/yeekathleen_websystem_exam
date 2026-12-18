import React from "react";
import "./StatusPizzaCards.css";

const FALLBACK_IMG =
  "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=700&q=85";

function StatusPizzaCards({ statusPizzaData }) {
  return (
    <div className="status-pizza-cards-container">
      {statusPizzaData?.map((item, index) => (
        <div
          className="status-pizza-card"
          key={item.id ?? item.name ?? index}
        >
          <img
            src={item.image || FALLBACK_IMG}
            alt={item.name || "StatusPizza item"}
            onError={(e) => {
              if (e.currentTarget.src !== FALLBACK_IMG) {
                e.currentTarget.src = FALLBACK_IMG;
              }
            }}
          />
          <h2>{item.name}</h2>
          <p>{item.status || "StatusPizza Item"}</p>
        </div>
      ))}
    </div>
  );
}

export default StatusPizzaCards;
