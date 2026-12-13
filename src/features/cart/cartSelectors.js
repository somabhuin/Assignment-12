
import { createSelector } from "@reduxjs/toolkit";

// Basic selectors
export const selectCartItems = (state) => state.cart.items;
export const selectCoupon = (state) => state.cart.coupon;

// Total quantity of products
export const selectCartCount = createSelector(
  [selectCartItems],
  (items) =>
    items.reduce((total, item) => total + item.quantity, 0)
);

// Subtotal before discount and tax
export const selectSubtotal = createSelector(
  [selectCartItems],
  (items) =>
    items.reduce(
      (total, item) => total + item.price * item.quantity,
      0
    )
);

// Discount amount
export const selectDiscount = createSelector(
  [selectSubtotal, selectCoupon],
  (subtotal, coupon) =>
    coupon ? subtotal * (coupon.discount / 100) : 0
);

// Tax (18% GST after discount)
export const selectTax = createSelector(
  [selectSubtotal, selectDiscount],
  (subtotal, discount) =>
    (subtotal - discount) * 0.18
);

// Final payable amount
export const selectFinalTotal = createSelector(
  [selectSubtotal, selectDiscount, selectTax],
  (subtotal, discount, tax) =>
    Number((subtotal - discount + tax).toFixed(2))
);

