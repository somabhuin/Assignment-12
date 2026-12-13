
import { describe, it, expect } from "vitest";

import cartReducer, {
  addToCart,
  increaseQuantity,
  decreaseQuantity,
  removeFromCart,
  applyCoupon,
  clearCoupon,
  clearCart,
} from "../cartSlice";

const product = {
  id: 1,
  title: "Test Product",
  price: 100,
};

describe("Cart Slice Tests", () => {
  it("should add a product to cart", () => {
    const state = cartReducer(
      { items: [], coupon: null },
      addToCart(product)
    );

    expect(state.items).toHaveLength(1);
    expect(state.items[0].quantity).toBe(1);
  });

  it("should increase product quantity", () => {
    const initialState = {
      items: [{ ...product, quantity: 1 }],
      coupon: null,
    };

    const state = cartReducer(
      initialState,
      increaseQuantity(1)
    );

    expect(state.items[0].quantity).toBe(2);
  });

  it("should decrease product quantity", () => {
    const initialState = {
      items: [{ ...product, quantity: 2 }],
      coupon: null,
    };

    const state = cartReducer(
      initialState,
      decreaseQuantity(1)
    );

    expect(state.items[0].quantity).toBe(1);
  });

  it("should remove a product", () => {
    const initialState = {
      items: [{ ...product, quantity: 1 }],
      coupon: null,
    };

    const state = cartReducer(
      initialState,
      removeFromCart(1)
    );

    expect(state.items).toHaveLength(0);
  });

  it("should apply SAVE10 coupon", () => {
    const state = cartReducer(
      { items: [], coupon: null },
      applyCoupon("SAVE10")
    );

    expect(state.coupon.discount).toBe(10);
  });

  it("should apply SAVE20 coupon", () => {
    const state = cartReducer(
      { items: [], coupon: null },
      applyCoupon("SAVE20")
    );

    expect(state.coupon.discount).toBe(20);
  });

  it("should clear coupon", () => {
    const state = cartReducer(
      {
        items: [],
        coupon: { code: "SAVE10", discount: 10 },
      },
      clearCoupon()
    );

    expect(state.coupon).toBeNull();
  });

  it("should clear the cart", () => {
    const state = cartReducer(
      {
        items: [{ ...product, quantity: 2 }],
        coupon: { code: "SAVE10", discount: 10 },
      },
      clearCart()
    );

    expect(state.items).toHaveLength(0);
    expect(state.coupon).toBeNull();
  });
});

