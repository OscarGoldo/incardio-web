import Image from "next/image";
import { CheckCircle } from "lucide-react";
import SectionWrapper from "@/components/ui/SectionWrapper";
import SectionTitle from "@/components/ui/SectionTitle";

const highlights = [
  "Certificados por la Sociedad Venezolana de Cardiología",
  "Equipamiento internacional de última generación",
  "Atención humanizada y personalizada",
  "Tarifas accesibles y planes de pago flexibles",
];

export default function About() {
  return (
    <SectionWrapper id="nosotros" className="bg-white">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

        {/* Imagen */}
        <div className="relative">
          {/* TODO: Reemplazar por foto real del edificio o sala de espera de Incardio */}
          <div className="relative rounded-2xl overflow-hidden shadow-xl aspect-[4/3]">
            <Image
              src="/local.webp"
              alt="Instalaciones de Incardio, Centro Cardiológico en Maturín"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
          {/* Accent card */}
          <div className="absolute -bottom-6 -right-4 md:-right-8 bg-medical-600 text-white rounded-xl p-4 shadow-xl max-w-[180px]">
            <div className="text-3xl font-bold leading-none">20+</div>
            <div className="text-sky-200 text-xs font-medium mt-1 leading-snug">
              años al servicio de la salud cardiovascular
            </div>
          </div>
        </div>

        {/* Texto */}
        <div>
          <SectionTitle
            label="Sobre nosotros"
            title="Más de dos décadas cuidando corazones en Oriente"
          />

          <div className="space-y-4 text-neutral-600 leading-relaxed mb-8">
            <p>
              Incardio nació con una misión clara: llevar la cardiología de
              excelencia al oriente venezolano. Desde nuestra fundación, hemos
              construido un equipo de especialistas comprometidos con el
              diagnóstico preciso y el tratamiento integral de las enfermedades
              cardiovasculares.
            </p>
            <p>
              A lo largo de los años hemos incorporado tecnología de diagnóstico
              internacional —ecocardiógrafos Doppler, holters digitales, sistemas
              MAPA y salas de ergometría— para ofrecer estudios de la más alta
              calidad sin que el paciente tenga que salir de Maturín.
            </p>
            <p>
              Nuestra misión es prevenir, diagnosticar y tratar enfermedades
              cardiovasculares con el mayor rigor científico y la atención
              humanizada que cada paciente y su familia merecen.
            </p>
          </div>

          <ul className="space-y-3" aria-label="Compromisos de Incardio">
            {highlights.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <CheckCircle
                  size={18}
                  className="text-medical-500 flex-shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span className="text-sm text-neutral-700 font-medium">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </SectionWrapper>
  );
}
