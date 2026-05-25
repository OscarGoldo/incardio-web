"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

export default function PageLoader() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(false), 1400);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[200] bg-white flex flex-col items-center justify-center gap-4"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          >
            <Image
              src="/logo.png"
              alt="Incardio"
              width={80}
              height={80}
              className="object-contain"
              priority
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.4 }}
            className="flex flex-col items-center gap-1"
          >
            <span className="text-medical-600 font-bold text-xl tracking-tight">
              INCARDIO
            </span>
            <span className="text-neutral-400 text-xs font-medium tracking-wider uppercase">
              Instituto Cardiológico Integral
            </span>
          </motion.div>
          {/* Loading bar */}
          <motion.div className="w-32 h-0.5 bg-neutral-100 rounded-full overflow-hidden mt-2">
            <motion.div
              className="h-full bg-medical-400 rounded-full"
              initial={{ width: "0%" }}
              animate={{ width: "100%" }}
              transition={{ duration: 1.1, ease: "easeInOut" }}
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
