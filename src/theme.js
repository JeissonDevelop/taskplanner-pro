/**
 * Application Theme Configuration
 * Defines a professional and elegant Material-UI theme
 */

import { createTheme } from "@mui/material";

export const theme = createTheme({
  palette: {
    mode: "light",
    primary: {
      main: "#6200EE", // A modern purple
      light: "#BB86FC",
      dark: "#3700B3",
      contrastText: "#FFFFFF",
    },
    secondary: {
      main: "#03DAC6", // A vibrant teal for accents
      light: "#A7FFEA",
      dark: "#00A896",
      contrastText: "#000000",
    },
    background: {
      default: "#f4f5f7", // A very light grey for the background
      paper: "#ffffff",
    },
    text: {
      primary: "#121212",
      secondary: "#5f6368",
    },
    error: {
      main: "#B00020",
    },
    success: {
      main: "#00C853",
    },
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
    h4: {
      fontWeight: 700,
      fontSize: "2.125rem",
    },
    h5: {
      fontWeight: 600,
      fontSize: "1.5rem",
    },
    h6: {
      fontWeight: 600,
      fontSize: "1.25rem",
    },
    subtitle1: {
      fontSize: "1rem",
      fontWeight: 500,
    },
    body1: {
      fontSize: "1rem",
    },
    button: {
      textTransform: "none", // Less shouting buttons
      fontWeight: 600,
    },
  },
  shape: {
    borderRadius: 8, // Softer corners
  },
  components: {
    MuiPaper: {
      styleOverrides: {
        root: {
          boxShadow: "0px 4px 12px rgba(0, 0, 0, 0.05)", // Subtle shadows
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          boxShadow: "0px 4px 12px rgba(0, 0, 0, 0.05)",
          transition: "transform 0.2s ease-in-out, box-shadow 0.2s ease-in-out",
          "&:hover": {
            transform: "translateY(-4px)",
            boxShadow: "0px 8px 24px rgba(0, 0, 0, 0.1)",
          },
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          padding: "10px 20px",
        },
        containedPrimary: {
          boxShadow: "none",
          "&:hover": {
            boxShadow: "none",
          },
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          boxShadow: "none",
          backgroundColor: "transparent",
          color: "#121212",
        },
      },
    },
  },
});
