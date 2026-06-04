/**
 * Firebase Authentication Service
 * Handles user registration, login, logout, and session management
 */

import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
} from "firebase/auth";
import { auth } from "../../../config/firebase";
import { createLogger } from "../../../utils/logger";

const logger = createLogger("AuthService");

export const authService = {
  /**
   * Register a new user
   * @param {string} email - User email
   * @param {string} password - User password
   * @returns {Promise<Object>} User object
   */
  register: async (email, password) => {
    try {
      logger.info("Attempting user registration", { email });
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        email,
        password,
      );
      logger.info("User registered successfully", {
        uid: userCredential.user.uid,
      });
      return {
        uid: userCredential.user.uid,
        email: userCredential.user.email,
      };
    } catch (error) {
      logger.error("Registration error", error);
      throw error;
    }
  },

  /**
   * Login user
   * @param {string} email - User email
   * @param {string} password - User password
   * @returns {Promise<Object>} User object
   */
  login: async (email, password) => {
    try {
      logger.info("Attempting user login", { email });
      const userCredential = await signInWithEmailAndPassword(
        auth,
        email,
        password,
      );
      logger.info("User logged in successfully", {
        uid: userCredential.user.uid,
      });
      return {
        uid: userCredential.user.uid,
        email: userCredential.user.email,
      };
    } catch (error) {
      logger.error("Login error", error);
      throw error;
    }
  },

  /**
   * Logout user
   * @returns {Promise<void>}
   */
  logout: async () => {
    try {
      logger.info("Logging out user");
      await signOut(auth);
      logger.info("User logged out successfully");
    } catch (error) {
      logger.error("Logout error", error);
      throw error;
    }
  },

  /**
   * Subscribe to auth state changes
   * @param {Function} callback - Callback function
   * @returns {Function} Unsubscribe function
   */
  onAuthStateChange: (callback) => {
    return onAuthStateChanged(auth, (user) => {
      if (user) {
        logger.debug("Auth state changed - User signed in", { uid: user.uid });
        callback({
          uid: user.uid,
          email: user.email,
        });
      } else {
        logger.debug("Auth state changed - User signed out");
        callback(null);
      }
    });
  },

  /**
   * Get current user
   * @returns {Object|null} Current user or null
   */
  getCurrentUser: () => {
    return auth.currentUser
      ? {
          uid: auth.currentUser.uid,
          email: auth.currentUser.email,
        }
      : null;
  },
};
