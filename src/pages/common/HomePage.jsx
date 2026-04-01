import { useEffect, useState } from "react";
import { fetchRestaurants } from "../../api/restaurantApi";
import AlertMessage from "../../components/AlertMessage";
import Loader from "../../components/Loader";
import RestaurantCard from "../../components/RestaurantCard";

const HomePage = () => {
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [feedback, setFeedback] = useState({ type: "success", message: "" });

  useEffect(() => {
    const loadRestaurants = async () => {
      try {
        const response = await fetchRestaurants();
        setRestaurants(response.data);
      } catch (error) {
        setFeedback({
          type: "error",
          message: error.response?.data?.message || "Failed to load restaurants"
        });
      } finally {
        setLoading(false);
      }
    };

    loadRestaurants();
  }, []);

  return (
    <section className="stack-lg">
      <section className="hero">
        <div>
          <span className="pill">Full Stack Demo</span>
          <h1>Order food, run restaurants, and monitor the platform from one app.</h1>
          <p>
            This project demonstrates React, Spring Boot, MySQL, JPA, and JWT-based
            role security in a clean production-style flow.
          </p>
        </div>
      </section>

      <AlertMessage type={feedback.type} message={feedback.message} />
      {loading ? <Loader /> : null}

      <section className="grid-layout">
        {restaurants.map((restaurant) => (
          <RestaurantCard key={restaurant.id} restaurant={restaurant} />
        ))}
      </section>
    </section>
  );
};

export default HomePage;
