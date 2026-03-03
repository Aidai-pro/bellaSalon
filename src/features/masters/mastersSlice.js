// src/features/masters/mastersSlice.js
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

export const fetchMasters = createAsyncThunk(
  'masters/fetchMasters',
  async () => {
    const response = await fetch('/api/data.json');
    const data = await response.json();
    return data.masters;
  }
);

const initialState = {
  items: [],
  loading: false,
  error: null
};

const mastersSlice = createSlice({
  name: 'masters',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchMasters.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchMasters.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchMasters.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  }
});

export default mastersSlice.reducer;