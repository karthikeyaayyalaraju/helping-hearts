"use client";
import { Outlet, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { supabase } from "../../src/lib/supabaseClient";
import AdminNavbar from "./AdminNavbar";

export default function AdminLayout() {
  const [user, setUser] = useState(undefined); // undefined = checking
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUser = async () => {
      const { data } = await supabase.auth.getUser();
      if (data?.user) setUser(data.user);
      else setUser(null);
    };
    fetchUser();

    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session?.user) setUser(session.user);
      else setUser(null);
    });
    return () => listener.subscription.unsubscribe();
  }, []);

  // 🕓 show loader while checking
  if (user === undefined) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-rose-50 via-pink-50 to-orange-50">
        <p className="text-rose-600 text-lg font-medium">Checking session...</p>
      </div>
    );
  }

  // 🚪 if not logged in → go to login
  if (user === null) {
    navigate("/admin/login");
    return null;
  }

  // ✅ logged in → render admin portal
  return (
    <div
      className="min-h-screen flex flex-col bg-gradient-to-br from-rose-50 via-pink-50 to-orange-50 pt-[10rem]"
    >
      <AdminNavbar />
      <main className="flex-1 px-4 sm:px-6 md:px-10 pb-10">
        <Outlet />
      </main>
    </div>
  );
}
