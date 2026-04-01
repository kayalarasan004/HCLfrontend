import { useEffect, useState } from "react";
import { cancelOrder, fetchMyOrders } from "../../api/orderApi";
import AlertMessage from "../../components/AlertMessage";
import Loader from "../../components/Loader";
import OrderTable from "../../components/OrderTable";

const OrdersPage = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [feedback, setFeedback] = useState({ type: "success", message: "" });

  const loadOrders = async () => {
    try {
      const response = await fetchMyOrders();
      setOrders(response.data);
    } catch (error) {
      setFeedback({
        type: "error",
        message: error.response?.data?.message || "Failed to load orders"
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadOrders();
  }, []);

  const handleCancelOrder = async (orderId) => {
    try {
      const response = await cancelOrder(orderId);
      setFeedback({ type: "success", message: response.message });
      loadOrders();
    } catch (error) {
      setFeedback({
        type: "error",
        message: error.response?.data?.message || "Failed to cancel order"
      });
    }
  };

  return (
    <section className="stack-lg">
      <div className="page-header">
        <div>
          <span className="pill">Orders</span>
          <h1>My Orders</h1>
          <p>Track every order you have placed and cancel eligible ones.</p>
        </div>
      </div>

      <AlertMessage type={feedback.type} message={feedback.message} />
      {loading ? <Loader /> : <OrderTable orders={orders} showActions onCancel={handleCancelOrder} />}
    </section>
  );
};

export default OrdersPage;
