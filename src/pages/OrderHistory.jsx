
import { useSelector, useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import { clearOrders } from "../features/orders/orderSlice";

function OrderHistory() {
  const dispatch = useDispatch();
  const orders = useSelector((state) => state.orders.orders);

  return (
    <div className="order-history">
      <h1>My Order History</h1>

      {orders.length === 0 ? (
        <div>
          <p>You haven't placed any orders yet.</p>
          <Link to="/">Start Shopping</Link>
        </div>
      ) : (
        <>
          {orders.map((order) => (
            <div className="order-card" key={order.id}>
              <h3>Order #{order.id}</h3>

              <p>
                Date: {new Date(order.orderDate).toLocaleString()}
              </p>

              <p>Status: {order.status}</p>
              <p>Payment: {order.paymentMethod}</p>

              <h4>Items</h4>

              {order.items.map((item) => (
                <p key={item.id}>
                  {item.title} × {item.quantity}
                </p>
              ))}

              <h3>Total: ${order.total.toFixed(2)}</h3>
            </div>
          ))}

          <button onClick={() => dispatch(clearOrders())}>
            Clear Order History
          </button>
        </>
      )}
    </div>
  );
}

export default OrderHistory;

