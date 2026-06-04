/**
 * App Main Component
 * Root component that sets up providers, auth listener, and routing
 * Integrates Redux, i18n, Firebase, and routing
 */

import React, { useEffect, Suspense } from "react";
import { BrowserRouter } from "react-router-dom";
import { useDispatch } from "react-redux";
import { ThemeProvider, Box, CircularProgress } from "@mui/material";
import { ErrorBoundary } from "./components/ErrorBoundary";
import { AppHeader } from "./components/AppHeader";
import { RoutesConfig } from "./routes";
import { setUser, setLoading } from "./features/auth/slices/authSlice";
import { authService } from "./features/auth/services/authService";
import { createLogger } from "./utils/logger";
import { theme } from "./theme";
import "./i18n/config";

const logger = createLogger("App");

const LoadingFallback = () => (
  <Box
    sx={{
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      minHeight: "100vh",
    }}
  >
    <CircularProgress />
  </Box>
);

function App() {
  const dispatch = useDispatch();

  // Auth state listener
  useEffect(() => {
    logger.info("Setting up auth state listener");

    const unsubscribe = authService.onAuthStateChange((user) => {
      if (user) {
        dispatch(setUser(user));
        logger.info("User authenticated", { uid: user.uid });
      } else {
        dispatch(setUser(null));
        logger.info("User logged out");
      }
      dispatch(setLoading(false));
    });

    return unsubscribe;
  }, [dispatch]);

  return (
    <ErrorBoundary>
      <ThemeProvider theme={theme}>
        <BrowserRouter
          future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
        >
          <AppHeader />
          <Suspense fallback={<LoadingFallback />}>
            <RoutesConfig />
          </Suspense>
        </BrowserRouter>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
