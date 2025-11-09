"use client";
import React from "react";

export default function Certificates() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-rose-50 via-pink-50 to-orange-50">
      {/* ✅ Page content centered */}
      <div className="text-center px-6 sm:px-8 md:px-12 mt-16">
        <h1 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-4">
          Certificates
        </h1>
        <p className="text-gray-600 text-lg sm:text-xl">
          You can verify and generate donor certificates here.
        </p>
      </div>
    </div>
  );
}
