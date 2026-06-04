/**
 * ErrorBoundary Component
 * Catches React errors and displays a fallback UI
 * Essential for production error handling
 */

import React from "react";
import { Box, Button, Typography, Container } from "@mui/material";
import ErrorIcon from "@mui/icons-material/Error";
import { createLogger } from "../utils/logger";

const logger = createLogger("ErrorBoundary");

export class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      hasError: false,
      error: null,
      errorInfo: null,
    };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    logger.error("Error caught by ErrorBoundary", {
      error: error.toString(),
      componentStack: errorInfo.componentStack,
    });
    this.setState({
      error,
      errorInfo,
    });
  }

  handleReset = () => {
    this.setState({
      hasError: false,
      error: null,
      errorInfo: null,
    });
  };

  render() {
    if (this.state.hasError) {
      return (
        <Container maxWidth="sm">
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              minHeight: "100vh",
              gap: 2,
            }}
          >
            <ErrorIcon sx={{ fontSize: 64, color: "error.main" }} />
            <Typography variant="h4" component="h1">
              Oops! Something went wrong
            </Typography>
            <Typography variant="body1" color="textSecondary" align="center">
              We're sorry for the inconvenience. An unexpected error occurred.
            </Typography>
            {process.env.NODE_ENV === "development" && this.state.error && (
              <Box
                sx={{
                  p: 2,
                  backgroundColor: "#f5f5f5",
                  borderRadius: 1,
                  mt: 2,
                  maxWidth: "100%",
                  overflow: "auto",
                }}
              >
                <Typography
                  variant="caption"
                  component="pre"
                  sx={{ fontFamily: "monospace", fontSize: "0.75rem" }}
                >
                  {this.state.error.toString()}
                  {"\n\n"}
                  {this.state.errorInfo.componentStack}
                </Typography>
              </Box>
            )}
            <Button
              variant="contained"
              onClick={this.handleReset}
              sx={{ mt: 2 }}
            >
              Try Again
            </Button>
          </Box>
        </Container>
      );
    }

    return this.props.children;
  }
}
