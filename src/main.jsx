import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route, Outlet } from "react-router-dom";
import App from "./App.jsx";
import "./index.css";

// Admin imports
import AdminLayout from "../app/admin/layout.jsx";
import Dashboard from "../app/admin/dashboard.jsx";
import Donations from "../app/admin/donations.jsx";
import Queries from "../app/admin/queries.jsx"; // 👈 renamed file
import Certificates from "../app/admin/certificates.jsx";
import AdminLogin from "../app/admin/login.jsx";
import NotFound from "../app/admin/NotFound.jsx"; // 👈 new import


function AdminWrapper() {
  return (
    <AdminLayout>
      <Outlet />
    </AdminLayout>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        {/* 🧑‍💼 Admin login page */}
        <Route path="/admin/login" element={<AdminLogin />} />

        {/* 🔐 Admin panel pages */}
        <Route path="/admin" element={<AdminWrapper />}>
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="donations" element={<Donations />} />
          <Route path="queries" element={<Queries />} />
          <Route path="certificates" element={<Certificates />} />
                    <Route path="*" element={<NotFound />} /> {/* 👈 catches invalid admin URLs */}

        </Route>

        {/* 🌍 Public site (placed LAST so it doesn’t override /admin routes) */}
        <Route path="/*" element={<App />} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);
