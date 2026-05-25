"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Calendar } from "lucide-react";

export default function StickyBookingCTA() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show after scrolling past ~80vh (approximately past the hero)
      setShow(window.scrollY > window.innerHeight * 0.7);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleClick = () => {
    document.querySelector("#contacto")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="fixed bottom-20 left-1/2 -translate-x-1/2 z-40 lg:hidden"
        >
          <button
            onClick={handleClick}
            className="flex items-center gap-2 bg-medical-600 text-white px-6 py-3 rounded-full shadow-xl text-sm font-semibold hover:bg-medical-700 transition-colors"
            aria-label="Agendar cita en Incardio"
          >
            <Calendar size={16} aria-hidden="true" />
            Agendar mi cita
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
