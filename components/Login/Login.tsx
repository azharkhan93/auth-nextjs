'use client';

import React, { useState } from 'react';
import { useAuth } from '@/hooks';
import { LoginForm, GoogleAuthSection, AuthToggle } from '../';
import { getFirebaseErrorMessage } from '@/utils/validation';

interface LoginProps {
  onToggleMode: () => void;
}

export const Login = ({ onToggleMode }: LoginProps) => {
  const [loading, setLoading] = useState(false);
  const { loginWithGoogle, loginWithGoogleRedirect } = useAuth();

  const handleGoogleLogin = async () => {
    try {
      setLoading(true);
      await loginWithGoogle();
    } catch (error: unknown) {
      console.error('Google login error:', error);
    }
    setLoading(false);
  };

  return (
    <div className="w-full max-w-md mx-auto bg-white rounded-lg shadow-md p-8">
      <h2 className="text-2xl font-bold text-center text-primary mb-6">Sign In</h2>
      
      <LoginForm />

      <GoogleAuthSection
        onPopupClick={handleGoogleLogin}
        onRedirectClick={loginWithGoogleRedirect}
        loading={loading}
      />

      <AuthToggle isLogin={true} onToggle={onToggleMode} />
    </div>
  );
};
