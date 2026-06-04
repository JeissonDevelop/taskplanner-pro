/**
 * Routes Configuration
 * Main routing setup with protected routes and lazy loading
 */

import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { ProtectedRoute } from "./ProtectedRoute";

// Lazy loaded pages
const LoginPage = React.lazy(() =>
  import("../features/auth/pages/LoginPage").then((m) => ({
    default: m.LoginPage,
  })),
);
const RegisterPage = React.lazy(() =>
  import("../features/auth/pages/RegisterPage").then((m) => ({
    default: m.RegisterPage,
  })),
);
const DashboardPage = React.lazy(() =>
  import("../features/projects/pages/DashboardPage").then((m) => ({
    default: m.DashboardPage,
  })),
);
const CreateProjectPage = React.lazy(() =>
  import("../features/projects/pages/CreateProjectPage").then((m) => ({
    default: m.CreateProjectPage,
  })),
);
const EditProjectPage = React.lazy(() =>
  import("../features/projects/pages/EditProjectPage").then((m) => ({
    default: m.EditProjectPage,
  })),
);

export const RoutesConfig = () => {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />

      {/* Protected Routes */}
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <DashboardPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/projects/new"
        element={
          <ProtectedRoute>
            <CreateProjectPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/projects/edit/:projectId"
        element={
          <ProtectedRoute>
            <EditProjectPage />
          </ProtectedRoute>
        }
      />

      {/* Default redirect */}
      <Route path="/" element={<Navigate to="/dashboard" replace />} />
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  );
};
