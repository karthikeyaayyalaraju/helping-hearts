"use client";
import React from "react";


export default function Dashboard() {
  return (
    <div className="relative min-h-screen bg-gradient-to-br from-rose-50 via-pink-50 to-orange-50">

      {/* ✅ Centered Content */}
      <div className="flex flex-col justify-center items-center text-center absolute inset-0 mt-32 sm:mt-40 md:mt-52">
        <h1 className="text-4xl sm:text-5xl font-bold text-gray-800 mb-6">
          Admin Dashboard
        </h1>
        <p className="text-gray-600 text-lg sm:text-xl">
          Welcome! You are successfully logged into the Admin Panel.
        </p>
      </div>
    </div>
  );
}
