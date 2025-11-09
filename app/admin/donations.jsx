"use client";
import React, { useEffect, useState } from "react";
import { supabase } from "../../src/lib/supabaseClient";
import { Loader2, Eye } from "lucide-react";
/*import AdminNavbar from "./AdminNavbar";*/

export default function Donations() {
  const [donations, setDonations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDonations = async () => {
      const { data, error } = await supabase
        .from("Donation_data")
        .select("*")
        .order("id", { ascending: false });

      if (error) console.error("Error fetching donations:", error);
      else setDonations(data);
      setLoading(false);
    };
    fetchDonations();
  }, []);

  const formatDateTime = (timestamp) => {
    if (!timestamp) return "—";
    const date = new Date(timestamp);
    return date.toLocaleString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });
  };

  // 🔥 Main render
  return (
<div
  className="min-h-screen bg-gradient-to-br from-rose-50 via-pink-50 to-orange-50 flex flex-col"
  style={{ paddingTop: "10rem" }}   //  change 10rem → whatever height you found
>
      {/* Fixed Navbar */}
      

      {/* Content */}
      <main className="flex-1 px-4 sm:px-6 md:px-10 pb-10">
        <div className="bg-white shadow-lg rounded-2xl p-4 sm:p-6 md:p-8 max-w-6xl mx-auto w-full">
          <h1 className="text-3xl font-bold text-gray-800 mb-6 text-center">
            Donations Received
          </h1>

          {loading ? (
            <div className="flex justify-center items-center h-64">
              <Loader2 className="w-8 h-8 animate-spin text-rose-500" />
            </div>
          ) : donations.length === 0 ? (
            <p className="text-center text-gray-500">No donations found yet.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full border-collapse text-sm sm:text-base">
                <thead>
                  <tr className="bg-rose-100 text-rose-700 text-left">
                    <th className="px-4 py-3">Name</th>
                    <th className="px-4 py-3">Email</th>
                    <th className="px-4 py-3">Phone</th>
                    <th className="px-4 py-3">Amount</th>
                    <th className="px-4 py-3">Message</th>
                    <th className="px-4 py-3">Date &amp; Time</th>
                    <th className="px-4 py-3">Proof</th>
                  </tr>
                </thead>
                <tbody>
                  {donations.map((donation) => (
                    <tr
                      key={donation.id}
                      className="border-b hover:bg-rose-50 transition-all"
                    >
                      <td className="px-4 py-3">{donation.name}</td>
                      <td className="px-4 py-3">{donation.email}</td>
                      <td className="px-4 py-3">{donation.phone}</td>
                      <td className="px-4 py-3 font-semibold text-rose-600">
                        ₹{donation.amount}
                      </td>
                      <td className="px-4 py-3">{donation.message || "—"}</td>
                      <td className="px-4 py-3 text-sm text-gray-600">
                        {formatDateTime(donation.created_at)}
                      </td>
                      <td className="px-4 py-3">
                        {donation.proof_url ? (
                          <a
                            href={donation.proof_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-rose-600 hover:underline flex items-center gap-1"
                          >
                            <Eye className="w-4 h-4" /> View
                          </a>
                        ) : (
                          "—"
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
