/**
 * Projects Slice - Redux state for project management
 * Handles CRUD operations, filtering, and project status
 */

import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  projects: [],
  loading: false,
  error: null,
  searchTerm: "",
  filterStatus: "all", // 'all', 'active', 'completed'
  selectedProject: null,
};

const projectsSlice = createSlice({
  name: "projects",
  initialState,
  reducers: {
    // Set projects list
    setProjects: (state, action) => {
      state.projects = action.payload;
      state.error = null;
    },

    // Add new project
    addProject: (state, action) => {
      state.projects.unshift(action.payload);
      state.error = null;
    },

    // Update project
    updateProject: (state, action) => {
      const index = state.projects.findIndex((p) => p.id === action.payload.id);
      if (index !== -1) {
        state.projects[index] = action.payload;
      }
      state.error = null;
    },

    // Delete project
    deleteProject: (state, action) => {
      state.projects = state.projects.filter((p) => p.id !== action.payload);
      state.error = null;
    },

    // Set loading
    setLoading: (state, action) => {
      state.loading = action.payload;
    },

    // Set error
    setError: (state, action) => {
      state.error = action.payload;
    },

    // Set search term
    setSearchTerm: (state, action) => {
      state.searchTerm = action.payload;
    },

    // Set filter status
    setFilterStatus: (state, action) => {
      state.filterStatus = action.payload;
    },

    // Select project
    selectProject: (state, action) => {
      state.selectedProject = action.payload;
    },

    // Clear error
    clearError: (state) => {
      state.error = null;
    },
  },
});

export const {
  setProjects,
  addProject,
  updateProject,
  deleteProject,
  setLoading,
  setError,
  setSearchTerm,
  setFilterStatus,
  selectProject,
  clearError,
} = projectsSlice.actions;

export default projectsSlice.reducer;
