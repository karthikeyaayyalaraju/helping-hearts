import React from "react";
import { motion } from "framer-motion";
import { Heart, Home, Beef, Users, Utensils, ArrowRight } from "lucide-react";

export default function AboutPage({ setCurrentPage }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-pink-50 to-orange-50 py-12 px-4 overflow-x-hidden">
      {/* ---------- HEADER ---------- */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="max-w-6xl mx-auto text-center mb-12"
      >
        <h1 className="text-5xl font-bold text-gray-900 mb-2">About Us</h1>
        <p className="text-gray-600">Home / About Us</p>
      </motion.div>

      {/* ---------- ABOUT SECTION ---------- */}
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10 items-center mb-20">
        {/* LEFT: Text */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, staggerChildren: 0.3 }}
          viewport={{ once: true }}
          className="space-y-6"
        >
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-3xl font-bold text-gray-900"
          >
            Spreading Love, Kindness, and Compassion
          </motion.h2>

          {[
            "The Helping Hearts Foundation was established with one vision — to serve humanity with empathy and dignity. We believe that every act of kindness, no matter how small, can spark a wave of change and bring hope to those who need it most.",
            "What began as a small initiative to help the underprivileged has now grown into a community-driven trust that supports families, orphanages, elderly homes, and daily Gomatha Seva. Each donation we receive directly reaches those who are struggling, ensuring transparency and heartfelt impact.",
            "Through the combined compassion of our volunteers and donors, we continue to make a difference — feeding the hungry, caring for our elders, protecting sacred cows, and bringing smiles to the faces of children who deserve a brighter tomorrow."
          ].map((text, index) => (
            <motion.p
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 * index }}
              viewport={{ once: true }}
              className="text-lg text-gray-700 leading-relaxed"
            >
              {text}
            </motion.p>
          ))}
        </motion.div>

        {/* RIGHT: Logo Animation */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          viewport={{ once: true }}
          className="flex justify-center"
        >
          <div className="relative">
            <Heart className="w-56 h-56 text-rose-500 fill-rose-500 animate-pulse" />
            <div className="absolute inset-0">
              <Heart className="w-56 h-56 text-rose-400 opacity-50" />
            </div>
          </div>
        </motion.div>
      </div>

      {/* ---------- DONATION IMPACT SECTION ---------- */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="max-w-6xl mx-auto text-center mb-12"
      >
        <h2 className="text-4xl font-bold text-gray-900 mb-4">
          How Your Donations Create Change
        </h2>
        <p className="text-lg text-gray-700 max-w-3xl mx-auto">
          Every rupee you donate becomes a moment of hope — helping someone eat,
          sleep, and live with dignity.
        </p>
      </motion.div>

      {/* ---------- ICON CARDS ---------- */}
      <div className="max-w-7xl mx-auto grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
        {[
          {
            icon: <Home className="w-16 h-16 mx-auto text-rose-600 mb-4" />,
            title: "Old Age Homes",
            desc: "Caring for elders with love, warmth, and dignity."
          },
          {
            icon: <Beef className="w-16 h-16 mx-auto text-green-600 mb-4" />,
            title: "Gomatha Seva",
            desc: "Daily feeding and protection of sacred cows."
          },
          {
            icon: <Users className="w-16 h-16 mx-auto text-purple-600 mb-4" />,
            title: "Orphanages",
            desc: "Bringing joy and education to children in need."
          },
          {
            icon: <Utensils className="w-16 h-16 mx-auto text-orange-600 mb-4" />,
            title: "Food Donations",
            desc: "Serving meals to the hungry and homeless every day."
          }
        ].map((card, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.6,
              delay: index * 0.2,
              type: "spring",
              stiffness: 100
            }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.05, y: -5 }}
            className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-2xl text-center"
          >
            {card.icon}
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              {card.title}
            </h3>
            <p className="text-gray-600">{card.desc}</p>
          </motion.div>
        ))}
      </div>

      {/* ---------- DONATE BUTTON ---------- */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="text-center mt-12"
      >
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => setCurrentPage("donate")}
          className="bg-gradient-to-r from-rose-500 to-pink-600 text-white px-10 py-4 rounded-full text-lg font-semibold shadow-lg hover:shadow-2xl transition-all flex items-center justify-center gap-2 mx-auto"
        >
          Donate Now
          <ArrowRight className="w-5 h-5" />
        </motion.button>
      </motion.div>
    </div>
  );
}
