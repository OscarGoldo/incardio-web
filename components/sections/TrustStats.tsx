"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

const stats = [
  { value: 20, suffix: "+", label: "años de experiencia", description: "Cuidando el corazón de Maturín" },
  { value: 5,  suffix: "",  label: "cardiólogos especialistas", description: "Certificados y en ejercicio activo" },
  { value: 15, suffix: "+", label: "mil pacientes atendidos", description: "Diagnóstico y seguimiento integral" },
  { value: 50, suffix: "+", label: "tipos de estudios", description: "Diagnóstico cardiológico completo" },
];

function CountUp({ target, suffix, active }: { target: number; suffix: string; active: boolean }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!active) return;
    let start = 0;
    const duration = 1800;
    const step = 16;
    const increment = target / (duration / step);
    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, step);
    return () => clearInterval(timer);
  }, [active, target]);

  return (
    <span>
      {count}
      {suffix}
    </span>
  );
}

export default function TrustStats() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="bg-medical-50 py-14 md:py-16" aria-label="Indicadores de confianza">
      <div
        ref={ref}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-10">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="text-center"
            >
              <div className="text-4xl md:text-5xl font-bold text-medical-600 mb-1 tabular-nums">
                <CountUp target={stat.value} suffix={stat.suffix} active={isInView} />
              </div>
              <div className="text-sm md:text-base font-semibold text-neutral-800 mb-1 leading-snug">
                {stat.label}
              </div>
              <div className="text-xs text-neutral-500 leading-snug hidden md:block">
                {stat.description}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
