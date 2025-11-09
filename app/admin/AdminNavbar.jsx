"use client";
import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Menu, X, Heart } from "lucide-react";
import { supabase } from "../../src/lib/supabaseClient";

export default function AdminNavbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  // ✅ Fetch current user
  useEffect(() => {
    const getUser = async () => {
      const { data } = await supabase.auth.getUser();
      setUser(data?.user || null);
    };
    getUser();

    const { data: listener } = supabase.auth.onAuthStateChange(() => {
      getUser();
    });
    return () => listener.subscription.unsubscribe();
  }, []);

  // ✅ Logout
  const handleLogout = async () => {
    await supabase.auth.signOut();
    localStorage.removeItem("supabase.auth.token");
    setUser(null);
    navigate("/admin/login");
  };

  return (
    <nav className="fixed top-0 left-0 w-full h-[8rem] bg-blue-300 z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-3">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="p-2 bg-rose-100 rounded-full">
            <Heart className="w-5 h-5 text-rose-600" />
          </div>
          <h1 className="text-xl font-semibold text-rose-600">
            Helping Hearts Admin
          </h1>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8 text-gray-700 font-medium">
          <Link to="/admin/dashboard" className="hover:text-rose-600">
            Dashboard
          </Link>
          <Link to="/admin/donations" className="hover:text-rose-600">
            Donations
          </Link>
          <Link to="/admin/queries" className="hover:text-rose-600">
            Queries
          </Link>
          <Link to="/admin/certificates" className="hover:text-rose-600">
            Certificates
          </Link>
          <button
  onClick={handleLogout}
  className="bg-pink-400 text-black px-5 py-2 rounded-lg font-semibold shadow-md hover:bg-pink-500 hover:text-gray-900 transition-all duration-200"
>
  Logout
</button>

        </div>

        {/* Burger Icon */}
        <button
          className="md:hidden text-gray-700"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden flex flex-col bg-white border-t border-rose-100 shadow-md text-gray-700 font-medium">
          <Link
            to="/admin/dashboard"
            onClick={() => setMenuOpen(false)}
            className="px-6 py-3 hover:bg-rose-50"
          >
            Dashboard
          </Link>
          <Link
            to="/admin/donations"
            onClick={() => setMenuOpen(false)}
            className="px-6 py-3 hover:bg-rose-50"
          >
            Donations
          </Link>
          <Link
            to="/admin/queries"
            onClick={() => setMenuOpen(false)}
            className="px-6 py-3 hover:bg-rose-50"
          >
            Queries
          </Link>
          <Link
            to="/admin/certificates"
            onClick={() => setMenuOpen(false)}
            className="px-6 py-3 hover:bg-rose-50"
          >
            Certificates
          </Link>
          <button
  onClick={() => {
    setMenuOpen(false);
    handleLogout();
  }}
  className="bg-pink-400 text-black mx-6 my-4 py-2 rounded-lg font-semibold shadow-md hover:bg-pink-500 hover:text-gray-900 transition-all duration-200"
>
  Logout
</button>

        </div>
      )}
    </nav>
  );
}
