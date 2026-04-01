import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { fetchRestaurantById } from "../../api/restaurantApi";
import AlertMessage from "../../components/AlertMessage";
import Loader from "../../components/Loader";
import MenuItemCard from "../../components/MenuItemCard";
import useAuth from "../../hooks/useAuth";
import useCart from "../../hooks/useCart";

const RestaurantDetailsPage = () => {
  const { restaurantId } = useParams();
  const { auth, isAuthenticated } = useAuth();
  const { addItem } = useCart();
  const [restaurant, setRestaurant] = useState(null);
  const [loading, setLoading] = useState(true);
  const [feedback, setFeedback] = useState({ type: "success", message: "" });

  useEffect(() => {
    const loadRestaurant = async () => {
      try {
        const response = await fetchRestaurantById(restaurantId);
        setRestaurant(response.data);
      } catch (error) {
        setFeedback({
          type: "error",
          message: error.response?.data?.message || "Failed to load restaurant"
        });
      } finally {
        setLoading(false);
      }
    };

    loadRestaurant();
  }, [restaurantId]);

  const handleAddToCart = (menuItem) => {
    const result = addItem(restaurant, menuItem);
    setFeedback({ type: result.success ? "success" : "error", message: result.message });
  };

  if (loading) {
    return <Loader />;
  }

  if (!restaurant) {
    return <AlertMessage type="error" message="Restaurant not found" />;
  }

  return (
    <section className="stack-lg">
      <div className="page-header">
        <div>
          <span className="pill">Restaurant</span>
          <h1>{restaurant.name}</h1>
          <p>{restaurant.location}</p>
        </div>
        <div className="page-header-actions">
          <Link className="button secondary-button" to="/">
            Back to Restaurants
          </Link>
          {isAuthenticated && auth.role === "USER" ? (
            <Link className="button" to="/cart">
              Go to Cart
            </Link>
          ) : null}
        </div>
      </div>

      {!isAuthenticated || auth.role !== "USER" ? (
        <AlertMessage
          type="error"
          message="Login as a customer to add items to cart and place orders."
        />
      ) : null}
      <AlertMessage type={feedback.type} message={feedback.message} />

      <section className="grid-layout">
        {restaurant.menuItems?.map((item) => (
          <MenuItemCard
            key={item.id}
            item={item}
            onAdd={handleAddToCart}
            disabled={!isAuthenticated || auth.role !== "USER"}
          />
        ))}
      </section>
    </section>
  );
};

export default RestaurantDetailsPage;
