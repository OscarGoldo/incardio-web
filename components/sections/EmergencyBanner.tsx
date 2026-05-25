import { Phone } from "lucide-react";

export default function EmergencyBanner() {
  return (
    <div className="bg-heart-600 text-white py-2 px-4 text-center text-sm font-medium">
      <div className="max-w-7xl mx-auto flex items-center justify-center gap-3 flex-wrap">
        <span className="flex items-center gap-1.5">
          <Phone size={13} className="flex-shrink-0" aria-hidden="true" />
          <span>Emergencia cardiológica:</span>
        </span>
        {/* TODO: Reemplazar con número real de emergencias de Incardio */}
        <a
          href="tel:+58291XXXXXXX"
          className="font-bold underline underline-offset-2 hover:text-red-100 transition-colors"
          aria-label="Llamar al número de emergencias cardiológicas"
        >
          +58 291 XXX XXXX
        </a>
        <span className="hidden sm:inline text-red-200">·</span>
        <span className="hidden sm:inline text-red-100">
          Atención de urgencias disponible
        </span>
      </div>
    </div>
  );
}
