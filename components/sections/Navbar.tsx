"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Calendar, Menu, X, Phone } from "lucide-react";
import Button from "@/components/ui/Button";

const navLinks = [
  { label: "Nosotros", href: "#nosotros" },
  { label: "Médicos", href: "#medicos" },
  { label: "Servicios", href: "#servicios" },
  { label: "Pacientes", href: "#pacientes" },
  { label: "Contacto", href: "#contacto" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav
      className={`bg-white transition-all duration-300 ${
        scrolled ? "border-b border-neutral-200 shadow-sm" : "border-b border-transparent"
      }`}
      role="navigation"
      aria-label="Navegación principal"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-18">

          {/* Logo */}
          <a
            href="#"
            className="flex items-center gap-3 flex-shrink-0"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label="Incardio — Inicio"
          >
            <motion.div
              animate={{ scale: [1, 1.08, 1] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="flex-shrink-0"
            >
              <Image
                src="/logo.png"
                alt="Logo Incardio"
                width={44}
                height={44}
                className="object-contain"
                priority
              />
            </motion.div>
            <div className="hidden sm:block">
              <div className="text-medical-600 font-bold text-lg leading-none tracking-tight">
                INCARDIO
              </div>
              <div className="text-neutral-500 text-[10px] font-medium tracking-wide uppercase leading-none mt-0.5">
                Instituto Cardiológico Integral
              </div>
            </div>
          </a>

          {/* Desktop nav links */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => handleNavClick(link.href)}
                className="px-4 py-2 text-sm font-medium text-neutral-700 hover:text-medical-600 hover:bg-medical-50 rounded-md transition-all duration-150"
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-3">
            {/* TODO: Reemplazar con número real */}
            <a
              href="tel:+58291XXXXXXX"
              className="flex items-center gap-1.5 text-sm text-neutral-600 hover:text-medical-600 transition-colors"
              aria-label="Llamar a Incardio"
            >
              <Phone size={15} />
              <span className="font-medium">+58 291 XXX XXXX</span>
            </a>
            <Button
              variant="primary"
              size="sm"
              href="#contacto"
              onClick={() => handleNavClick("#contacto")}
            >
              <Calendar size={15} aria-hidden="true" />
              Agendar cita
            </Button>
          </div>

          {/* Mobile hamburger */}
          <button
            className="lg:hidden p-2 rounded-md text-neutral-700 hover:text-medical-600 hover:bg-medical-50 transition-colors"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden fixed inset-0 top-[104px] bg-white z-40 overflow-y-auto"
          >
            <div className="px-6 py-8 flex flex-col gap-2">
              {navLinks.map((link) => (
                <button
                  key={link.href}
                  onClick={() => handleNavClick(link.href)}
                  className="text-left px-4 py-3 text-base font-medium text-neutral-800 hover:text-medical-600 hover:bg-medical-50 rounded-lg transition-colors"
                >
                  {link.label}
                </button>
              ))}

              <div className="mt-6 pt-6 border-t border-neutral-100 flex flex-col gap-3">
                {/* TODO: Reemplazar con número real */}
                <a
                  href="tel:+58291XXXXXXX"
                  className="flex items-center gap-2 px-4 py-3 text-neutral-700 hover:text-medical-600 transition-colors"
                  onClick={() => setMenuOpen(false)}
                >
                  <Phone size={18} />
                  <span className="font-medium">+58 291 XXX XXXX</span>
                </a>
                <Button
                  variant="primary"
                  size="md"
                  href="#contacto"
                  className="w-full justify-center"
                  onClick={() => handleNavClick("#contacto")}
                >
                  <Calendar size={18} aria-hidden="true" />
                  Agendar cita
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
