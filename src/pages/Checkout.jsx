
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, Link } from "react-router-dom";

import { placeOrder } from "../features/orders/orderSlice";
import { clearCart } from "../features/cart/cartSlice";

import {
  selectCartItems,
  selectSubtotal,
  selectDiscount,
  selectTax,
  selectFinalTotal,
} from "../features/cart/cartSelectors";

function Checkout() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const user = useSelector((state) => state.auth.user);
  const cartItems = useSelector(selectCartItems);
  const subtotal = useSelector(selectSubtotal);
  const discount = useSelector(selectDiscount);
  const tax = useSelector(selectTax);
  const total = useSelector(selectFinalTotal);

  const [form, setForm] = useState({
    name: user?.name || "",
    email: "",
    phone: "",
    address: "",
    city: "",
    pincode: "",
    paymentMethod: "Cash on Delivery",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (cartItems.length === 0) {
      setError("Your cart is empty.");
      return;
    }

    if (
      !form.name.trim() ||
      !form.email.trim() ||
      !form.phone.trim() ||
      !form.address.trim() ||
      !form.city.trim() ||
      !form.pincode.trim()
    ) {
      setError("Please complete all delivery details.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setError("Please enter a valid email address.");
      return;
    }

    if (!/^\d{10}$/.test(form.phone)) {
      setError("Enter a valid 10-digit phone number.");
      return;
    }

    if (!/^\d{6}$/.test(form.pincode)) {
      setError("Enter a valid 6-digit PIN code.");
      return;
    }

    dispatch(
      placeOrder({
        customer: form,
        items: cartItems,
        subtotal,
        discount,
        tax,
        total,
        paymentMethod: form.paymentMethod,
      })
    );

    dispatch(clearCart());
    navigate("//order-confirmation");
  };

  if (!user) {
    return <p>Please log in before checkout.</p>;
  }

  if (cartItems.length === 0) {
    return (
      <div>
        <h2>Your cart is empty</h2>
        <Link to="/">Continue Shopping</Link>
      </div>
    );
  }

  return (
    <div className="checkout-page">
      <h1>Checkout</h1>

      <form onSubmit={handleSubmit}>
        <h2>Delivery Details</h2>

        <input
          name="name"
          placeholder="Full Name"
          value={form.name}
          onChange={handleChange}
        />

        <input
          name="email"
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
        />

        <input
          name="phone"
          placeholder="10-digit Phone Number"
          value={form.phone}
          onChange={handleChange}
        />

        <textarea
          name="address"
          placeholder="Full Address"
          value={form.address}
          onChange={handleChange}
        />

        <input
          name="city"
          placeholder="City"
          value={form.city}
          onChange={handleChange}
        />

        <input
          name="pincode"
          placeholder="6-digit PIN Code"
          value={form.pincode}
          onChange={handleChange}
        />

        <h2>Payment Method</h2>

        <select
          name="paymentMethod"
          value={form.paymentMethod}
          onChange={handleChange}
        >
          <option value="Cash on Delivery">Cash on Delivery</option>
          <option value="UPI (Simulated)">UPI (Simulated)</option>
          <option value="Card (Simulated)">Card (Simulated)</option>
        </select>

        <h2>Order Summary</h2>
        <p>Subtotal: ${subtotal.toFixed(2)}</p>
        <p>Discount: ${discount.toFixed(2)}</p>
        <p>Tax: ${tax.toFixed(2)}</p>
        <h3>Total: ${total.toFixed(2)}</h3>

        {error && <p className="error-message">{error}</p>}

        <button type="submit">Place Order</button>
      </form>
    </div>
  );
}

export default Checkout;

