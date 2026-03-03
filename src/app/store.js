// src/app/store.js
import { configureStore } from '@reduxjs/toolkit';
import appointmentsReducer from '../features/appointments/appointmentsSlice';
import mastersReducer from '../features/masters/mastersSlice';

export const store = configureStore({
  reducer: {
    appointments: appointmentsReducer,
    masters: mastersReducer
  }
});