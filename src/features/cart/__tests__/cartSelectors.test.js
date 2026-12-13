
import { describe, it, expect } from "vitest";

import {
  selectCartCount,
  selectSubtotal,
  selectDiscount,
  selectTax,
  selectFinalTotal,
} from "../cartSelectors";

const mockState = {
  cart: {
    items: [
      { id: 1, price: 100, quantity: 2 },
      { id: 2, price: 50, quantity: 1 },
    ],
    coupon: null,
  },
};

describe("Cart Selector Tests", () => {
  it("should calculate total quantity", () => {
    expect(selectCartCount(mockState)).toBe(3);
  });

  it("should calculate subtotal", () => {
    expect(selectSubtotal(mockState)).toBe(250);
  });

  it("should calculate discount", () => {
    const state = {
      ...mockState,
      cart: {
        ...mockState.cart,
        coupon: { code: "SAVE10", discount: 10 },
      },
    };

    expect(selectDiscount(state)).toBe(25);
  });

  it("should calculate tax after discount", () => {
    const state = {
      ...mockState,
      cart: {
        ...mockState.cart,
        coupon: { code: "SAVE10", discount: 10 },
      },
    };

    expect(selectTax(state)).toBe(40.5);
  });

  it("should calculate final total", () => {
    const state = {
      ...mockState,
      cart: {
        ...mockState.cart,
        coupon: { code: "SAVE10", discount: 10 },
      },
    };

    expect(selectFinalTotal(state)).toBe(265.5);
  });
});

