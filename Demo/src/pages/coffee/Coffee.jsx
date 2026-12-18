import { useEffect, useState } from "react";
import "./Coffee.css";

const FALLBACK_COFFEES = [
  {
    id: "fallback-1",
    name: "Thai Coffee",
    subtitle: "Iced / Sweetened",
    image:
      "https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "fallback-2",
    name: "Cappuccino",
    subtitle: "Espresso & Foam",
    image:
      "https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "fallback-3",
    name: "Cafe Latte",
    subtitle: "Espresso & Milk",
    image:
      "https://images.unsplash.com/photo-1561882468-9110e03e0f78?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "fallback-4",
    name: "Americano",
    subtitle: "Espresso & Hot Water",
    image:
      "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=800&q=80",
  },
];

export default function Coffee() {
  const [coffees, setCoffees] = useState([]);
  const [loading, setLoading] = useState(false);

  async function loadCoffees() {
    setLoading(true);
    try {
      const res = await fetch(
        "https://www.thecocktaildb.com/api/json/v1/1/search.php?s=coffee"
      );
      const data = await res.json();
      const list = Array.isArray(data?.drinks) ? data.drinks : [];

      if (list.length > 0) {
        // Shuffle slightly so clicking "Refresh Coffee" changes the order/selection
        const shuffled = [...list].sort(() => Math.random() - 0.5);
        setCoffees(
          shuffled.map((item) => ({
            id: item.idDrink,
            name: item.strDrink,
            subtitle: item.strCategory || "Coffee",
            image: item.strDrinkThumb,
          }))
        );
      } else {
        setCoffees(FALLBACK_COFFEES);
      }
    } catch {
      setCoffees(FALLBACK_COFFEES);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadCoffees();
  }, []);

  return (
    <section className="coffee-section">
      <h1 className="coffee-heading">Coffee Page</h1>

      <button
        type="button"
        className="coffee-refresh-btn"
        onClick={loadCoffees}
        disabled={loading}
      >
        {loading ? "Loading..." : "Refresh Coffee"}
      </button>

      <div className="coffee-grid">
        {coffees.map((item) => (
          <div className="coffee-card" key={item.id}>
            <img
              src={item.image}
              alt={item.name}
              className="coffee-card-img"
            />
            <h3 className="coffee-card-title">{item.name}</h3>
            <p className="coffee-card-sub">{item.subtitle}</p>
          </div>
        ))}
      </div>
    </section>
  );
}