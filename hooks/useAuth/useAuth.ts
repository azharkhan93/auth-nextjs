import { useState, useEffect } from "react";
import axios from "axios";
import {
  User,
  signOut,
  onAuthStateChanged,
  GoogleAuthProvider,
  signInWithPopup,
  signInWithRedirect,
  getRedirectResult,
  signInWithEmailAndPassword,
} from "firebase/auth";
import { auth } from "@/utils/firebase.config";
import { API_ENDPOINTS } from "@/constants";

interface UseAuthReturn {
  currentUser: User | null;
  loading: boolean;
  loginWithGoogle: () => Promise<void>;
  loginWithGoogleRedirect: () => Promise<void>;
  loginWithEmailPassword: (
    email: string,
    password: string
  ) => Promise<{ success: boolean; error?: string }>;
  logout: () => Promise<void>;
}

export const useAuth = (): UseAuthReturn => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  const loginWithGoogle = async () => {
    const provider = new GoogleAuthProvider();
    // Add custom parameters for better user experience
    provider.addScope("email");
    provider.addScope("profile");
    provider.setCustomParameters({
      prompt: "select_account",
    });
    await signInWithPopup(auth, provider);
  };

  const loginWithGoogleRedirect = async () => {
    const provider = new GoogleAuthProvider();
    provider.addScope("email");
    provider.addScope("profile");
    await signInWithRedirect(auth, provider);
  };

  const loginWithEmailPassword = async (email: string, password: string) => {
    try {
      // First, validate with backend
      const payload = {
        email: email,
        password: password,
      };

      const response = await axios.post(API_ENDPOINTS.LOGIN, payload);

      console.log("Backend login successful:", response.data);

      // If backend login is successful, authenticate with Firebase
      if (response.data.success) {
        try {
          // Sign in with Firebase using the same credentials
          const userCredential = await signInWithEmailAndPassword(
            auth,
            email,
            password
          );
          console.log(
            "Firebase authentication successful:",
            userCredential.user
          );

          return { success: true };
        } catch (firebaseError) {
          console.error("Firebase authentication failed:", firebaseError);
          return {
            success: false,
            error: "Authentication failed. Please try again.",
          };
        }
      } else {
        return {
          success: false,
          error: response.data.message || "Login failed",
        };
      }
    } catch (error: unknown) {
      console.error("Login error:", error);

      if (axios.isAxiosError(error)) {
        const errorMessage =
          error.response?.data?.message ||
          error.response?.data?.error ||
          "Failed to log in. Please check your credentials.";
        return { success: false, error: errorMessage };
      } else {
        return {
          success: false,
          error: "An unexpected error occurred. Please try again.",
        };
      }
    }
  };

  const logout = async () => {
    try {
      // Get current user token for backend logout
      const currentUser = auth.currentUser;

      if (currentUser) {
        // Get the ID token for backend logout
        const idToken = await currentUser.getIdToken();

        // Call backend logout API
        try {
          await axios.post(API_ENDPOINTS.LOGOUT, {
            idToken: idToken,
          });
          console.log("Backend logout successful");
        } catch (error) {
          console.error("Backend logout error:", error);
          // Continue with Firebase logout even if backend fails
        }
      }

      // Always sign out from Firebase
      await signOut(auth);
      console.log("Firebase logout successful");
    } catch (error) {
      console.error("Logout error:", error);
      // Force sign out from Firebase even if there's an error
      await signOut(auth);
    }
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user);
      setLoading(false);
    });

    // Handle redirect result for Google authentication
    getRedirectResult(auth).catch((error) => {
      console.error("Redirect result error:", error);
    });

    return unsubscribe;
  }, []);

  return {
    currentUser,
    loading,
    loginWithGoogle,
    loginWithGoogleRedirect,
    loginWithEmailPassword,
    logout,
  };
};
