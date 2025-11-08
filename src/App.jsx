import React, { useState } from "react";
import Navbar from "./components/Navbar";
import HomePage from "./components/HomePage";
import DonatePage from "./components/DonatePage";
import Footer from "./components/Footer";
import ContactPage from "./components/ContactPage";
import AboutPage from "./components/AboutPage";
import GalleryPage from "./components/GalleryPage";
import ScrollToTop from "./components/ScrollToTop";
import WhatsAppButton from "./components/WhatsAppButton";




export default function App() {
  const [currentPage, setCurrentPage] = useState("home");

  return (
    <div>
      <Navbar currentPage={currentPage} setCurrentPage={setCurrentPage} />
      {currentPage === "home" && <HomePage setCurrentPage={setCurrentPage} />}
      {currentPage === "donate" && <DonatePage />}
      {currentPage === "contact" && <ContactPage />}
      {currentPage === "gallery" && <GalleryPage />}
{currentPage === "about" && <AboutPage setCurrentPage={setCurrentPage} />}
<ScrollToTop />
<WhatsAppButton />
<Footer setCurrentPage={setCurrentPage} />



      
    </div>
  );
}
