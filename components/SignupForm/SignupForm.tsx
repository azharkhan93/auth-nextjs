"use client";

import React, { useState } from "react";
import axios from "axios";
import { Button, FormInput, ErrorMessage } from "../";
import { validateSignupForm } from "@/utils/validation";
import { API_ENDPOINTS } from "@/constants";

interface SignupFormProps {
  onSuccess?: () => void;
  onShowLogin?: () => void;
}

export const SignupForm = ({ onSuccess, onShowLogin }: SignupFormProps) => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Clear previous errors
    setError("");

    // Validate form
    const validation = validateSignupForm(
      formData.email,
      formData.password,
      formData.confirmPassword,
      `${formData.firstName} ${formData.lastName}`.trim()
    );
    if (!validation.isValid) {
      return setError(validation.error);
    }

    try {
      setLoading(true);

      // Prepare payload for backend API
      const payload = {
        email: formData.email,
        password: formData.password,
        firstName: formData.firstName,
        lastName: formData.lastName,
      };

      // Send signup request to backend
      const response = await axios.post(
        API_ENDPOINTS.SIGNUP,
        payload
      );

       console.log("Signup successful:", response.data);
       setError("");
       // Show login form after successful signup
       onShowLogin?.();
    } catch (error: unknown) {
      console.error("Signup error:", error);

      if (axios.isAxiosError(error)) {
        const errorMessage =
          error.response?.data?.message ||
          error.response?.data?.error ||
          "Failed to create account. Please try again.";
        setError(errorMessage);
      } else {
        setError("An unexpected error occurred. Please try again.");
      }
    }
    setLoading(false);
  };

  return (
    <>
      <ErrorMessage message={error} />

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="flex items-center justify-between flex-row gap-3">
        <FormInput
          id="firstName"
          name="firstName"
          type="text"
          label="First Name"
          value={formData.firstName}
          onChange={handleChange}
          autoComplete="given-name"
          required
        />

        <FormInput
          id="lastName"
          name="lastName"
          type="text"
          label="Last Name"
          value={formData.lastName}
          onChange={handleChange}
          autoComplete="family-name"
          required
        />
        </div>
        <div className="flex items-center justify-between flex-row gap-3">

        <FormInput
          id="email"
          name="email"
          type="email"
          label="Email address"
          value={formData.email}
          onChange={handleChange}
          autoComplete="email"
          required
        />

        <FormInput
          id="password"
          name="password"
          type="password"
          label="Password"
          value={formData.password}
          onChange={handleChange}
          autoComplete="new-password"
          required
        />
        </div>

        <FormInput
          id="confirmPassword"
          name="confirmPassword"
          type="password"
          label="Confirm Password"
          value={formData.confirmPassword}
          onChange={handleChange}
          autoComplete="new-password"
          required
        />

        <Button
          type="submit"
          disabled={loading}
          loading={loading}
          className="w-full"
        >
          {loading ? "Creating Account..." : "Sign Up"}
        </Button>
      </form>
    </>
  );
};
