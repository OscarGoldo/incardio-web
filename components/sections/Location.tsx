import { MapPin, Clock, Phone, Mail, ExternalLink } from "lucide-react";
import SectionWrapper from "@/components/ui/SectionWrapper";
import SectionTitle from "@/components/ui/SectionTitle";

// TODO: Reemplazar teléfono, email y horario con datos reales de Incardio
const PHONE = "+58 291 XXX XXXX";
const WHATSAPP_NUMBER = "58291XXXXXXX";
const EMAIL = "contacto@incardio.com.ve";

const ADDRESS = "Av. Fuerzas Armadas, frente a Clínica Tierra Santa, Maturín, Estado Monagas";
const MAPS_QUERY = "Clínica+Tierra+Santa,+Av+Fuerzas+Armadas,+Maturín,+Venezuela";
const MAPS_LINK = `https://www.google.com/maps/search/?api=1&query=${MAPS_QUERY}`;

const schedule = [
  { days: "Lunes a viernes", hours: "8:00 am – 5:00 pm" },
  { days: "Sábados",          hours: "8:00 am – 1:00 pm" },
  { days: "Domingos",         hours: "Cerrado (urgencias por teléfono)" },
];

export default function Location() {
  return (
    <SectionWrapper id="contacto" className="bg-white">
      <SectionTitle
        label="Visítanos"
        title="Cómo llegar a Incardio"
        subtitle="Estamos ubicados en una zona de fácil acceso en Maturín, frente a Clínica Tierra Santa."
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">

        {/* ─── Mapa ──────────────────────────────────────────── */}
        <div className="rounded-2xl overflow-hidden shadow-md border border-neutral-200 aspect-[4/3] w-full">
          <iframe
            title="Ubicación de Incardio en Google Maps"
            src={`https://maps.google.com/maps?q=${MAPS_QUERY}&t=&z=16&ie=UTF8&iwloc=&output=embed`}
            width="100%"
            height="100%"
            style={{ border: 0, display: "block" }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>

        {/* ─── Info ──────────────────────────────────────────── */}
        <div className="flex flex-col gap-7">

          {/* Dirección */}
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-xl bg-medical-50 flex items-center justify-center flex-shrink-0 mt-0.5">
              <MapPin size={18} className="text-medical-600" aria-hidden="true" />
            </div>
            <div>
              <p className="text-xs font-bold tracking-widest uppercase text-medical-500 mb-1">
                Dirección
              </p>
              <p className="text-neutral-800 font-medium leading-snug">
                Clínica Incardio
              </p>
              <p className="text-neutral-600 text-sm leading-relaxed">
                Av. Fuerzas Armadas, frente a Clínica Tierra Santa<br />
                Maturín, Estado Monagas, Venezuela
              </p>
              <a
                href={MAPS_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 mt-2 text-sm text-medical-600 font-semibold hover:text-medical-700 transition-colors"
                aria-label="Ver ruta en Google Maps"
              >
                <ExternalLink size={13} aria-hidden="true" />
                Ver ruta en Google Maps
              </a>
            </div>
          </div>

          <div className="border-t border-neutral-100" />

          {/* Horarios */}
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-xl bg-medical-50 flex items-center justify-center flex-shrink-0 mt-0.5">
              <Clock size={18} className="text-medical-600" aria-hidden="true" />
            </div>
            <div className="w-full">
              <p className="text-xs font-bold tracking-widest uppercase text-medical-500 mb-3">
                Horario de atención
              </p>
              <ul className="space-y-2">
                {schedule.map(({ days, hours }) => (
                  <li key={days} className="flex justify-between items-center text-sm">
                    <span className="text-neutral-700 font-medium">{days}</span>
                    <span className="text-neutral-500">{hours}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="border-t border-neutral-100" />

          {/* Contacto */}
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-xl bg-medical-50 flex items-center justify-center flex-shrink-0 mt-0.5">
              <Phone size={18} className="text-medical-600" aria-hidden="true" />
            </div>
            <div className="space-y-2">
              <p className="text-xs font-bold tracking-widest uppercase text-medical-500 mb-1">
                Contacto
              </p>
              {/* TODO: Reemplazar con número real */}
              <a
                href={`tel:${PHONE.replace(/\s/g, "")}`}
                className="flex items-center gap-2 text-sm text-neutral-700 hover:text-medical-600 font-medium transition-colors"
              >
                <Phone size={14} className="text-medical-400" aria-hidden="true" />
                {PHONE}
              </a>
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-neutral-700 hover:text-medical-600 font-medium transition-colors"
              >
                {/* WhatsApp icon inline */}
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" className="text-[#25D366]" aria-hidden="true">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                WhatsApp
              </a>
              {/* TODO: Reemplazar con email real */}
              <a
                href={`mailto:${EMAIL}`}
                className="flex items-center gap-2 text-sm text-neutral-700 hover:text-medical-600 font-medium transition-colors"
              >
                <Mail size={14} className="text-medical-400" aria-hidden="true" />
                {EMAIL}
              </a>
            </div>
          </div>

        </div>
      </div>
    </SectionWrapper>
  );
}
