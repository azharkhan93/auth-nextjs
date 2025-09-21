'use client';

import React from 'react';
import { Button } from '../Button/Button';
import { FcGoogle } from 'react-icons/fc';

interface GoogleAuthSectionProps {
  onPopupClick: () => void;
  onRedirectClick: () => void;
  loading: boolean;
}

export const GoogleAuthSection = ({ 
  onPopupClick, 
  onRedirectClick, 
  loading 
}: GoogleAuthSectionProps) => {
  return (
    <div className="mt-6">
      <div className="relative">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-gray-300" />
        </div>
        <div className="relative flex justify-center text-sm">
          <span className="px-2 bg-white text-gray-500">
            Or continue with
          </span>
        </div>
      </div>

      <div className="space-y-2 mt-4">
        <Button
          onClick={onPopupClick}
          disabled={loading}
          loading={loading}
          icon={FcGoogle}
          className="w-full shadow-sm"
        >
          Continue with Google (Popup)
        </Button>

        <Button
          onClick={onRedirectClick}
          disabled={loading}
          loading={loading}
          icon={FcGoogle}
          className="w-full shadow-sm"
        >
          Continue with Google (Redirect)
        </Button>
      </div>
    </div>
  );
};
