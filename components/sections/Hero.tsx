"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Calendar, Users, CheckCircle, Star, MessageCircle } from "lucide-react";
import Button from "@/components/ui/Button";

const WHATSAPP_NUMBER = "58291XXXXXXX"; // TODO: Reemplazar con número real de WhatsApp de Incardio

function isBusinessHours(): boolean {
  const now = new Date();
  const day = now.getDay();
  const hour = now.getHours();
  if (day >= 1 && day <= 5 && hour >= 8 && hour < 17) return true;
  if (day === 6 && hour >= 8 && hour < 13) return true;
  return false;
}

function FadeUp({
  delay = 0,
  children,
  className,
}: {
  delay?: number;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: "easeOut", delay }}
    >
      {children}
    </motion.div>
  );
}

export default function Hero() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    setIsOpen(isBusinessHours());
  }, []);

  return (
    <section
      className="relative bg-white pt-8 pb-0 min-h-[82vh] flex items-center overflow-hidden"
      aria-label="Presentación principal de Incardio"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute top-0 right-0 w-[55%] h-full bg-medical-50 rounded-bl-[80px]" />
        <div className="absolute top-20 right-[5%] w-72 h-72 rounded-full bg-sky-200/20 blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-12 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-16 items-center">

          {/* ─── Left column ───────────────────────────────────── */}
          <div className="lg:col-span-3 flex flex-col">

            {/* Label + open badge */}
            <FadeUp delay={0} className="flex items-center gap-3 mb-5 flex-wrap">
              <span className="text-xs font-bold tracking-widest uppercase text-medical-500">
                Centro Cardiológico · Maturín
              </span>
              {isOpen && (
                <span className="inline-flex items-center gap-1.5 bg-emerald-50 text-emerald-700 text-xs font-semibold px-2.5 py-1 rounded-full border border-emerald-200">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  Atendemos hoy
                </span>
              )}
            </FadeUp>

            {/* H1 */}
            <FadeUp delay={0.1}>
              <h1 className="text-4xl sm:text-5xl md:text-[3.25rem] font-bold text-neutral-900 leading-[1.15] mb-5">
                El corazón de su salud,{" "}
                <span className="text-medical-600">en manos expertas</span>
              </h1>
            </FadeUp>

            {/* Subtitle */}
            <FadeUp delay={0.2}>
              <p className="text-lg text-neutral-600 leading-relaxed mb-8 max-w-xl">
                5 cardiólogos especialistas, equipamiento de última generación y
                atención humanizada. Cuidamos del corazón de Maturín y Monagas
                con la dedicación que su familia merece.
              </p>
            </FadeUp>

            {/* CTA Buttons */}
            <FadeUp delay={0.3} className="flex flex-col sm:flex-row gap-3 mb-8">
              <Button
                variant="primary"
                size="lg"
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=Hola%2C%20me%20gustaría%20agendar%20una%20cita%20en%20Incardio.`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle size={18} aria-hidden="true" />
                Agendar cita por WhatsApp
              </Button>
              <Button
                variant="outline"
                size="lg"
                href="#medicos"
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector("#medicos")?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                <Users size={18} aria-hidden="true" />
                Conocer al equipo médico
              </Button>
            </FadeUp>

            {/* Trust signals */}
            <FadeUp delay={0.4} className="flex flex-wrap gap-x-5 gap-y-2">
              {[
                "Atención con todos los seguros principales",
                "Estudios cardiológicos completos",
                "Atención de urgencias",
              ].map((item) => (
                <div key={item} className="flex items-center gap-1.5 text-sm text-neutral-600">
                  <CheckCircle size={14} className="text-medical-500 flex-shrink-0" aria-hidden="true" />
                  {item}
                </div>
              ))}
            </FadeUp>
          </div>

          {/* ─── Right column: image ───────────────────────────── */}
          <motion.div
            className="lg:col-span-2 relative flex justify-center lg:justify-end"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.65, ease: "easeOut", delay: 0.15 }}
          >
            <div className="relative w-full max-w-sm lg:max-w-none">
              {/* TODO: Reemplazar por foto real de un médico de Incardio */}
              <div className="relative rounded-2xl overflow-hidden shadow-2xl aspect-[4/5] max-h-[520px]">
                <Image
                  src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=800&q=85"
                  alt="Cardiólogo especialista de Incardio"
                  fill
                  className="object-cover object-top"
                  sizes="(max-width: 1024px) 90vw, 380px"
                  priority
                />
                <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-neutral-900/30 to-transparent" />
              </div>

              {/* Floating rating card */}
              <motion.div
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ delay: 0.6, duration: 0.4 }}
                className="absolute -bottom-4 -left-4 md:-left-8 bg-white rounded-xl shadow-xl px-4 py-3 flex items-center gap-3 border border-neutral-100"
              >
                <div className="flex -space-x-2">
                  {["J", "M", "C"].map((letter) => (
                    <div
                      key={letter}
                      className="w-8 h-8 rounded-full bg-medical-100 border-2 border-white flex items-center justify-center text-medical-600 text-xs font-bold"
                    >
                      {letter}
                    </div>
                  ))}
                </div>
                <div>
                  <div className="flex items-center gap-0.5 mb-0.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} size={11} className="text-amber-400 fill-amber-400" aria-hidden="true" />
                    ))}
                  </div>
                  <p className="text-xs font-semibold text-neutral-900 leading-none">
                    4.9/5 · Calificación promedio
                  </p>
                  <p className="text-[10px] text-neutral-500 mt-0.5">
                    +15.000 pacientes atendidos
                  </p>
                </div>
              </motion.div>

              {/* Experience badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.75, duration: 0.35 }}
                className="absolute -top-3 -right-3 md:-right-5 bg-medical-600 text-white rounded-xl px-3 py-2 text-center shadow-lg"
              >
                <div className="text-2xl font-bold leading-none">+20</div>
                <div className="text-[10px] font-medium text-sky-200 leading-none mt-0.5">
                  años de<br />experiencia
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0" aria-hidden="true">
        <svg
          viewBox="0 0 1440 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full"
          preserveAspectRatio="none"
        >
          <path
            d="M0 32L60 26.7C120 21.3 240 10.7 360 10.7C480 10.7 600 21.3 720 24C840 26.7 960 21.3 1080 16C1200 10.7 1320 5.3 1380 2.7L1440 0V32H1380C1320 32 1200 32 1080 32C960 32 840 32 720 32C600 32 480 32 360 32C240 32 120 32 60 32H0Z"
            fill="#f0f9fb"
          />
        </svg>
      </div>
    </section>
  );
}
