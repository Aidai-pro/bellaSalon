// src/features/auth/authSlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

// Кастомная регистрация
export const registerUser = createAsyncThunk(
  "auth/register",
  async (userData, { rejectWithValue }) => {
    const users = JSON.parse(localStorage.getItem("users") || "[]");
    
    if (users.find(u => u.email === userData.email)) {
      return rejectWithValue("Email уже существует");
    }
    
    const newUser = { id: Date.now(), ...userData };
    users.push(newUser);
    localStorage.setItem("users", JSON.stringify(users));
    
    return newUser;
  }
);

// Логин с проверкой
export const loginUser = createAsyncThunk(
  "auth/login",
  async (credentials, { rejectWithValue }) => {
    const users = JSON.parse(localStorage.getItem("users") || "[]");
    
    const user = users.find(u => u.email === credentials.email && u.password === credentials.password);
    
    if (!user) {
      return rejectWithValue("Неверный логин или пароль");
    }
    
    localStorage.setItem("currentUser", JSON.stringify(user));
    return user;
  }
);

const authSlice = createSlice({
  name: "auth",
  initialState: {
    user: null,
    loading: false,
    error: null
  },
  extraReducers: (builder) => {
    builder
      .addCase(registerUser.pending, (state) => {
        state.loading = true;
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  }
});

export default authSlice.reducer;