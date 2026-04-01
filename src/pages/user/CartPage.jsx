import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { placeOrder } from "../../api/orderApi";
import AlertMessage from "../../components/AlertMessage";
import useCart from "../../hooks/useCart";

const CartPage = () => {
  const navigate = useNavigate();
  const { cart, totalAmount, updateQuantity, removeItem, clearCart } = useCart();
  const [feedback, setFeedback] = useState({ type: "success", message: "" });
  const [loading, setLoading] = useState(false);

  const handlePlaceOrder = async () => {
    if (!cart.items.length) {
      setFeedback({ type: "error", message: "Your cart is empty" });
      return;
    }

    setLoading(true);
    try {
      const response = await placeOrder({
        restaurantId: cart.restaurantId,
        items: cart.items.map((item) => ({
          menuItemId: item.id,
          quantity: item.quantity
        }))
      });
      clearCart();
      setFeedback({ type: "success", message: response.message });
      navigate("/orders");
    } catch (error) {
      setFeedback({
        type: "error",
        message: error.response?.data?.message || "Order placement failed"
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="stack-lg">
      <div className="page-header">
        <div>
          <span className="pill">Cart</span>
          <h1>Your Cart</h1>
          <p>{cart.restaurantName || "Select items from a restaurant to begin."}</p>
        </div>
      </div>

      <AlertMessage type={feedback.type} message={feedback.message} />

      {!cart.items.length ? (
        <div className="empty-state">Your cart is empty.</div>
      ) : (
        <div className="card">
          {cart.items.map((item) => (
            <div className="cart-row" key={item.id}>
              <div>
                <h4>{item.name}</h4>
                <p>₹{Number(item.price).toFixed(2)}</p>
              </div>
              <div className="quantity-controls">
                <button className="button subtle-button" onClick={() => updateQuantity(item.id, item.quantity - 1)}>
                  -
                </button>
                <span>{item.quantity}</span>
                <button className="button subtle-button" onClick={() => updateQuantity(item.id, item.quantity + 1)}>
                  +
                </button>
              </div>
              <button className="button secondary-button" onClick={() => removeItem(item.id)}>
                Remove
              </button>
            </div>
          ))}

          <div className="cart-summary">
            <strong>Total: ₹{totalAmount.toFixed(2)}</strong>
            <div className="button-group">
              <button className="button secondary-button" onClick={clearCart}>
                Clear Cart
              </button>
              <button className="button" onClick={handlePlaceOrder} disabled={loading}>
                {loading ? "Placing Order..." : "Place Order"}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default CartPage;
