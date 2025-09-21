"use client";

import React from "react";
import Image from "next/image";
import { useAuth } from "@/hooks";
import { LogoutButton } from "../LogoutButton/LogoutButton";

export const Dashboard = () => {
  const { currentUser } = useAuth();

  return (
    <div className="w-full max-w-4xl mx-auto bg-white dark:bg-gray-800 rounded-lg shadow-md p-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-primary">Dashboard</h1>
        <LogoutButton variant="secondary" />
      </div>

      <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-6 mb-6">
        <div className="flex items-center gap-4 mb-4">
          {currentUser?.photoURL && (
            <Image
              src={currentUser.photoURL}
              alt="Profile"
              width={64}
              height={64}
              className="w-16 h-16 rounded-full border-2 border-primary"
            />
          )}
          <div>
            <h2 className="subheading text-secondary">
              Welcome back,{" "}
              {currentUser?.displayName || currentUser?.email?.split("@")[0]}!
            </h2>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Signed in via{" "}
              {currentUser?.providerData?.[0]?.providerId === "google.com"
                ? "Google"
                : currentUser?.providerData?.[0]?.providerId === "password"
                ? "Email/Password"
                : currentUser?.providerData?.[0]?.providerId || "Unknown"}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <p className="body-text">
              <strong>Email:</strong> {currentUser?.email}
            </p>
            {currentUser?.displayName && (
              <p className="body-text">
                <strong>Name:</strong> {currentUser.displayName}
              </p>
            )}
            <p className="body-text">
              <strong>Email Verified:</strong>
              <span
                className={`ml-2 px-2 py-1 rounded text-xs ${
                  currentUser?.emailVerified
                    ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
                    : "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200"
                }`}
              >
                {currentUser?.emailVerified ? "Verified" : "Not Verified"}
              </span>
            </p>
          </div>

          <div className="space-y-2">
            <p className="body-text">
              <strong>User ID:</strong>
              <span className="text-xs font-mono bg-gray-200 dark:bg-gray-600 px-2 py-1 rounded ml-2">
                {currentUser?.uid}
              </span>
            </p>
            <p className="body-text">
              <strong>Last Sign In:</strong>{" "}
              {currentUser?.metadata?.lastSignInTime
                ? new Date(currentUser.metadata.lastSignInTime).toLocaleString()
                : "Unknown"}
            </p>
            <p className="body-text">
              <strong>Account Created:</strong>{" "}
              {currentUser?.metadata?.creationTime
                ? new Date(
                    currentUser.metadata.creationTime
                  ).toLocaleDateString()
                : "Unknown"}
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="bg-primary text-white rounded-lg p-6">
          <h3 className="text-xl font-semibold mb-2">Authentication</h3>
          <p className="text-sm opacity-90">
            Your account is secure and authenticated with Firebase.
          </p>
        </div>

        <div className="bg-secondary text-white rounded-lg p-6">
          <h3 className="text-xl font-semibold mb-2">Custom Theme</h3>
          <p className="text-sm opacity-90">
            This app uses your custom Tailwind v4 theme with primary and
            secondary colors.
          </p>
        </div>

        <div className="bg-green-500 text-white rounded-lg p-6">
          <h3 className="text-xl font-semibold mb-2">Ready to Build</h3>
          <p className="text-sm opacity-90">
            Start building your application features on top of this
            authentication foundation.
          </p>
        </div>
      </div>
    </div>
  );
};
