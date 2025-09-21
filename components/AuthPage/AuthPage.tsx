'use client';

import React, { useState } from 'react';
import { Login } from '../Login';
import { Signup } from '../Signup';

export const AuthPage = () => {
  const [isLogin, setIsLogin] = useState(true);

  const toggleMode = () => {
    setIsLogin(!isLogin);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        {isLogin ? (
          <Login onToggleMode={toggleMode} />
        ) : (
          <Signup onToggleMode={toggleMode} />
        )}
      </div>
    </div>
  );
};
