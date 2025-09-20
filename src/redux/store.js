// src/redux/store.js
import { configureStore } from "@reduxjs/toolkit";
import productReducer from "./productSlice"; // example slice

export const store = configureStore({
  reducer: {
    products: productReducer,
    // you can add more slices here like cart, users, etc.
  },
});
