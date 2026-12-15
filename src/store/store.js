import { configureStore } from '@reduxjs/toolkit';
import prestamosReducer from './prestamosSlice';

export const store = configureStore({
  reducer: {
    prestamos: prestamosReducer,
  },
});
