import React from "react";
import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";

export default function WhatsAppButton() {
  // Replace YOUR_NUMBER with your WhatsApp number (no + or spaces)
  const whatsappNumber = "919876543210"; // Example: 91XXXXXXXXXX
  const message = "Hi, I’d like to know more about Helping Hearts Foundation.";

  const whatsappUrl = `https://wa.me/${9032956238}?text=${encodeURIComponent(
    message
  )}`;

  return (
    <motion.a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      whileHover={{ scale: 1.15 }}
      whileTap={{ scale: 0.95 }}
      className="fixed bottom-6 left-6 z-50 bg-green-500 text-white p-4 rounded-full shadow-lg hover:shadow-2xl transition-all"
      title="Chat with us on WhatsApp"
    >
      <MessageCircle className="w-6 h-6" />
    </motion.a>
  );
}
