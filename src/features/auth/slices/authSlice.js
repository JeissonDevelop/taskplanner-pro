/**
 * Auth Slice - Redux Toolkit state management for authentication
 * Manages user session, loading states, and errors
 */

import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  user: null,
  isAuthenticated: false,
  loading: true,
  error: null,
  isRegistering: false,
  isLoggingIn: false,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    // Set authenticated user
    setUser: (state, action) => {
      state.user = action.payload;
      state.isAuthenticated = !!action.payload;
      state.error = null;
    },

    // Clear user on logout
    clearUser: (state) => {
      state.user = null;
      state.isAuthenticated = false;
      state.error = null;
    },

    // Set loading state
    setLoading: (state, action) => {
      state.loading = action.payload;
    },

    // Set error
    setError: (state, action) => {
      state.error = action.payload;
    },

    // Register loading
    setRegisterLoading: (state, action) => {
      state.isRegistering = action.payload;
    },

    // Login loading
    setLoginLoading: (state, action) => {
      state.isLoggingIn = action.payload;
    },

    // Clear error
    clearError: (state) => {
      state.error = null;
    },
  },
});

export const {
  setUser,
  clearUser,
  setLoading,
  setError,
  setRegisterLoading,
  setLoginLoading,
  clearError,
} = authSlice.actions;

export default authSlice.reducer;
