const OrderTable = ({
  orders,
  showActions = false,
  onCancel,
  onStatusChange,
  statusOptions = []
}) => {
  if (!orders.length) {
    return <div className="empty-state">No orders found.</div>;
  }

  return (
    <div className="table-wrapper">
      <table className="data-table">
        <thead>
          <tr>
            <th>Order</th>
            <th>Customer</th>
            <th>Restaurant</th>
            <th>Status</th>
            <th>Total</th>
            <th>Items</th>
            {showActions ? <th>Actions</th> : null}
          </tr>
        </thead>
        <tbody>
          {orders.map((order) => (
            <tr key={order.id}>
              <td>#{order.id}</td>
              <td>{order.userName}</td>
              <td>{order.restaurantName}</td>
              <td>{order.status}</td>
              <td>₹{Number(order.totalAmount).toFixed(2)}</td>
              <td>
                {order.items.map((item) => `${item.menuItemName} x ${item.quantity}`).join(", ")}
              </td>
              {showActions ? (
                <td className="actions-cell">
                  {onCancel ? (
                    <button
                      className="button subtle-button"
                      onClick={() => onCancel(order.id)}
                      disabled={!["PENDING", "CONFIRMED"].includes(order.status)}
                    >
                      Cancel
                    </button>
                  ) : null}
                  {onStatusChange ? (
                    <select
                      value={order.status}
                      onChange={(event) => onStatusChange(order.id, event.target.value)}
                    >
                      {statusOptions.map((status) => (
                        <option key={status} value={status}>
                          {status}
                        </option>
                      ))}
                    </select>
                  ) : null}
                </td>
              ) : null}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default OrderTable;
