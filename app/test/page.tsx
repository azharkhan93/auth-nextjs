'use client';

import React from 'react';
import { useAuth } from '@/hooks';
import { LogoutButton, ProtectedRoute } from '@/components';

export default function TestPage() {
  return (
    <ProtectedRoute>
      <TestPageContent />
    </ProtectedRoute>
  );
}

function TestPageContent() {
  const { currentUser, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-secondary">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto bg-white dark:bg-gray-800 rounded-lg shadow-md p-8">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-primary">🔒 Protected Route Test</h1>
          <LogoutButton variant="secondary" />
        </div>

        <div className="space-y-6">
          <div className="bg-green-100 dark:bg-green-900/20 border border-green-400 text-green-700 dark:text-green-300 px-4 py-3 rounded">
            <h2 className="font-semibold text-lg mb-2">✅ Success!</h2>
            <p>You can see this page because you are authenticated.</p>
          </div>

          <div className="bg-gray-100 dark:bg-gray-700 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-secondary mb-4">User Information:</h3>
            <div className="space-y-2">
              <p className="body-text">
                <strong>Email:</strong> {currentUser?.email || 'Not available'}
              </p>
              <p className="body-text">
                <strong>Name:</strong> {currentUser?.displayName || 'Not available'}
              </p>
              <p className="body-text">
                <strong>User ID:</strong> 
                <span className="text-xs font-mono bg-gray-200 dark:bg-gray-600 px-2 py-1 rounded ml-2">
                  {currentUser?.uid || 'Not available'}
                </span>
              </p>
              <p className="body-text">
                <strong>Provider:</strong> {currentUser?.providerData?.[0]?.providerId || 'Unknown'}
              </p>
            </div>
          </div>

          <div className="bg-blue-100 dark:bg-blue-900/20 border border-blue-400 text-blue-700 dark:text-blue-300 px-4 py-3 rounded">
            <h3 className="font-semibold mb-2">🧪 Test Instructions:</h3>
            <ol className="list-decimal list-inside space-y-1 text-sm">
              <li>Click the logout button to test protection</li>
              <li>You should be redirected to the login page</li>
              <li>Try accessing <code className="bg-gray-200 dark:bg-gray-600 px-1 rounded">/test</code> directly in the URL</li>
              <li>Without authentication, you should be redirected to login</li>
            </ol>
          </div>

          <div className="flex gap-4">
            <button
              onClick={() => window.location.href = '/'}
              className="flex-1 bg-primary text-white px-4 py-2 rounded-md hover:opacity-90 transition-opacity"
            >
              Go to Dashboard
            </button>
            <button
              onClick={() => window.location.href = '/login'}
              className="flex-1 bg-secondary text-white px-4 py-2 rounded-md hover:opacity-90 transition-opacity"
            >
              Go to Login
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
