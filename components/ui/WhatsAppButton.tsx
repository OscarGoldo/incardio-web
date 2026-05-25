"use client";

import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";

const WHATSAPP_NUMBER = "58291XXXXXXX"; // TODO: Reemplazar con número real de WhatsApp

export default function WhatsAppButton() {
  return (
    <motion.a
      href={`https://wa.me/${WHATSAPP_NUMBER}?text=Hola%2C%20me%20gustaría%20obtener%20información%20sobre%20los%20servicios%20de%20Incardio.`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contactar a Incardio por WhatsApp"
      className="fixed bottom-6 right-5 z-50 flex items-center gap-2 bg-[#25D366] text-white rounded-full shadow-lg hover:bg-[#20BA5A] transition-colors group"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1.5, duration: 0.4, type: "spring" }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.97 }}
    >
      <span className="pl-4 pr-1 py-3">
        <MessageCircle size={24} aria-hidden="true" />
      </span>
      <span className="overflow-hidden max-w-0 group-hover:max-w-[160px] transition-all duration-300 ease-in-out text-sm font-semibold whitespace-nowrap pr-4">
        Escribir por WhatsApp
      </span>
    </motion.a>
  );
}
