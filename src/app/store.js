
import { configureStore } from "@reduxjs/toolkit";

import productReducer from "../features/products/productSlice";
import cartReducer from "../features/cart/cartSlice";
import authReducer from "../features/auth/authSlice";
import orderReducer from "../features/orders/orderSlice";

import loggerMiddleware from "./loggerMiddleware";

const STORAGE_KEY = "assignment12State";

const loadState = () => {
  try {
    const savedState = localStorage.getItem(STORAGE_KEY);
    return savedState ? JSON.parse(savedState) : undefined;
  } catch (error) {
    console.error("Failed to load saved state:", error);
    return undefined;
  }
};

export const store = configureStore({
  reducer: {
    products: productReducer,
    cart: cartReducer,
    auth: authReducer,
    orders: orderReducer,
  },

  preloadedState: loadState(),

  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(loggerMiddleware),
});

store.subscribe(() => {
  try {
    const state = store.getState();

    const stateToSave = {
      cart: state.cart,
      auth: state.auth,
      orders: state.orders,
    };

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(stateToSave)
    );
  } catch (error) {
    console.error("State persistence failed:", error);
  }
});

