'use client';

import React from 'react';

interface AuthToggleProps {
  isLogin: boolean;
  onToggle: () => void;
}

export const AuthToggle = ({ isLogin, onToggle }: AuthToggleProps) => {
  return (
    <p className="mt-6 text-center text-sm text-secondary">
      {isLogin ? "Don't have an account? " : "Already have an account? "}
      <button
        onClick={onToggle}
        className="text-primary hover:text-primary-dark font-medium cursor-pointer"
      >
        {isLogin ? "Sign up" : "Sign in"}
      </button>
    </p>
  );
};
