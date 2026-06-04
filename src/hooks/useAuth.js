/**
 * Custom Hook: useAuth
 * Proporciona acceso a funcionalidad de autenticación
 */

import { useSelector, useDispatch } from "react-redux";
import { setError, clearError } from "../features/auth/slices/authSlice";

export const useAuth = () => {
  const dispatch = useDispatch();
  const auth = useSelector((state) => state.auth);

  const handleError = (error) => {
    dispatch(setError(error));
  };

  const clearAuthError = () => {
    dispatch(clearError());
  };

  return {
    ...auth,
    handleError,
    clearAuthError,
  };
};

/**
 * Custom Hook: useProjects
 * Proporciona acceso a funcionalidad de proyectos
 */

import { useSelector, useDispatch } from "react-redux";
import {
  setError as setProjectsError,
  clearError as clearProjectsError,
} from "../features/projects/slices/projectsSlice";

export const useProjects = () => {
  const dispatch = useDispatch();
  const projects = useSelector((state) => state.projects);

  const handleError = (error) => {
    dispatch(setProjectsError(error));
  };

  const clearProjectError = () => {
    dispatch(clearProjectsError());
  };

  return {
    ...projects,
    handleError,
    clearProjectError,
  };
};
