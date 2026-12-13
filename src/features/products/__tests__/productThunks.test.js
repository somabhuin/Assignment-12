
import { describe, it, expect, vi, afterEach } from "vitest";
import { configureStore } from "@reduxjs/toolkit";

import productReducer, {
  fetchProducts,
  fetchCategories,
} from "../productSlice";

const createTestStore = () =>
  configureStore({
    reducer: {
      products: productReducer,
    },
  });

describe("Product Async Thunk Tests", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("should fetch products successfully", async () => {
    const mockProducts = [
      {
        id: 1,
        title: "Test Product",
        price: 100,
        category: "electronics",
      },
    ];

    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => mockProducts,
      })
    );

    const store = createTestStore();

    await store.dispatch(fetchProducts());

    const state = store.getState().products;

    expect(state.loading).toBe(false);
    expect(state.ids).toContain(1);
    expect(state.entities[1].title).toBe("Test Product");
  });

  it("should handle product API failure", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: false,
      })
    );

    const store = createTestStore();

    await store.dispatch(fetchProducts());

    const state = store.getState().products;

    expect(state.loading).toBe(false);
    expect(state.error).toBe("Failed to fetch products");
  });

  it("should fetch categories successfully", async () => {
    const mockCategories = ["electronics", "jewelery"];

    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => mockCategories,
      })
    );

    const store = createTestStore();

    await store.dispatch(fetchCategories());

    const state = store.getState().products;

    expect(state.categories).toEqual(mockCategories);
    expect(state.categoriesLoading).toBe(false);
  });
});

