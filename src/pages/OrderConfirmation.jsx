
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

function OrderConfirmation() {
  const orders = useSelector((state) => state.orders.orders);
  const latestOrder = orders[0];

  if (!latestOrder) {
    return (
      <div>
        <h2>No recent order found.</h2>
        <Link to="/">Back to Store</Link>
      </div>
    );
  }

  return (
    <div className="order-confirmation">
      <h1>Order Placed Successfully!</h1>
      <p>Thank you for your purchase.</p>

      <h2>Order Details</h2>
      <p>Order ID: {latestOrder.id}</p>
      <p>
        Date: {new Date(latestOrder.orderDate).toLocaleString()}
      </p>
      <p>Status: {latestOrder.status}</p>
      <p>Payment: {latestOrder.paymentMethod}</p>

      <h3>Items</h3>

      {latestOrder.items.map((item) => (
        <div key={item.id}>
          <p>{item.title}</p>
          <p>
            Quantity: {item.quantity} × ${item.price.toFixed(2)}
          </p>
        </div>
      ))}

      <h2>Total: ${latestOrder.total.toFixed(2)}</h2>

      <Link to="/orders">View Order History</Link>
      <br />
      <Link to="/">Continue Shopping</Link>
    </div>
  );
}

export default OrderConfirmation;

