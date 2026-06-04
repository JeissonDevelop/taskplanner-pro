import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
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

const logger = createLogger("EditProjectPage");

export const EditProjectPage = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { projectId } = useParams();
  const { user } = useSelector((state) => state.auth);
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [notFound, setNotFound] = useState(false);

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

  // Load project from Firestore
  useEffect(() => {
    if (!projectId || !user?.uid) {
      return;
    }

    const loadProject = async () => {
      try {
        logger.info("Loading project for edit", {
          projectId,
          userId: user.uid,
        });
        setLoading(true);

        const foundProject = await projectsService.getProjectById(projectId);

        if (!foundProject) {
          logger.warn("Project not found", { projectId });
          setNotFound(true);
          setLoading(false);
          return;
        }

        // Verify project belongs to current user
        if (foundProject.userId !== user.uid) {
          logger.warn("User not authorized to edit this project", {
            projectId,
            userId: user.uid,
          });
          setNotFound(true);
          setLoading(false);
          return;
        }

        logger.info("Project loaded, populating form", { projectId });
        setProject(foundProject);

        // Populate form with project data
        setValue("name", foundProject.name);
        setValue("description", foundProject.description);
        setValue("status", foundProject.status);
        setValue("progress", foundProject.progress || 0);

        setLoading(false);
      } catch (err) {
        logger.error("Error loading project", err);
        setError(t("errors.networkError"));
        setLoading(false);
      }
    };

    loadProject();
  }, [projectId, user?.uid, setValue, t]);

  const progressValue = watch("progress", 0);

  const onSubmit = async (data) => {
    if (!user?.uid || !projectId) {
      setError(t("errors.userNotAuthenticated"));
      return;
    }

    setSubmitting(true);
    setError("");

    try {
      logger.info("Updating project", { projectId });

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

      await projectsService.updateProject(projectId, projectData);
      logger.info("Project updated successfully");

      navigate("/dashboard");
    } catch (err) {
      logger.error("Failed to update project", err);
      setError(err.message || t("errors.networkError"));
    } finally {
      setSubmitting(false);
    }
  };

  // Still loading projects from Firestore (only if projects empty)
  if (loading && !project) {
    return (
      <Container
        maxWidth="sm"
        sx={{
          py: 4,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          minHeight: "100vh",
        }}
      >
        <CircularProgress />
      </Container>
    );
  }

  // Project not found
  if (notFound) {
    return (
      <Container maxWidth="sm" sx={{ py: 4 }}>
        <Paper sx={{ p: 4, textAlign: "center" }}>
          <Alert severity="error" sx={{ mb: 2 }}>
            {t("errors.projectNotFound")}
          </Alert>
          <Typography color="textSecondary" sx={{ mb: 2 }}>
            {t("errors.projectNotFoundDescription") ||
              "El proyecto que intentas editar no existe."}
          </Typography>
          <Button variant="contained" onClick={() => navigate("/dashboard")}>
            {t("common.back")}
          </Button>
        </Paper>
      </Container>
    );
  }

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
            {t("projects.editProject")}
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
            disabled={submitting}
          />

          {/* Description */}
          <TextField
            fullWidth
            label={t("projects.description")}
            placeholder="Descripción del proyecto"
            margin="normal"
            multiline
            rows={4}
            {...register("description", {
              required: t("errors.descriptionRequired"),
            })}
            error={!!errors.description}
            helperText={errors.description?.message}
            disabled={submitting}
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
                  disabled={submitting}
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
              disabled={submitting}
            />
          </Box>

          {/* Submit Button */}
          <Button
            type="submit"
            fullWidth
            variant="contained"
            size="large"
            sx={{ mt: 3 }}
            disabled={submitting}
          >
            {submitting ? <CircularProgress size={24} /> : t("common.save")}
          </Button>
        </form>
      </Paper>
    </Container>
  );
};
