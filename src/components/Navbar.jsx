import React, { useState } from "react";
import { Heart, Menu, XIcon } from "lucide-react";


const Logo = ({ setCurrentPage }) => (
  <div
    onClick={() => setCurrentPage("home")}
    className="flex items-center gap-2 cursor-pointer select-none"
  >
    <div className="relative">
      <Heart className="w-8 h-8 text-rose-500 fill-rose-500" />
      <div className="absolute inset-0 animate-pulse">
        <Heart className="w-8 h-8 text-rose-400" />
      </div>
    </div>
    <div>
      <div className="text-xl font-bold text-gray-800">Helping Hearts</div>
      <div className="text-xs text-gray-600 -mt-1">Foundation</div>
    </div>
  </div>
);

export default function Navbar({ currentPage, setCurrentPage }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Logo setCurrentPage={setCurrentPage} />

          {/* ---------- Desktop Menu ---------- */}
          <div className="hidden md:flex items-center gap-6">
            {["home", "about", "gallery", "donate", "contact"].map((page) => (
              <button
                key={page}
                onClick={() => setCurrentPage(page)}
                className={`text-base font-medium transition-colors ${
                  currentPage === page
                    ? "text-rose-600"
                    : "text-gray-700 hover:text-rose-600"
                }`}
              >
                {page === "home"
                  ? "Home"
                  : page === "about"
                  ? "About Us"
                  : page === "gallery"
                  ? "Gallery"
                  : page === "donate"
                  ? "Donate"
                  : "Contact Us"}
              </button>
            ))}

            {/* ---------- Donate Now CTA ---------- */}
            <button
              onClick={() => setCurrentPage("donate")}
              className="bg-gradient-to-r from-rose-500 to-pink-600 text-white px-5 py-2 rounded-full font-semibold hover:shadow-lg transition-transform hover:scale-105"
            >
              Donate Now
            </button>
          </div>

          {/* ---------- Mobile Menu Toggle ---------- */}
          <button onClick={() => setIsOpen(!isOpen)} className="md:hidden p-2">
            {isOpen ? <XIcon className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* ---------- Mobile Dropdown Menu ---------- */}
        {isOpen && (
          <div className="md:hidden pb-4 space-y-2">
            {["home", "about", "gallery", "donate", "contact"].map((page) => (
              <button
                key={page}
                onClick={() => {
                  setCurrentPage(page);
                  setIsOpen(false);
                }}
                className={`block w-full text-left px-4 py-2 rounded-lg ${
                  currentPage === page
                    ? "bg-rose-50 text-rose-600"
                    : "text-gray-700"
                }`}
              >
                {page === "home"
                  ? "Home"
                  : page === "about"
                  ? "About Us"
                  : page === "gallery"
                  ? "Gallery"
                  : page === "donate"
                  ? "Donate"
                  : "Contact Us"}
              </button>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
}
