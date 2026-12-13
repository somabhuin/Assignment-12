
import { createSlice, nanoid } from "@reduxjs/toolkit";

const initialState = {
  orders: [],
};

const orderSlice = createSlice({
  name: "orders",
  initialState,

  reducers: {
    placeOrder: {
      reducer: (state, action) => {
        state.orders.unshift(action.payload);
      },

      prepare: (orderData) => ({
        payload: {
          id: nanoid(),
          ...orderData,
          orderDate: new Date().toISOString(),
          status: "Confirmed",
        },
      }),
    },

    clearOrders: (state) => {
      state.orders = [];
    },
  },
});

export const { placeOrder, clearOrders } = orderSlice.actions;

export default orderSlice.reducer;

