import { configureStore } from '@reduxjs/toolkit';
import counterReducer from './counterSlice.js';
import productsReducer from './productsSlice.js';

// Q1: centralized store. Q2/Q3: slices are registered here.
const store = configureStore({
  reducer: {
    counter: counterReducer,
    products: productsReducer,
  },
});

export default store;
