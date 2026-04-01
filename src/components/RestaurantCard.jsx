import { Link } from "react-router-dom";

const RestaurantCard = ({ restaurant }) => {
  return (
    <article className="card restaurant-card">
      <div>
        <span className="pill">Restaurant</span>
        <h3>{restaurant.name}</h3>
        <p>{restaurant.location}</p>
        <small>Owner: {restaurant.ownerName}</small>
      </div>
      <Link className="button secondary-button" to={`/restaurants/${restaurant.id}`}>
        View Menu
      </Link>
    </article>
  );
};

export default RestaurantCard;
