// Validation utility functions for forms

export interface ValidationResult {
  isValid: boolean;
  error: string;
}

// Email validation
export const validateEmail = (email: string): ValidationResult => {
  if (!email) {
    return { isValid: false, error: "Email is required" };
  }

  if (!/\S+@\S+\.\S+/.test(email)) {
    return { isValid: false, error: "Please enter a valid email address" };
  }

  return { isValid: true, error: "" };
};

// Password validation
export const validatePassword = (password: string): ValidationResult => {
  if (!password) {
    return { isValid: false, error: "Password is required" };
  }

  if (password.length < 6) {
    return { isValid: false, error: "Password must be at least 6 characters" };
  }

  return { isValid: true, error: "" };
};

// Confirm password validation
export const validateConfirmPassword = (
  password: string,
  confirmPassword: string
): ValidationResult => {
  if (!confirmPassword) {
    return { isValid: false, error: "Please confirm your password" };
  }

  if (password !== confirmPassword) {
    return { isValid: false, error: "Passwords do not match" };
  }

  return { isValid: true, error: "" };
};

// Display name validation (optional field)
export const validateDisplayName = (displayName: string): ValidationResult => {
  if (displayName && displayName.length < 2) {
    return { isValid: false, error: "Name must be at least 2 characters" };
  }

  return { isValid: true, error: "" };
};

// Login form validation
export const validateLoginForm = (
  email: string,
  password: string
): ValidationResult => {
  const emailValidation = validateEmail(email);
  if (!emailValidation.isValid) {
    return emailValidation;
  }

  const passwordValidation = validatePassword(password);
  if (!passwordValidation.isValid) {
    return passwordValidation;
  }

  return { isValid: true, error: "" };
};

// Signup form validation
export const validateSignupForm = (
  email: string,
  password: string,
  confirmPassword: string,
  displayName?: string
): ValidationResult => {
  const emailValidation = validateEmail(email);
  if (!emailValidation.isValid) {
    return emailValidation;
  }

  const passwordValidation = validatePassword(password);
  if (!passwordValidation.isValid) {
    return passwordValidation;
  }

  const confirmPasswordValidation = validateConfirmPassword(
    password,
    confirmPassword
  );
  if (!confirmPasswordValidation.isValid) {
    return confirmPasswordValidation;
  }

  if (displayName) {
    const displayNameValidation = validateDisplayName(displayName);
    if (!displayNameValidation.isValid) {
      return displayNameValidation;
    }
  }

  return { isValid: true, error: "" };
};

// Firebase auth error messages
export const getFirebaseErrorMessage = (errorCode: string): string => {
  const errorMessages: { [key: string]: string } = {
    "auth/user-not-found": "No account found with this email address",
    "auth/wrong-password": "Incorrect password",
    "auth/invalid-email": "Invalid email address",
    "auth/user-disabled": "This account has been disabled",
    "auth/too-many-requests":
      "Too many failed attempts. Please try again later",
    "auth/email-already-in-use": "An account with this email already exists",
    "auth/weak-password":
      "Password is too weak. Please choose a stronger password",
    "auth/operation-not-allowed": "This sign-in method is not allowed",
    "auth/network-request-failed":
      "Network error. Please check your connection",
    "auth/popup-closed-by-user": "Sign-in popup was closed",
    "auth/cancelled-popup-request": "Sign-in was cancelled",
    "auth/account-exists-with-different-credential":
      "An account already exists with this email using a different sign-in method",
  };

  return (
    errorMessages[errorCode] || "An unexpected error occurred. Please try again"
  );
};
