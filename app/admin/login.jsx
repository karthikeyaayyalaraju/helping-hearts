"use client";
import React, { useState } from "react";
import { supabase } from "../../src/lib/supabaseClient";
import { useNavigate } from "react-router-dom";
import { Heart } from "lucide-react";

export default function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) setError(error.message);
    else navigate("/admin/dashboard");
  };

  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-gradient-to-br from-rose-50 via-pink-50 to-orange-50 px-4">
      {/* Header */}
      <div className="flex flex-col items-center mb-10">
        <div className="p-3 bg-rose-100 rounded-full mb-3 shadow-sm">
          <Heart className="w-8 h-8 text-rose-600" />
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-center text-gray-800">
          Welcome to Helping Hearts Admin Portal
        </h1>
      </div>

      {/* Login Form */}
      <form
        onSubmit={handleLogin}
  className="bg-gradient-to-br from-rose-50 to-orange-50 shadow-xl rounded-2xl p-8 sm:p-10 w-full max-w-md border-t-4 border-green-500"
      >
        <h2 className="text-2xl font-bold text-center text-gray-700 mb-6">
          Admin Login
        </h2>

        {error && (
          <p className="text-red-600 text-center font-medium mb-4">{error}</p>
        )}

        <div className="space-y-5">
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full border border-gray-300 rounded-lg px-4 py-3 text-gray-800 focus:outline-none focus:ring-2 focus:ring-rose-400"
          />

          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="w-full border border-gray-300 rounded-lg px-4 py-3 text-gray-800 focus:outline-none focus:ring-2 focus:ring-rose-400"
          />
<div className="flex justify-center mt-8">
  <button
    type="submit"
    className="bg-pink-300 text-black px-14 py-4 text-lg rounded-xl font-semibold shadow-md hover:bg-pink-500 hover:shadow-lg transition-all duration-300"
  >
    Login
  </button>
</div>
        </div>
      </form>
    </div>
  );
}
