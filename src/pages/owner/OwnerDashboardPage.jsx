import { useEffect, useState } from "react";
import {
  createMenuItem,
  createOwnerRestaurant,
  deleteMenuItem,
  fetchOwnerRestaurants,
  updateMenuItem,
  updateOwnerRestaurant
} from "../../api/restaurantApi";
import { fetchOwnerOrders, updateOwnerOrderStatus } from "../../api/orderApi";
import AlertMessage from "../../components/AlertMessage";
import Loader from "../../components/Loader";
import OrderTable from "../../components/OrderTable";

const initialRestaurantForm = { name: "", location: "" };
const initialMenuForm = { name: "", price: "" };
const statusOptions = ["PENDING", "CONFIRMED", "PREPARING", "OUT_FOR_DELIVERY", "DELIVERED", "CANCELLED"];

const OwnerDashboardPage = () => {
  const [restaurant, setRestaurant] = useState(null);
  const [orders, setOrders] = useState([]);
  const [restaurantForm, setRestaurantForm] = useState(initialRestaurantForm);
  const [menuForm, setMenuForm] = useState(initialMenuForm);
  const [editingMenuItemId, setEditingMenuItemId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [feedback, setFeedback] = useState({ type: "success", message: "" });

  const loadDashboard = async () => {
    try {
      const [restaurantResponse, ordersResponse] = await Promise.all([
        fetchOwnerRestaurants(),
        fetchOwnerOrders()
      ]);

      const ownerRestaurant = restaurantResponse.data[0] || null;
      setRestaurant(ownerRestaurant);
      setRestaurantForm(
        ownerRestaurant
          ? { name: ownerRestaurant.name, location: ownerRestaurant.location }
          : initialRestaurantForm
      );
      setOrders(ordersResponse.data);
    } catch (error) {
      setFeedback({
        type: "error",
        message: error.response?.data?.message || "Failed to load owner dashboard"
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDashboard();
  }, []);

  const handleRestaurantChange = (event) => {
    setRestaurantForm((previous) => ({
      ...previous,
      [event.target.name]: event.target.value
    }));
  };

  const handleMenuChange = (event) => {
    setMenuForm((previous) => ({
      ...previous,
      [event.target.name]: event.target.value
    }));
  };

  const handleRestaurantSubmit = async (event) => {
    event.preventDefault();

    try {
      const response = restaurant
        ? await updateOwnerRestaurant(restaurant.id, restaurantForm)
        : await createOwnerRestaurant(restaurantForm);
      setFeedback({ type: "success", message: response.message });
      await loadDashboard();
    } catch (error) {
      setFeedback({
        type: "error",
        message: error.response?.data?.message || "Failed to save restaurant"
      });
    }
  };

  const handleMenuSubmit = async (event) => {
    event.preventDefault();

    if (!restaurant) {
      setFeedback({ type: "error", message: "Create your restaurant first" });
      return;
    }

    try {
      const payload = { ...menuForm, price: Number(menuForm.price) };
      const response = editingMenuItemId
        ? await updateMenuItem(editingMenuItemId, payload)
        : await createMenuItem(restaurant.id, payload);
      setFeedback({ type: "success", message: response.message });
      setMenuForm(initialMenuForm);
      setEditingMenuItemId(null);
      await loadDashboard();
    } catch (error) {
      setFeedback({
        type: "error",
        message: error.response?.data?.message || "Failed to save menu item"
      });
    }
  };

  const handleEditMenuItem = (item) => {
    setEditingMenuItemId(item.id);
    setMenuForm({ name: item.name, price: item.price });
  };

  const handleDeleteMenuItem = async (menuItemId) => {
    try {
      const response = await deleteMenuItem(menuItemId);
      setFeedback({ type: "success", message: response.message });
      await loadDashboard();
    } catch (error) {
      setFeedback({
        type: "error",
        message: error.response?.data?.message || "Failed to delete menu item"
      });
    }
  };

  const handleStatusChange = async (orderId, status) => {
    try {
      const response = await updateOwnerOrderStatus(orderId, { status });
      setFeedback({ type: "success", message: response.message });
      await loadDashboard();
    } catch (error) {
      setFeedback({
        type: "error",
        message: error.response?.data?.message || "Failed to update order status"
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
          <span className="pill">Owner Panel</span>
          <h1>Owner Dashboard</h1>
          <p>Create your restaurant, manage its menu, and process incoming orders.</p>
        </div>
      </div>

      <AlertMessage type={feedback.type} message={feedback.message} />

      <section className="dashboard-grid">
        <article className="card">
          <h2>{restaurant ? "Update Restaurant" : "Create Restaurant"}</h2>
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
            <button className="button" type="submit">
              {restaurant ? "Update Restaurant" : "Create Restaurant"}
            </button>
          </form>
        </article>

        <article className="card">
          <h2>{editingMenuItemId ? "Update Menu Item" : "Add Menu Item"}</h2>
          <form className="form-grid" onSubmit={handleMenuSubmit}>
            <input
              name="name"
              placeholder="Item name"
              value={menuForm.name}
              onChange={handleMenuChange}
              required
            />
            <input
              name="price"
              type="number"
              step="0.01"
              placeholder="Price"
              value={menuForm.price}
              onChange={handleMenuChange}
              required
            />
            <button className="button" type="submit">
              {editingMenuItemId ? "Update Item" : "Add Item"}
            </button>
          </form>
        </article>
      </section>

      <article className="card">
        <h2>Menu Items</h2>
        {!restaurant?.menuItems?.length ? (
          <div className="empty-state">No menu items yet.</div>
        ) : (
          <div className="list-grid">
            {restaurant.menuItems.map((item) => (
              <div className="list-row" key={item.id}>
                <div>
                  <strong>{item.name}</strong>
                  <p>₹{Number(item.price).toFixed(2)}</p>
                </div>
                <div className="button-group">
                  <button className="button secondary-button" onClick={() => handleEditMenuItem(item)}>
                    Edit
                  </button>
                  <button className="button subtle-button" onClick={() => handleDeleteMenuItem(item.id)}>
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </article>

      <article className="card">
        <h2>Restaurant Orders</h2>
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

export default OwnerDashboardPage;
