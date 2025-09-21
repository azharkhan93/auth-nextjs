'use client';

import React from 'react';
import { useAuth } from '@/hooks';
import { Button } from '../Button/Button';

interface LogoutButtonProps {
  variant?: 'primary' | 'secondary';
  className?: string;
  children?: React.ReactNode;
  onLogoutSuccess?: () => void;
}

export const LogoutButton = ({ 
  variant = 'secondary', 
  className = '',
  children = 'Logout',
  onLogoutSuccess 
}: LogoutButtonProps) => {
  const { logout } = useAuth();

  const handleLogout = async () => {
    try {
      await logout();
      onLogoutSuccess?.();
    } catch (error) {
      console.error('Failed to log out:', error);
    }
  };

  return (
    <Button
      onClick={handleLogout}
      variant={variant}
      className={className}
    >
      {children}
    </Button>
  );
};
