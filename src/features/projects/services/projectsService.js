/**
 * Firestore Projects Service
 * Handles CRUD operations for projects with Firebase Firestore
 * Implements error handling and logging
 */

import {
  collection,
  doc,
  addDoc,
  updateDoc,
  deleteDoc,
  getDoc,
  query,
  where,
  onSnapshot,
  serverTimestamp,
} from "firebase/firestore";
import { db } from "../../../config/firebase";
import { createLogger } from "../../../utils/logger";

const logger = createLogger("ProjectsService");

/**
 * Convert Firestore Timestamps to serializable format
 * Redux doesn't allow non-serializable values like Firestore Timestamp objects
 */
const serializeProject = (project) => {
  return {
    ...project,
    createdAt: project.createdAt?.toMillis?.() || project.createdAt,
    updatedAt: project.updatedAt?.toMillis?.() || project.updatedAt,
  };
};

export const projectsService = {
  /**
   * Create a new project
   * @param {string} userId - User ID
   * @param {Object} projectData - Project data
   * @returns {Promise<Object>} Created project
   */
  createProject: async (userId, projectData) => {
    try {
      logger.info("Creating project", { userId });
      const projectsRef = collection(db, "projects");
      const docRef = await addDoc(projectsRef, {
        ...projectData,
        userId,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
        status: "active",
        progress: 0,
      });
      logger.info("Project created successfully", { projectId: docRef.id });
      // Return serialized data (without Timestamps since they were just created)
      return {
        id: docRef.id,
        ...projectData,
        userId,
        createdAt: new Date().getTime(),
        updatedAt: new Date().getTime(),
      };
    } catch (error) {
      logger.error("Error creating project", error);
      throw error;
    }
  },

  /**
   * Get a specific project by ID
   * @param {string} projectId - Project ID
   * @returns {Promise<Object|null>} Project data or null if not found
   */
  getProjectById: async (projectId) => {
    try {
      logger.info("Getting project by ID", { projectId });
      const docRef = doc(db, "projects", projectId);
      const docSnap = await getDoc(docRef);

      if (!docSnap.exists()) {
        logger.warn("Project not found", { projectId });
        return null;
      }

      const project = serializeProject({
        id: docSnap.id,
        ...docSnap.data(),
      });
      logger.debug("Project retrieved", { projectId });
      return project;
    } catch (error) {
      logger.error("Error getting project", error);
      throw error;
    }
  },

  /**
   * @param {string} userId - User ID
   * @param {Function} callback - Callback when projects change
   * @returns {Function} Unsubscribe function
   */
  subscribeToProjects: (userId, callback) => {
    try {
      logger.info("Subscribing to projects", { userId });
      const q = query(
        collection(db, "projects"),
        where("userId", "==", userId),
      );

      const unsubscribe = onSnapshot(q, (snapshot) => {
        const projects = snapshot.docs.map((doc) =>
          serializeProject({
            id: doc.id,
            ...doc.data(),
          }),
        );
        logger.debug("Projects fetched", { count: projects.length });
        callback(projects);
      });

      return unsubscribe;
    } catch (error) {
      logger.error("Error subscribing to projects", error);
      throw error;
    }
  },

  /**
   * Update a project
   * @param {string} projectId - Project ID
   * @param {Object} updates - Updates to apply
   * @returns {Promise<void>}
   */
  updateProject: async (projectId, updates) => {
    try {
      logger.info("Updating project", { projectId });
      const projectRef = doc(db, "projects", projectId);
      await updateDoc(projectRef, {
        ...updates,
        updatedAt: serverTimestamp(),
      });
      logger.info("Project updated successfully", { projectId });
    } catch (error) {
      logger.error("Error updating project", error);
      throw error;
    }
  },

  /**
   * Delete a project
   * @param {string} projectId - Project ID
   * @returns {Promise<void>}
   */
  deleteProject: async (projectId) => {
    try {
      logger.info("Deleting project", { projectId });
      await deleteDoc(doc(db, "projects", projectId));
      logger.info("Project deleted successfully", { projectId });
    } catch (error) {
      logger.error("Error deleting project", error);
      throw error;
    }
  },
};
