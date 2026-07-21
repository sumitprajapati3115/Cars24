import { configureStore } from '@reduxjs/toolkit';

export const store = configureStore({
  reducer: {
    auth: (state = {}) => state,
    cars: (state = []) => state,
    dealer: (state = {}) => state,
    user: (state = {}) => state,
  },
});

export default store;
