import React, { useState, useEffect } from "react";
import axios from "axios";
import StatusPizzaGreetings from "../../Components/StatusPizzaGreetings";
import StatusPizzaCards from "../../Components/StatusPizzaCards";

const PIZZA_PHOTOS = [
  "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=700&q=85",
  "https://images.unsplash.com/photo-1579751626657-72bc17010498?auto=format&fit=crop&w=700&q=85",
  "https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?auto=format&fit=crop&w=700&q=85",
  "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=700&q=85",
];

const FALLBACK_ITEMS = [
  { id: 1, name: "Margherita", status: "Available", image: PIZZA_PHOTOS[0] },
  { id: 2, name: "Pepperoni", status: "Popular", image: PIZZA_PHOTOS[1] },
  { id: 3, name: "Hawaiian", status: "Ready", image: PIZZA_PHOTOS[2] },
  { id: 4, name: "Four Cheese", status: "Chef Special", image: PIZZA_PHOTOS[3] },
];

const StatusPizza = () => {
  const [data, setData] = useState(FALLBACK_ITEMS);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const baseUrl = "https://jsonplaceholder.typicode.com";

  useEffect(() => {
    let isMounted = true;

    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);

        const res = await axios.get(`${baseUrl}/users`);
        const users = Array.isArray(res.data) ? res.data : [];

        if (isMounted && users.length > 0) {
          setData(
            users.map((user, idx) => ({
              id: user.id ?? idx + 1,
              name: user.name || `Pizza #${idx + 1}`,
              status: user.company?.catchPhrase || "StatusPizza Item",
              image: PIZZA_PHOTOS[idx % PIZZA_PHOTOS.length],
            }))
          );
        }
      } catch (err) {
        console.error("Error fetching StatusPizza data:", err);
        if (isMounted) {
          setError("Could not load live API; showing sample items.");
          setData(FALLBACK_ITEMS);
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchData();

    return () => {
      isMounted = false;
    };
  }, []);

   return (
    <div className="status-pizza-page">
      <h1>StatusPizza Page</h1>

      {loading && <p>Loading StatusPizza items...</p>}
      {error && <p>{error}</p>}

      <StatusPizzaCards statusPizzaData={data} />
    </div>
  );
};
export default StatusPizza;
