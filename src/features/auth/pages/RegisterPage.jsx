/**
 * Register Page Component
 * Handles user registration with email and password validation
 * Implements form validation and error handling
 */

import React from "react";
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
import { setUser, setError, setRegisterLoading } from "../slices/authSlice";
import { authService } from "../services/authService";
import { createLogger } from "../../../utils/logger";

const logger = createLogger("RegisterPage");

export const RegisterPage = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { isRegistering, error } = useSelector((state) => state.auth);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm({
    mode: "onBlur",
  });

  const password = watch("password");

  const onSubmit = async (data) => {
    try {
      if (data.password !== data.confirmPassword) {
        dispatch(setError(t("auth.passwordMismatch")));
        return;
      }

      dispatch(setRegisterLoading(true));
      logger.info("Register attempt", { email: data.email });

      const user = await authService.register(data.email, data.password);
      dispatch(setUser(user));
      logger.info("Registration successful");

      navigate("/dashboard");
    } catch (err) {
      logger.error("Registration failed", err);
      dispatch(setError(t("auth.registerError")));
    } finally {
      dispatch(setRegisterLoading(false));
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
            {t("auth.register")}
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
              disabled={isRegistering}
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
              disabled={isRegistering}
            />

            <TextField
              fullWidth
              label={t("auth.confirmPassword")}
              type="password"
              margin="normal"
              {...register("confirmPassword", {
                required: t("common.error"),
                validate: (value) =>
                  value === password || t("auth.passwordMismatch"),
              })}
              error={!!errors.confirmPassword}
              helperText={errors.confirmPassword?.message}
              disabled={isRegistering}
            />

            <Button
              fullWidth
              variant="contained"
              type="submit"
              sx={{ mt: 3, mb: 2 }}
              disabled={isRegistering}
            >
              {isRegistering ? (
                <CircularProgress size={24} />
              ) : (
                t("auth.signUp")
              )}
            </Button>
          </Box>

          <Typography align="center">
            {t("auth.haveAccount")}{" "}
            <Link
              to="/login"
              style={{ textDecoration: "none", color: "primary.main" }}
            >
              {t("auth.login")}
            </Link>
          </Typography>
        </Paper>
      </Box>
    </Container>
  );
};
