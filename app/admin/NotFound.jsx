"use client";
import React from "react";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-rose-50 via-pink-50 to-orange-50 text-center px-6">
      <h1 className="text-4xl font-bold text-gray-800 mb-4">404 - Page Not Found</h1>
      <p className="text-gray-600 text-lg">
        The page you’re trying to reach doesn’t exist in the admin panel.
      </p>
    </div>
  );
}
