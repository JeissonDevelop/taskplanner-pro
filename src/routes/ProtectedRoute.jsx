/**
 * ProtectedRoute Component
 * Protects private routes requiring authentication
 * Redirects unauthenticated users to login
 */

import React from "react";
import { Navigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { Skeleton, Box } from "@mui/material";

export const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, loading } = useSelector((state) => state.auth);

  if (loading) {
    return (
      <Box sx={{ p: 3 }}>
        <Skeleton variant="rectangular" height={400} />
      </Box>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return children;
};
