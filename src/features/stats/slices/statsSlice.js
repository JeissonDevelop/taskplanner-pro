/**
 * Stats Slice - Redux state for project statistics
 * Manages dashboard metrics and analytics
 */

import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  totalProjects: 0,
  completedProjects: 0,
  activeProjects: 0,
  completionRate: 0,
  loading: false,
  error: null,
};

const statsSlice = createSlice({
  name: "stats",
  initialState,
  reducers: {
    // Update stats
    setStats: (state, action) => {
      return {
        ...state,
        ...action.payload,
        error: null,
      };
    },

    // Set loading
    setLoading: (state, action) => {
      state.loading = action.payload;
    },

    // Set error
    setError: (state, action) => {
      state.error = action.payload;
    },

    // Clear stats
    clearStats: () => initialState,
  },
});

export const { setStats, setLoading, setError, clearStats } =
  statsSlice.actions;

export default statsSlice.reducer;
