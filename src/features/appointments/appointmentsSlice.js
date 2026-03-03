// src/features/appointments/appointmentsSlice.js
import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  items: [
    {
      id: '1',
      service: 'Маникюр',
      master: 'Анна Петрова',
      masterId: 1,
      date: '2026-03-03',
      time: '11:00',
      clientName: '',
      phone: '2222454542532'
    }
  ],
  loading: false,
  error: null
};

const appointmentsSlice = createSlice({
  name: 'appointments',
  initialState,
  reducers: {
    addAppointment: (state, action) => {
      state.items.push(action.payload);
    },
    removeAppointment: (state, action) => {
      state.items = state.items.filter(item => item.id !== action.payload);
    },
    clearAppointments: (state) => {
      state.items = [];
    }
  }
});

export const { addAppointment, removeAppointment, clearAppointments } = appointmentsSlice.actions;
export default appointmentsSlice.reducer;