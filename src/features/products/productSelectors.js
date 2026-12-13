
import { createSelector } from "@reduxjs/toolkit";
import { productSelectors } from "./productSlice";

// Get all normalized products
export const selectAllProducts = productSelectors.selectAll;

// Get categories from API state
export const selectCategories = (state) => state.products.categories;

// Filter and sort products using memoized selector
export const selectFilteredProducts = createSelector(
  [
    selectAllProducts,
    (state) => state.products.category,
    (state) => state.products.search,
    (state) => state.products.sortBy,
  ],
  (products, category, search, sortBy) => {
    let result = [...products];

    // Category filter
    if (category !== "all") {
      result = result.filter(
        (product) => product.category === category
      );
    }

    // Search filter
    if (search.trim()) {
      const query = search.trim().toLowerCase();

      result = result.filter((product) =>
        product.title.toLowerCase().includes(query)
      );
    }

    // Price sorting
    if (sortBy === "low-high") {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === "high-low") {
      result.sort((a, b) => b.price - a.price);
    }

    return result;
  }
);

