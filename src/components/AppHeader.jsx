/**
 * App Header Component
 * Displays language switcher and logout button in the top-right corner
 */

import React from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Box, IconButton, Tooltip } from "@mui/material";
import LogoutIcon from "@mui/icons-material/Logout";
import { authService } from "../features/auth/services/authService";
import { createLogger } from "../utils/logger";
import { LanguageSwitcher } from "./LanguageSwitcher";

const logger = createLogger("AppHeader");

export const AppHeader = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await authService.logout();
      logger.info("User logged out successfully");
      navigate("/login");
    } catch (error) {
      logger.error("Logout error", error);
    }
  };

  return (
    <Box
      sx={{
        position: "fixed",
        top: 16,
        right: 16,
        zIndex: 1000,
        display: "flex",
        gap: 1,
        alignItems: "center",
      }}
    >
      <LanguageSwitcher />
      <Tooltip title={t("logout")}>
        <IconButton
          onClick={handleLogout}
          color="inherit"
          size="small"
          sx={{
            border: "1px solid rgba(0, 0, 0, 0.12)",
            borderRadius: "4px",
            padding: "8px",
            "&:hover": {
              backgroundColor: "rgba(0, 0, 0, 0.05)",
            },
          }}
        >
          <LogoutIcon />
        </IconButton>
      </Tooltip>
    </Box>
  );
};
