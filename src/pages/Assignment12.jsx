
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import "./Assignment12.css";

import { login, logout } from "../features/auth/authSlice";

import {
  fetchProducts,
  fetchCategories,
  setCategory,
  setSearch,
  setSortBy,
} from "../features/products/productSlice";

import { selectFilteredProducts } from "../features/products/productSelectors";
import ProductCard from "../components/ProductCard";

import {
  selectCartItems,
  selectCartCount,
  selectSubtotal,
  selectDiscount,
  selectTax,
  selectFinalTotal,
} from "../features/cart/cartSelectors";

import {
  increaseQuantity,
  decreaseQuantity,
  removeFromCart,
  clearCart,
  applyCoupon,
  clearCoupon,
} from "../features/cart/cartSlice";

function Assignment12() {
  const dispatch = useDispatch();

  // Authentication
  const user = useSelector((state) => state.auth.user);

  // Products
  const products = useSelector(selectFilteredProducts);

  const {
    loading,
    error,
    category,
    search,
    sortBy,
    categories,
    categoriesLoading,
    categoriesError,
  } = useSelector((state) => state.products);

  // Cart
  const cartItems = useSelector(selectCartItems);
  const cartCount = useSelector(selectCartCount);
  const subtotal = useSelector(selectSubtotal);
  const discount = useSelector(selectDiscount);
  const tax = useSelector(selectTax);
  const finalTotal = useSelector(selectFinalTotal);
  const coupon = useSelector((state) => state.cart.coupon);

  // Fetch products and categories
  useEffect(() => {
    dispatch(fetchProducts());
    dispatch(fetchCategories());
  }, [dispatch]);

  // Apply coupon
  const handleApplyCoupon = () => {
    const couponInput = document.getElementById("coupon-input");

    if (couponInput) {
      dispatch(applyCoupon(couponInput.value));
    }
  };

  return (
    <div className="assignment12">
      <h1>E-Commerce Store</h1>

      {/* Authentication */}
      <div className="auth-section">
        {user ? (
          <>
            <span>Welcome, {user.name}</span>

            <button onClick={() => dispatch(logout())}>
              Logout
            </button>
          </>
        ) : (
          <button
            onClick={() => dispatch(login({ name: "Demo User" }))}
          >
            Login as Demo User
          </button>
        )}

        <button
          onClick={() => {
            window.location.href = "/orders";
          }}
        >
          My Orders
        </button>
      </div>

      {/* Product Search and Filters */}
      <section className="product-filters">
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => dispatch(setSearch(e.target.value))}
        />

        <select
          value={category}
          onChange={(e) => dispatch(setCategory(e.target.value))}
        >
          <option value="all">All Categories</option>

          {categories.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>

        <select
          value={sortBy}
          onChange={(e) => dispatch(setSortBy(e.target.value))}
        >
          <option value="default">Default Sorting</option>
          <option value="low-high">Price: Low to High</option>
          <option value="high-low">Price: High to Low</option>
        </select>
      </section>

      {categoriesLoading && <p>Loading categories...</p>}

      {categoriesError && (
        <p>Error loading categories: {categoriesError}</p>
      )}

      {/* Product List */}
      <section className="products-section">
        <h2>Products</h2>

        {loading && <p>Loading products...</p>}

        {error && <p>Error loading products: {error}</p>}

        {!loading && !error && products.length === 0 && (
          <p>No products found.</p>
        )}

        {!loading && !error && products.length > 0 && (
          <div className="products-grid">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>

      {/* Shopping Cart */}
      <section className="cart-section">
        <h2>Shopping Cart ({cartCount})</h2>

        {cartItems.length === 0 ? (
          <p>Your cart is empty.</p>
        ) : (
          <>
            {cartItems.map((item) => (
              <div key={item.id} className="cart-item">
                <span>{item.title}</span>

                <span>${item.price.toFixed(2)}</span>

                <button
                  onClick={() => dispatch(decreaseQuantity(item.id))}
                >
                  −
                </button>

                <span>{item.quantity}</span>

                <button
                  onClick={() => dispatch(increaseQuantity(item.id))}
                >
                  +
                </button>

                <button
                  onClick={() => dispatch(removeFromCart(item.id))}
                >
                  Remove
                </button>
              </div>
            ))}

            {/* Price Summary */}
            <div className="cart-summary">
              <h3>Subtotal: ${subtotal.toFixed(2)}</h3>
              <h3>Discount: ${discount.toFixed(2)}</h3>
              <h3>Tax (18%): ${tax.toFixed(2)}</h3>
              <h2>Total: ${finalTotal.toFixed(2)}</h2>
            </div>

            {/* Coupon */}
            <div className="coupon-section">
              <input
                id="coupon-input"
                placeholder="Enter SAVE10 or SAVE20"
              />

              <button onClick={handleApplyCoupon}>
                Apply Coupon
              </button>

              {coupon && (
                <>
                  <p>
                    Applied Coupon: {coupon.code} ({coupon.discount}%)
                  </p>

                  <button onClick={() => dispatch(clearCoupon())}>
                    Remove Coupon
                  </button>
                </>
              )}
            </div>

            {/* Cart Actions */}
            <button onClick={() => dispatch(clearCart())}>
              Clear Cart
            </button>

            <button
              onClick={() => {
                window.location.href = "/checkout";
              }}
            >
              Proceed to Checkout
            </button>
          </>
        )}
      </section>
    </div>
  );
}

export default Assignment12;

