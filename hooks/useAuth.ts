import { auth } from "@/config/firebase.config";
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
  User,
} from "firebase/auth";
import { useEffect, useState } from "react";

/**
 * Custom hook for Firebase Authentication.
 * Wrapper around Firebase Auth SDK to provide simplified login, signup, logout, and user management.
 *
 * @returns {Object} Auth methods and current user state.
 */
export const useAuth = () => {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser(user);
    });
    return () => unsubscribe();
  }, []);

  /**
   * Logs in an existing user with email and password.
   *
   * @param {string} email - User email.
   * @param {string} password - User password.
   * @returns {Promise<{success: boolean, user?: User, error?: string}>} Result object.
   */
  const login = async (email: string, password: string) => {
    try {
      const userCredential = await signInWithEmailAndPassword(
        auth,
        email,
        password
      );
      return { success: true, user: userCredential.user };
    } catch (error: any) {
      return { success: false, error: error.message };
    }
  };

  /**
   * Registers a new user with email and password.
   *
   * @param {string} email - User email.
   * @param {string} password - User password.
   * @returns {Promise<{success: boolean, user?: User, error?: string}>} Result object.
   */
  const signup = async (email: string, password: string) => {
    try {
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );
      return { success: true, user: userCredential.user };
    } catch (error: any) {
      return { success: false, error: error.message };
    }
  };

  /**
   * Updates the display name of the currently logged-in user.
   *
   * @param {string} name - New display name.
   * @returns {Promise<{success: boolean, error?: string}>} Result of the update operation.
   */
  const updateUserName = async (name: string) => {
    try {
      if (auth.currentUser) {
        await updateProfile(auth.currentUser, {
          displayName: name,
        });
        // Force refresh user state
        setUser({ ...auth.currentUser });
        return { success: true };
      }
      return { success: false, error: "No user logged in" };
    } catch (error: any) {
      return { success: false, error: error.message };
    }
  };

  /**
   * Logs out the current user.
   *
   * @returns {Promise<{success: boolean, error?: string}>} Result of the logout operation.
   */
  const logout = async () => {
    try {
      await signOut(auth);
      return { success: true };
    } catch (error: any) {
      return { success: false, error: error.message };
    }
  };

  /**
   * Sends a password reset email to the provided address.
   *
   * @param {string} email - Registered email address.
   * @returns {Promise<{success: boolean, error?: string}>} Result of the operation.
   */
  const resetPassword = async (email: string) => {
    try {
      await sendPasswordResetEmail(auth, email);
      return { success: true };
    } catch (error: any) {
      return { success: false, error: error.message };
    }
  };

  return {
    user,
    login,
    signup,
    updateUserName,
    logout,
    resetPassword,
  };
};
