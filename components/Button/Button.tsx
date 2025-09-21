'use client';

import React from 'react';
import { IconType } from 'react-icons';
import { AiOutlineLoading3Quarters } from 'react-icons/ai';

interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  variant?: 'primary' | 'secondary';
  disabled?: boolean;
  loading?: boolean;
  icon?: IconType;
  className?: string;
}

export const Button = ({ 
  children, 
  onClick, 
  type = 'button',
  variant = 'primary',
  disabled = false,
  loading = false,
  icon: Icon,
  className = ''
}: ButtonProps) => {
  const baseClasses = 'flex items-center justify-center px-4 py-2 font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed rounded-md';
  
  const variantClasses = {
    primary: 'bg-primary text-white hover:opacity-90',
    secondary: 'bg-secondary text-white hover:opacity-90'
  };

  const classes = `${baseClasses} ${variantClasses[variant]} ${className}`;

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={classes}
    >
      {loading ? (
        <AiOutlineLoading3Quarters className="animate-spin -ml-1 mr-2 h-4 w-4" />
      ): null}
      {Icon && <Icon className="mr-2 h-5 w-5" />}
      {children}
    </button>
  );
};
