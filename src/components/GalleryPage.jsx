import React, { useState } from "react";
import { motion } from "framer-motion";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";
import { Home, Users, Beef, Utensils, Heart } from "lucide-react";

export default function GalleryPage() {
  const [lightboxIndex, setLightboxIndex] = useState(-1);

  // 👇 Update these image paths later with your real photos
  const galleryItems = [
    {
      image: "/images/gallery/oldagehome1.jpg",
      title: "Old Age Home Visit",
      caption: "Spending time with our beloved elders.",
    },
    {
      image: "/images/gallery/gomatha1.jpg",
      title: "Gomatha Seva",
      caption: "Daily feeding and care of sacred cows.",
    },
    {
      image: "/images/gallery/education.jpg",
      title: "Orphanage Visit",
      caption: "Bringing joy and gifts to children in need.",
    },
    {
      image: "/images/gallery/fooddrive1.jpg",
      title: "Food Distribution",
      caption: "Serving meals to the hungry and homeless.",
    },
    {
      image: "/images/gallery/community1.jpg",
      title: "Community Service",
      caption: "Together, we create hope for everyone.",
    },
    {
      image: "/images/gallery/village1.jpg",
      title: "Village Outreach",
      caption: "Helping rural families with essential supplies.",
    },
    {
      image: "/images/gallery/school1.jpg",
      title: "School Aid",
      caption: "Providing books and education to children.",
    },
    {
      image: "/images/gallery/medical1.jpg",
      title: "Health Camp",
      caption: "Medical help for those who need it most.",
    },
    {
      image: "/images/gallery/donation1.jpg",
      title: "Donation Drive",
      caption: "Collecting essentials for needy families.",
    },
    {
      image: "/images/gallery/temple1.jpg",
      title: "Temple Seva",
      caption: "Contributing to spiritual and cultural service.",
    },
  ];

  // Fallback icons for now (if no images exist yet)
  const fallbackIcons = [Home, Beef, Users, Utensils, Heart, Users, Home, Beef, Users, Heart];

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-pink-50 to-orange-50 py-12 px-4">
      {/* ---------- HEADER ---------- */}
      <div className="max-w-6xl mx-auto text-center mb-12">
        <h1 className="text-5xl font-bold text-gray-900 mb-2">Gallery</h1>
        <p className="text-gray-600">Home / Gallery</p>
        <p className="text-lg text-gray-700 mt-6 max-w-3xl mx-auto">
          A glimpse into our journey of compassion and service.  
          Each photograph captures the moments where kindness meets purpose —  
          from feeding the hungry to caring for our elders and sacred cows.
        </p>
      </div>

      {/* ---------- GALLERY GRID (Masonry Style) ---------- */}
      <div className="max-w-7xl mx-auto columns-1 sm:columns-2 md:columns-3 gap-6 space-y-6">
        {galleryItems.map((item, index) => {
          const Icon = fallbackIcons[index % fallbackIcons.length];
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.05 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.02 }}
              className="relative overflow-hidden rounded-3xl shadow-lg hover:shadow-2xl break-inside-avoid"
              onClick={() => setLightboxIndex(index)}
            >
              {/* IMAGE or FALLBACK ICON */}
              {item.image ? (
                <img
                  src={item.image}
                  alt={item.title}
                  onError={(e) => (e.target.style.display = "none")}
                  className="w-full h-auto transition-transform duration-500 hover:scale-105"
                />
              ) : (
                <div className="bg-gradient-to-br from-rose-100 to-pink-100 flex items-center justify-center h-64">
                  <Icon className="w-24 h-24 text-rose-600" />
                </div>
              )}

              {/* OVERLAY ON HOVER */}
              <div className="absolute inset-0 bg-black bg-opacity-0 hover:bg-opacity-50 transition-all duration-500 flex flex-col justify-center items-center text-center text-white opacity-0 hover:opacity-100 px-4">
                <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                <p className="text-sm">{item.caption}</p>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* ---------- LIGHTBOX VIEWER ---------- */}
      <Lightbox
        open={lightboxIndex >= 0}
        index={lightboxIndex}
        close={() => setLightboxIndex(-1)}
        slides={galleryItems.map((item) => ({
          src: item.image,
          title: item.title,
          description: item.caption,
        }))}
      />
    </div>
  );
}
