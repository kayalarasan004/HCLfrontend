import { useEffect, useState } from "react";
import { deleteUser, fetchAdminDashboard, fetchUsers } from "../../api/adminApi";
import { fetchAdminOrders, updateAdminOrderStatus } from "../../api/orderApi";
import {
  createAdminRestaurant,
  deleteAdminRestaurant,
  fetchRestaurants,
  updateAdminRestaurant
} from "../../api/restaurantApi";
import AlertMessage from "../../components/AlertMessage";
import Loader from "../../components/Loader";
import OrderTable from "../../components/OrderTable";

const initialRestaurantForm = { name: "", location: "", ownerId: "" };
const statusOptions = ["PENDING", "CONFIRMED", "PREPARING", "OUT_FOR_DELIVERY", "DELIVERED", "CANCELLED"];

const AdminDashboardPage = () => {
  const [dashboard, setDashboard] = useState(null);
  const [users, setUsers] = useState([]);
  const [restaurants, setRestaurants] = useState([]);
  const [orders, setOrders] = useState([]);
  const [restaurantForm, setRestaurantForm] = useState(initialRestaurantForm);
  const [editingRestaurantId, setEditingRestaurantId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [feedback, setFeedback] = useState({ type: "success", message: "" });

  const loadDashboard = async () => {
    try {
      const [dashboardResponse, usersResponse, restaurantsResponse, ordersResponse] = await Promise.all([
        fetchAdminDashboard(),
        fetchUsers(),
        fetchRestaurants(),
        fetchAdminOrders()
      ]);

      setDashboard(dashboardResponse.data);
      setUsers(usersResponse.data);
      setRestaurants(restaurantsResponse.data);
      setOrders(ordersResponse.data);
    } catch (error) {
      setFeedback({
        type: "error",
        message: error.response?.data?.message || "Failed to load admin dashboard"
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDashboard();
  }, []);

  const ownerUsers = users.filter((user) => user.role === "OWNER");

  const handleRestaurantChange = (event) => {
    setRestaurantForm((previous) => ({
      ...previous,
      [event.target.name]: event.target.value
    }));
  };

  const handleRestaurantSubmit = async (event) => {
    event.preventDefault();

    try {
      const payload = {
        ...restaurantForm,
        ownerId: Number(restaurantForm.ownerId)
      };

      const response = editingRestaurantId
        ? await updateAdminRestaurant(editingRestaurantId, payload)
        : await createAdminRestaurant(payload);

      setFeedback({ type: "success", message: response.message });
      setRestaurantForm(initialRestaurantForm);
      setEditingRestaurantId(null);
      await loadDashboard();
    } catch (error) {
      setFeedback({
        type: "error",
        message: error.response?.data?.message || "Failed to save restaurant"
      });
    }
  };

  const handleEditRestaurant = (restaurant) => {
    setEditingRestaurantId(restaurant.id);
    setRestaurantForm({
      name: restaurant.name,
      location: restaurant.location,
      ownerId: restaurant.ownerId
    });
  };

  const handleDeleteRestaurant = async (restaurantId) => {
    try {
      const response = await deleteAdminRestaurant(restaurantId);
      setFeedback({ type: "success", message: response.message });
      await loadDashboard();
    } catch (error) {
      setFeedback({
        type: "error",
        message: error.response?.data?.message || "Failed to delete restaurant"
      });
    }
  };

  const handleStatusChange = async (orderId, status) => {
    try {
      const response = await updateAdminOrderStatus(orderId, { status });
      setFeedback({ type: "success", message: response.message });
      await loadDashboard();
    } catch (error) {
      setFeedback({
        type: "error",
        message: error.response?.data?.message || "Failed to update order status"
      });
    }
  };

  const handleDeleteUser = async (user) => {
    try {
      const response = await deleteUser(user.id);
      setFeedback({ type: "success", message: response.message });
      await loadDashboard();
    } catch (error) {
      setFeedback({
        type: "error",
        message: error.response?.data?.message || "Failed to delete user"
      });
    }
  };

  if (loading) {
    return <Loader />;
  }

  return (
    <section className="stack-lg">
      <div className="page-header">
        <div>
          <span className="pill">Admin Panel</span>
          <h1>Admin Dashboard</h1>
          <p>Monitor users, restaurants, and orders across the full system.</p>
        </div>
      </div>

      <AlertMessage type={feedback.type} message={feedback.message} />

      {dashboard ? (
        <section className="stats-grid">
          <article className="card stat-card">
            <h3>{dashboard.totalUsers}</h3>
            <p>Total Users</p>
          </article>
          <article className="card stat-card">
            <h3>{dashboard.totalRestaurants}</h3>
            <p>Total Restaurants</p>
          </article>
          <article className="card stat-card">
            <h3>{dashboard.totalOrders}</h3>
            <p>Total Orders</p>
          </article>
          <article className="card stat-card">
            <h3>{dashboard.pendingOrders}</h3>
            <p>Pending Orders</p>
          </article>
        </section>
      ) : null}

      <section className="dashboard-grid">
        <article className="card">
          <h2>{editingRestaurantId ? "Update Restaurant" : "Create Restaurant"}</h2>
          <form className="form-grid" onSubmit={handleRestaurantSubmit}>
            <input
              name="name"
              placeholder="Restaurant name"
              value={restaurantForm.name}
              onChange={handleRestaurantChange}
              required
            />
            <input
              name="location"
              placeholder="Restaurant location"
              value={restaurantForm.location}
              onChange={handleRestaurantChange}
              required
            />
            <select
              name="ownerId"
              value={restaurantForm.ownerId}
              onChange={handleRestaurantChange}
              required
            >
              <option value="">Select owner</option>
              {ownerUsers.map((user) => (
                <option key={user.id} value={user.id}>
                  {user.name} ({user.email})
                </option>
              ))}
            </select>
            <button className="button" type="submit">
              {editingRestaurantId ? "Update Restaurant" : "Create Restaurant"}
            </button>
          </form>
        </article>

        <article className="card">
          <h2>Users</h2>
          <div className="list-grid">
            {users.map((user) => (
              <div className="list-row" key={user.id}>
                <div>
                  <strong>{user.name}</strong>
                  <p>{user.email}</p>
                </div>
                <div className="button-group">
                  <span className="pill">{user.role}</span>
                  {user.role !== "ADMIN" ? (
                    <button className="button subtle-button" onClick={() => handleDeleteUser(user)}>
                      Delete
                    </button>
                  ) : null}
                </div>
              </div>
            ))}
          </div>
        </article>
      </section>

      <article className="card">
        <h2>Restaurants</h2>
        <div className="list-grid">
          {restaurants.map((restaurant) => (
            <div className="list-row" key={restaurant.id}>
              <div>
                <strong>{restaurant.name}</strong>
                <p>{restaurant.location}</p>
                <small>
                  Owner: {restaurant.ownerName} (#{restaurant.ownerId})
                </small>
              </div>
              <div className="button-group">
                <button className="button secondary-button" onClick={() => handleEditRestaurant(restaurant)}>
                  Edit
                </button>
                <button className="button subtle-button" onClick={() => handleDeleteRestaurant(restaurant.id)}>
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </article>

      <article className="card">
        <h2>All Orders</h2>
        <OrderTable
          orders={orders}
          showActions
          onStatusChange={handleStatusChange}
          statusOptions={statusOptions}
        />
      </article>
    </section>
  );
};

export default AdminDashboardPage;
