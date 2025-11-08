import React from "react";
import { motion } from "framer-motion";
import { Heart, Mail, Phone, MapPin, Instagram, Facebook, Linkedin, Youtube } from "lucide-react";

export default function Footer({ setCurrentPage }) {
  return (
    <motion.footer
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      className="bg-gradient-to-br from-rose-50 via-pink-50 to-orange-50 py-12 border-t border-rose-200 mt-12"
    >
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        
        {/* ---------- Column 1: Logo ---------- */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <Heart className="w-8 h-8 text-rose-500 fill-rose-500" />
            <div>
              <div className="text-xl font-bold text-gray-800">Helping Hearts</div>
              <div className="text-xs text-gray-600 -mt-1">Foundation</div>
            </div>
          </div>
          <p className="text-gray-700 text-sm">
            Serving with Heart, Sharing with Humanity.  
            Together, we bring love, care, and hope to those in need.
          </p>
        </div>

        {/* ---------- Column 2: Quick Links ---------- */}
        <div>
          <h3 className="text-lg font-semibold text-gray-800 mb-3">Quick Links</h3>
          <ul className="space-y-2 text-gray-700">
            {["home", "about", "gallery", "donate", "contact"].map((page) => (
              <li key={page}>
                <button
                  onClick={() => setCurrentPage(page)}
                  className="hover:text-rose-600 transition-colors"
                >
                  {page.charAt(0).toUpperCase() + page.slice(1)}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* ---------- Column 3: Contact Info ---------- */}
        <div>
          <h3 className="text-lg font-semibold text-gray-800 mb-3">Contact Us</h3>
          <ul className="space-y-3 text-gray-700">
            <li className="flex items-center gap-2">
              <Mail className="w-5 h-5 text-rose-500" />
              <span>helpingheartsfoundation@gmail.com</span>
            </li>
            <li className="flex items-center gap-2">
              <Phone className="w-5 h-5 text-rose-500" />
              <span>+91 98765 43210</span>
            </li>
            <li className="flex items-center gap-2">
              <MapPin className="w-5 h-5 text-rose-500" />
              <span>Hyderabad, India</span>
            </li>
          </ul>
        </div>

        {/* ---------- Column 4: Social Links ---------- */}
        <div>
          <h3 className="text-lg font-semibold text-gray-800 mb-3">Follow Us</h3>
          <div className="flex gap-4 text-rose-500">
            <a href="#" className="hover:scale-110 transition-transform"><Instagram /></a>
            <a href="#" className="hover:scale-110 transition-transform"><Facebook /></a>
            <a href="#" className="hover:scale-110 transition-transform"><Linkedin /></a>
            <a href="#" className="hover:scale-110 transition-transform"><Youtube /></a>
          </div>
        </div>
      </div>

      {/* ---------- Copyright ---------- */}
      <div className="mt-10 border-t border-rose-200 pt-6 text-center text-gray-600 text-sm">
        © 2025 Helping Hearts Foundation. All rights reserved.
      </div>
    </motion.footer>
  );
}
