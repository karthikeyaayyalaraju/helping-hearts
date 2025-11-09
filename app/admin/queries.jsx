"use client";
import React, { useEffect, useState } from "react";
import { supabase } from "../../src/lib/supabaseClient";
import { Loader2 } from "lucide-react";
/*import AdminNavbar from "./AdminNavbar";*/

export default function Contacts() {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);

  // ✅ Fetch contacts from Supabase table
  useEffect(() => {
    const fetchContacts = async () => {
      const { data, error } = await supabase
        .from("contact_messages")
        .select("*")
        .order("id", { ascending: false });

      if (error) {
        console.error("Error fetching contacts:", error);
      } else {
        setContacts(data);
      }
      setLoading(false);
    };

    fetchContacts();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-rose-50 via-pink-50 to-orange-50 flex flex-col">
        <div className="flex-1 flex justify-center items-center">
          <Loader2 className="w-8 h-8 animate-spin text-rose-500" />
        </div>
      </div>
    );
  }

  // ✅ Helper to format date & time neatly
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

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-pink-50 to-orange-50 flex flex-col">
      
<main className="flex-1 px-6 pb-10" style={{ paddingTop: "12rem" }}>
        <div className="bg-white shadow-lg rounded-2xl p-6 md:p-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-6 text-center">
            USER Queries
          </h1>

          {contacts.length === 0 ? (
            <p className="text-center text-gray-500">
              No Quires found.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full border-collapse">
                <thead>
                  <tr className="bg-rose-100 text-rose-700 text-left">
                    <th className="px-4 py-3">Name</th>
                    <th className="px-4 py-3">Email</th>
                    <th className="px-4 py-3">Phone</th>
                    <th className="px-4 py-3">Message</th>
                    <th className="px-4 py-3">Date & Time</th>
                  </tr>
                </thead>
                <tbody>
                  {contacts.map((contact) => (
                    <tr
                      key={contact.id}
                      className="border-b hover:bg-rose-50 transition-all"
                    >
                      <td className="px-4 py-3">{contact.name}</td>
                      <td className="px-4 py-3">{contact.email}</td>
                      <td className="px-4 py-3">{contact.phone}</td>
                      <td className="px-4 py-3 text-gray-700">
                        {contact.message}
                      </td>
                      <td className="px-4 py-3 text-sm text-gray-600">
                        {formatDateTime(contact.created_at)}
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
