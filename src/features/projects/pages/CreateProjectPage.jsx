/**
 * Create Project Page Component
 * Form to create or edit projects
 */

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { useTranslation } from "react-i18next";
import { useForm, Controller } from "react-hook-form";
import {
  Container,
  Paper,
  TextField,
  Button,
  Box,
  Typography,
  Alert,
  CircularProgress,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Slider,
} from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { projectsService } from "../services/projectsService";
import { createLogger } from "../../../utils/logger";

const logger = createLogger("CreateProjectPage");

export const CreateProjectPage = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    control,
    formState: { errors },
  } = useForm({
    defaultValues: {
      name: "",
      description: "",
      status: "active",
      progress: 0,
    },
  });

  const progressValue = watch("progress", 0);

  const onSubmit = async (data) => {
    if (!user?.uid) {
      setError(t("errors.userNotAuthenticated"));
      return;
    }

    setLoading(true);
    setError("");

    try {
      logger.info("Creating project", { name: data.name });

      const projectData = {
        name: data.name,
        description: data.description,
        status: data.status,
        progress: parseInt(data.progress, 10),
      };

      // Auto-complete project if progress reaches 100%
      if (projectData.progress === 100 && projectData.status !== "completed") {
        logger.info("Progress at 100%, auto-completing project");
        projectData.status = "completed";
      }

      await projectsService.createProject(user.uid, projectData);
      logger.info("Project created successfully");

      // Navigate back to dashboard
      navigate("/dashboard");
    } catch (err) {
      logger.error("Failed to create project", err);
      setError(err.message || t("errors.networkError"));
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container maxWidth="sm" sx={{ py: 4 }}>
      <Paper sx={{ p: 4 }}>
        {/* Header */}
        <Box sx={{ display: "flex", alignItems: "center", mb: 3 }}>
          <Button
            startIcon={<ArrowBackIcon />}
            onClick={() => navigate("/dashboard")}
            sx={{ mr: 2 }}
          >
            {t("common.back")}
          </Button>
          <Typography variant="h5" component="h1">
            {t("projects.createProject")}
          </Typography>
        </Box>

        {/* Error Alert */}
        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit(onSubmit)}>
          {/* Project Name */}
          <TextField
            fullWidth
            label={t("projects.name")}
            placeholder="Mi Proyecto"
            margin="normal"
            {...register("name", {
              required: t("errors.nameRequired"),
              minLength: {
                value: 3,
                message: t("errors.nameTooShort"),
              },
            })}
            error={!!errors.name}
            helperText={errors.name?.message}
            disabled={loading}
          />

          {/* Description */}
          <TextField
            fullWidth
            label={t("projects.description")}
            placeholder="Descripción del proyecto..."
            margin="normal"
            multiline
            rows={4}
            {...register("description", {
              required: t("errors.descriptionRequired"),
            })}
            error={!!errors.description}
            helperText={errors.description?.message}
            disabled={loading}
          />

          {/* Status */}
          <Controller
            name="status"
            control={control}
            render={({ field }) => (
              <FormControl fullWidth margin="normal">
                <InputLabel>{t("projects.status")}</InputLabel>
                <Select
                  {...field}
                  label={t("projects.status")}
                  disabled={loading}
                >
                  <MenuItem value="active">
                    {t("projects.statusActive")}
                  </MenuItem>
                  <MenuItem value="completed">
                    {t("projects.statusCompleted")}
                  </MenuItem>
                  <MenuItem value="on-hold">
                    {t("projects.statusOnHold")}
                  </MenuItem>
                </Select>
              </FormControl>
            )}
          />

          {/* Progress */}
          <Box sx={{ mt: 3, mb: 2 }}>
            <Typography gutterBottom>
              {t("projects.progress")}: {progressValue}%
            </Typography>
            <Slider
              min={0}
              max={100}
              step={5}
              value={progressValue}
              onChange={(e, value) => setValue("progress", value)}
              disabled={loading}
            />
          </Box>

          {/* Submit Button */}
          <Button
            type="submit"
            fullWidth
            variant="contained"
            size="large"
            sx={{ mt: 3 }}
            disabled={loading}
          >
            {loading ? (
              <CircularProgress size={24} />
            ) : (
              t("projects.createProject")
            )}
          </Button>
        </form>
      </Paper>
    </Container>
  );
};
