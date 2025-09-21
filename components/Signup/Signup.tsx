"use client";

import React, { useState } from "react";
import { useAuth } from "@/hooks";
import { SignupForm, GoogleAuthSection, AuthToggle } from "../";

interface SignupProps {
  onToggleMode: () => void;
}

export const Signup = ({ onToggleMode }: SignupProps) => {
  const [loading, setLoading] = useState(false);
  const { loginWithGoogle, loginWithGoogleRedirect } = useAuth();

  const handleGoogleSignup = async () => {
    try {
      setLoading(true);
      await loginWithGoogle();
    } catch (error: unknown) {
      console.error("Google signup error:", error);
    }
    setLoading(false);
  };

  return (
    <div className="w-full max-w-md mx-auto bg-white rounded-lg shadow-md p-8">
      <h2 className="text-2xl font-bold text-center text-primary mb-6">
        Sign Up
      </h2>

      <SignupForm onShowLogin={onToggleMode} />

      <GoogleAuthSection
        onPopupClick={handleGoogleSignup}
        onRedirectClick={loginWithGoogleRedirect}
        loading={loading}
      />

      <AuthToggle isLogin={false} onToggle={onToggleMode} />
    </div>
  );
};
