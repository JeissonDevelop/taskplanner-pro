/**
 * Language Switcher Component
 * Allows users to switch between supported languages (ES/EN)
 */

import React from "react";
import { useTranslation } from "react-i18next";
import { IconButton, Menu, MenuItem, Box } from "@mui/material";
import LanguageIcon from "@mui/icons-material/Language";

export const LanguageSwitcher = () => {
  const { i18n } = useTranslation();
  const [anchorEl, setAnchorEl] = React.useState(null);

  const handleOpenMenu = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleCloseMenu = () => {
    setAnchorEl(null);
  };

  const handleLanguageChange = (lang) => {
    i18n.changeLanguage(lang);
    handleCloseMenu();
  };

  const languages = [
    { code: "es", label: "Español" },
    { code: "en", label: "English" },
  ];

  return (
    <Box>
      <IconButton
        onClick={handleOpenMenu}
        color="inherit"
        size="small"
        title="Cambiar idioma / Change language"
      >
        <LanguageIcon />
      </IconButton>
      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleCloseMenu}
      >
        {languages.map((lang) => (
          <MenuItem
            key={lang.code}
            onClick={() => handleLanguageChange(lang.code)}
            selected={i18n.language === lang.code}
          >
            {lang.label}
          </MenuItem>
        ))}
      </Menu>
    </Box>
  );
};
