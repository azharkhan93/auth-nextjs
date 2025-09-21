"use client";

import React from "react";

interface FormInputProps {
  id: string;
  name: string;
  type: "text" | "email" | "password";
  label: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  autoComplete?: string;
  required?: boolean;
  error?: string;
  placeholder?: string;
}

export const FormInput = ({
  id,
  name,
  type,
  label,
  value,
  onChange,
  autoComplete,
  required = false,
  error,
  placeholder,
}: FormInputProps) => {
  return (
    <div>
      <label
        htmlFor={id}
        className="block text-sm font-medium text-secondary mb-2"
      >
        {label}
      </label>
      <input
        id={id}
        name={name}
        type={type}
        autoComplete={autoComplete}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent text-black placeholder-gray-500 ${
          error ? "border-red-500 focus:ring-red-500" : "border-gray-300"
        }`}
        required={required}
      />
      {error && (
        <p className="mt-1 text-sm text-red-600 dark:text-red-400">{error}</p>
      )}
    </div>
  );
};
