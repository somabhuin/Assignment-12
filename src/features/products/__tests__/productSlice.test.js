
import { describe, it, expect, vi, afterEach } from "vitest";

import productReducer, {
  fetchProducts,
  fetchCategories,
  setCategory,
  setSearch,
  setSortBy,
} from "../productSlice";

describe("Product Slice Tests", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("should update category", () => {
    const state = productReducer(
      undefined,
      setCategory("electronics")
    );

    expect(state.category).toBe("electronics");
  });

  it("should update search", () => {
    const state = productReducer(
      undefined,
      setSearch("phone")
    );

    expect(state.search).toBe("phone");
  });

  it("should update sorting", () => {
    const state = productReducer(
      undefined,
      setSortBy("low-high")
    );

    expect(state.sortBy).toBe("low-high");
  });

  it("should handle product loading", () => {
    const state = productReducer(
      undefined,
      fetchProducts.pending("request-id")
    );

    expect(state.loading).toBe(true);
    expect(state.error).toBeNull();
  });

  it("should handle successful product fetching", () => {
    const products = [
      {
        id: 1,
        title: "Test Product",
        price: 100,
        category: "electronics",
      },
    ];

    const state = productReducer(
      undefined,
      fetchProducts.fulfilled(products, "request-id")
    );

    expect(state.loading).toBe(false);
    expect(state.ids).toContain(1);
    expect(state.entities[1].title).toBe("Test Product");
  });

  it("should handle failed product fetching", () => {
    const state = productReducer(
      undefined,
      fetchProducts.rejected(
        null,
        "request-id",
        undefined,
        "Network Error"
      )
    );

    expect(state.loading).toBe(false);
    expect(state.error).toBe("Network Error");
  });

  it("should handle successful category fetching", () => {
    const categories = ["electronics", "jewelery"];

    const state = productReducer(
      undefined,
      fetchCategories.fulfilled(categories, "request-id")
    );

    expect(state.categories).toEqual(categories);
    expect(state.categoriesLoading).toBe(false);
  });
});

