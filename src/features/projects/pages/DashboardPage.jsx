/**
 * Dashboard Page Component
 * Main page after login showing project overview and statistics
 * Implements lazy loading for projects and stats
 */

import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useTranslation } from "react-i18next";
import {
  Container,
  Box,
  Grid,
  Typography,
  Paper,
  Card,
  CardContent,
  CardActions,
  LinearProgress,
  Button,
  TextField,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  IconButton,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import { projectsService } from "../services/projectsService";
import { setProjects, setLoading, setError } from "../slices/projectsSlice";
import { createLogger } from "../../../utils/logger";

const logger = createLogger("DashboardPage");

const StatCard = ({ title, value }) => (
  <Paper
    elevation={0}
    sx={{
      p: 3,
      borderRadius: 2,
      textAlign: "center",
      backgroundColor: "background.paper",
    }}
  >
    <Typography variant="subtitle1" color="text.secondary" gutterBottom>
      {title}
    </Typography>
    <Typography variant="h4" component="div" fontWeight="700">
      {value}
    </Typography>
  </Paper>
);

export const DashboardPage = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const { projects, loading, error } = useSelector((state) => state.projects);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [projectToDelete, setProjectToDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (!user?.uid) return;

    dispatch(setLoading(true));
    logger.info("Loading projects from Firestore", { userId: user.uid });

    try {
      const unsubscribe = projectsService.subscribeToProjects(
        user.uid,
        (projectsList) => {
          dispatch(setProjects(projectsList));
          dispatch(setLoading(false));
        },
      );

      return unsubscribe;
    } catch (err) {
      logger.error("Failed to load projects", err);
      dispatch(setError(t("errors.networkError")));
      dispatch(setLoading(false));
    }
  }, [user?.uid, dispatch, t]);

  // Filter and search projects
  const filteredProjects = projects.filter((project) => {
    const matchesSearch = project.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    const matchesFilter =
      filterStatus === "all" || project.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  const activeProjects = projects.filter((p) => p.status === "active").length;
  const completedProjects = projects.filter(
    (p) => p.status === "completed",
  ).length;

  // Calculate completion rate as average progress
  const completionRate =
    projects.length > 0
      ? Math.round(
          projects.reduce((sum, p) => sum + (p.progress || 0), 0) /
            projects.length,
        )
      : 0;

  const handleDeleteClick = (project) => {
    setProjectToDelete(project);
    setDeleteDialogOpen(true);
  };

  const handleDeleteConfirm = async () => {
    if (!projectToDelete) return;

    setDeleting(true);
    try {
      logger.info("Deleting project", { projectId: projectToDelete.id });
      await projectsService.deleteProject(projectToDelete.id);
      logger.info("Project deleted successfully");
      setDeleteDialogOpen(false);
      setProjectToDelete(null);
    } catch (err) {
      logger.error("Failed to delete project", err);
      dispatch(setError(t("errors.deleteProjectFailed")));
    } finally {
      setDeleting(false);
    }
  };

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      {/* Header */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 4,
        }}
      >
        <Typography variant="h4" component="h1">
          {t("dashboard.welcome")}, {user?.email}!
        </Typography>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          href="/projects/new"
        >
          {t("projects.createProject")}
        </Button>
      </Box>

      {/* Stats */}
      <Grid container spacing={2} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title={t("dashboard.totalProjects")}
            value={projects.length}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title={t("dashboard.activeProjects")}
            value={activeProjects}
            color="success"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title={t("dashboard.completedProjects")}
            value={completedProjects}
            color="info"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title={t("dashboard.completionRate")}
            value={`${completionRate}%`}
            color="warning"
          />
        </Grid>
      </Grid>

      {/* Loading State */}
      {loading && <LinearProgress sx={{ mb: 2 }} />}

      {/* Error State */}
      {error && (
        <Paper sx={{ p: 2, mb: 2, backgroundColor: "#ffebee" }}>
          <Typography color="error">{error}</Typography>
        </Paper>
      )}

      {/* Projects List */}
      <Paper sx={{ p: 3 }}>
        <Typography variant="h6" gutterBottom>
          {t("projects.myProjects")}
        </Typography>

        {/* Search and Filter */}
        {projects.length > 0 && (
          <Box sx={{ mb: 3, display: "flex", gap: 2, flexWrap: "wrap" }}>
            <TextField
              placeholder={t("projects.search")}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              variant="outlined"
              size="small"
              sx={{ flex: 1, minWidth: 200 }}
            />
            <FormControl sx={{ minWidth: 150 }}>
              <InputLabel>{t("projects.filterByStatus")}</InputLabel>
              <Select
                value={filterStatus}
                label={t("projects.filterByStatus")}
                onChange={(e) => setFilterStatus(e.target.value)}
              >
                <MenuItem value="all">{t("common.all")}</MenuItem>
                <MenuItem value="active">{t("projects.statusActive")}</MenuItem>
                <MenuItem value="completed">
                  {t("projects.statusCompleted")}
                </MenuItem>
                <MenuItem value="on-hold">
                  {t("projects.statusOnHold")}
                </MenuItem>
              </Select>
            </FormControl>
          </Box>
        )}

        {projects.length === 0 ? (
          <Box sx={{ textAlign: "center", py: 4 }}>
            <Typography color="textSecondary">
              {t("projects.noProjects")}
            </Typography>
            <Button
              variant="contained"
              sx={{ mt: 2 }}
              href="/projects/new"
              startIcon={<AddIcon />}
            >
              {t("projects.createFirst")}
            </Button>
          </Box>
        ) : filteredProjects.length === 0 ? (
          <Box sx={{ textAlign: "center", py: 4 }}>
            <Typography color="textSecondary">
              {t("projects.noProjectsFound")}
            </Typography>
          </Box>
        ) : (
          <Grid container spacing={2}>
            {filteredProjects.map((project) => (
              <Grid item xs={12} sm={6} md={4} key={project.id}>
                <Card
                  sx={{
                    display: "flex",
                    flexDirection: "column",
                    height: "100%",
                  }}
                >
                  <CardContent sx={{ flexGrow: 1 }}>
                    <Typography variant="h6" gutterBottom noWrap>
                      {project.name}
                    </Typography>
                    <Typography color="textSecondary" variant="body2" noWrap>
                      {project.description}
                    </Typography>
                    <Box sx={{ mt: 2 }}>
                      <LinearProgress
                        variant="determinate"
                        value={project.progress || 0}
                      />
                      <Typography variant="caption" sx={{ mt: 1 }}>
                        {project.progress || 0}%
                      </Typography>
                    </Box>
                    <Box sx={{ mt: 2 }}>
                      <Typography
                        variant="caption"
                        sx={{
                          display: "inline-block",
                          px: 1,
                          py: 0.5,
                          borderRadius: 1,
                          backgroundColor:
                            project.status === "active"
                              ? "#c8e6c9"
                              : project.status === "completed"
                                ? "#bbdefb"
                                : "#fff9c4",
                          color: "#000",
                        }}
                      >
                        {t(
                          `projects.status${project.status.charAt(0).toUpperCase() + project.status.slice(1)}`,
                        )}
                      </Typography>
                    </Box>
                  </CardContent>
                  <CardActions sx={{ justifyContent: "flex-end" }}>
                    <IconButton
                      size="small"
                      href={`/projects/edit/${project.id}`}
                      title={t("common.edit")}
                    >
                      <EditIcon fontSize="small" />
                    </IconButton>
                    <IconButton
                      size="small"
                      color="error"
                      onClick={() => handleDeleteClick(project)}
                      title={t("common.delete")}
                    >
                      <DeleteIcon fontSize="small" />
                    </IconButton>
                  </CardActions>
                </Card>
              </Grid>
            ))}
          </Grid>
        )}
      </Paper>

      {/* Delete Confirmation Dialog */}
      <Dialog
        open={deleteDialogOpen}
        onClose={() => setDeleteDialogOpen(false)}
      >
        <DialogTitle>{t("projects.deleteConfirmTitle")}</DialogTitle>
        <DialogContent>
          <Typography>
            {t("projects.deleteConfirm", { name: projectToDelete?.name })}
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDeleteDialogOpen(false)}>
            {t("common.cancel")}
          </Button>
          <Button
            onClick={handleDeleteConfirm}
            color="error"
            variant="contained"
            disabled={deleting}
          >
            {deleting ? t("common.deleting") : t("common.delete")}
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};
