/**
 * Login Page Component
 * Handles user login with email and password validation
 * Integrated with Redux and Firebase
 */

import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { useTranslation } from "react-i18next";
import {
  Container,
  Box,
  TextField,
  Button,
  Typography,
  Alert,
  CircularProgress,
  Paper,
} from "@mui/material";
import { useForm } from "react-hook-form";
import { setUser, setError, setLoginLoading } from "../slices/authSlice";
import { authService } from "../services/authService";
import { createLogger } from "../../../utils/logger";

const logger = createLogger("LoginPage");

export const LoginPage = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { isLoggingIn, error } = useSelector((state) => state.auth);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    mode: "onBlur",
  });

  const onSubmit = async (data) => {
    try {
      dispatch(setLoginLoading(true));
      logger.info("Login attempt", { email: data.email });

      const user = await authService.login(data.email, data.password);
      dispatch(setUser(user));
      logger.info("Login successful");

      navigate("/dashboard");
    } catch (err) {
      logger.error("Login failed", err);
      dispatch(setError(t("auth.loginError")));
    } finally {
      dispatch(setLoginLoading(false));
    }
  };

  return (
    <Container maxWidth="sm">
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          minHeight: "100vh",
          gap: 3,
        }}
      >
        <Paper elevation={3} sx={{ p: 4, width: "100%" }}>
          <Typography variant="h4" component="h1" gutterBottom align="center">
            {t("auth.login")}
          </Typography>

          {error && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {error}
            </Alert>
          )}

          <Box component="form" onSubmit={handleSubmit(onSubmit)} noValidate>
            <TextField
              fullWidth
              label={t("auth.email")}
              type="email"
              margin="normal"
              {...register("email", {
                required: t("common.error"),
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: t("common.error"),
                },
              })}
              error={!!errors.email}
              helperText={errors.email?.message}
              disabled={isLoggingIn}
            />

            <TextField
              fullWidth
              label={t("auth.password")}
              type="password"
              margin="normal"
              {...register("password", {
                required: t("common.error"),
                minLength: { value: 6, message: t("common.error") },
              })}
              error={!!errors.password}
              helperText={errors.password?.message}
              disabled={isLoggingIn}
            />

            <Button
              fullWidth
              variant="contained"
              type="submit"
              sx={{ mt: 3, mb: 2 }}
              disabled={isLoggingIn}
            >
              {isLoggingIn ? <CircularProgress size={24} /> : t("auth.signIn")}
            </Button>
          </Box>

          <Typography align="center">
            {t("auth.noAccount")}{" "}
            <Link
              to="/register"
              style={{ textDecoration: "none", color: "primary.main" }}
            >
              {t("auth.register")}
            </Link>
          </Typography>
        </Paper>
      </Box>
    </Container>
  );
};
