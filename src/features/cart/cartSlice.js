
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  items: [],
  coupon: null,
};

const cartSlice = createSlice({
  name: "cart",
  initialState,

  reducers: {
    addToCart: (state, action) => {
      const product = action.payload;

      const existing = state.items.find(
        (item) => item.id === product.id
      );

      if (existing) {
        existing.quantity += 1;
      } else {
        state.items.push({
          ...product,
          quantity: 1,
        });
      }
    },

    increaseQuantity: (state, action) => {
      const item = state.items.find(
        (product) => product.id === action.payload
      );

      if (item) item.quantity += 1;
    },

    decreaseQuantity: (state, action) => {
      const item = state.items.find(
        (product) => product.id === action.payload
      );

      if (item && item.quantity > 1) {
        item.quantity -= 1;
      }
    },

    removeFromCart: (state, action) => {
      state.items = state.items.filter(
        (item) => item.id !== action.payload
      );
    },

    applyCoupon: (state, action) => {
      const code = action.payload.trim().toUpperCase();

      if (code === "SAVE10") {
        state.coupon = {
          code: "SAVE10",
          discount: 10,
        };
      } else if (code === "SAVE20") {
        state.coupon = {
          code: "SAVE20",
          discount: 20,
        };
      } else {
        state.coupon = null;
      }
    },

    clearCoupon: (state) => {
      state.coupon = null;
    },

    clearCart: (state) => {
      state.items = [];
      state.coupon = null;
    },
  },
});

export const {
  addToCart,
  increaseQuantity,
  decreaseQuantity,
  removeFromCart,
  applyCoupon,
  clearCoupon,
  clearCart,
} = cartSlice.actions;

export default cartSlice.reducer;

