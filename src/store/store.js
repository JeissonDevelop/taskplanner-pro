/**
 * Redux Store Configuration
 * Central state management using Redux Toolkit
 * Follows best practices for scalable applications
 */

import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../features/auth/slices/authSlice";
import projectsReducer from "../features/projects/slices/projectsSlice";
import statsReducer from "../features/stats/slices/statsSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    projects: projectsReducer,
    stats: statsReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        // Ignore Firebase objects that are not serializable
        ignoredActions: [
          "auth/setUser",
          "auth/setLoading",
          "projects/setProjects",
          "projects/addProject",
          "projects/updateProject",
        ],
        ignoredPaths: [
          "auth.user",
          "projects", // Ignore all project state to handle Firestore Timestamps
        ],
      },
    }),
});

export default store;
