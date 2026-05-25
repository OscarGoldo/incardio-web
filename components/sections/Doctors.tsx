"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Calendar, GraduationCap } from "lucide-react";
import SectionWrapper from "@/components/ui/SectionWrapper";
import SectionTitle from "@/components/ui/SectionTitle";

// TODO: Reemplazar nombres, fotos, especialidades y trayectorias por los datos reales de los médicos de Incardio
const doctors = [
  {
    id: "zerpa",
    name: "Dr. Carlos Zerpa",
    specialty: "Cardiología Clínica",
    subspecialties: "Cardiología general · Hipertensión arterial",
    experience: "Cardiólogo especialista · Universidad de Oriente",
    // Foto real del Dr. Carlos Zerpa
    photo: "/doctors/dr-carlos-zerpa.png",
    photoAlt: "Dr. Carlos Zerpa, cardiólogo en Incardio Maturín",
    isReal: true,
  },
  {
    id: "martinez",
    name: "Dr. José Antonio Martínez García",
    specialty: "Cardiología Clínica",
    subspecialties: "Hipertensión arterial · Insuficiencia cardíaca",
    experience: "22 años de experiencia · Universidad Central de Venezuela",
    // TODO: Reemplazar por foto real del Dr. Martínez
    photo: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&q=85",
    photoAlt: "Dr. José Antonio Martínez García, cardiólogo en Incardio",
    isReal: false,
  },
  {
    id: "rodriguez",
    name: "Dra. María Elena Rodríguez",
    specialty: "Cardiología Intervencionista",
    subspecialties: "Cateterismo · Angioplastia coronaria",
    experience: "18 años de experiencia · Universidad Central de Venezuela",
    // TODO: Reemplazar por foto real de la Dra. Rodríguez
    photo: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&q=85",
    photoAlt: "Dra. María Elena Rodríguez, cardióloga en Incardio",
    isReal: false,
  },
  {
    id: "hernandez",
    name: "Dra. Andrea Sofía Hernández",
    specialty: "Cardiología Pediátrica",
    subspecialties: "Cardiopatías congénitas · Ecocardiografía pediátrica",
    experience: "12 años de experiencia · Universidad de los Andes",
    // TODO: Reemplazar por foto real de la Dra. Hernández
    photo: "https://images.unsplash.com/photo-1651008376811-b90baee60c1f?w=400&q=85",
    photoAlt: "Dra. Andrea Sofía Hernández, cardióloga pediátrica en Incardio",
    isReal: false,
  },
  {
    id: "vargas",
    name: "Dr. Luis Alejandro Vargas",
    specialty: "Ecocardiografía",
    subspecialties: "Imágenes cardíacas avanzadas · Doppler vascular",
    experience: "20 años de experiencia · Universidad de Carabobo",
    // TODO: Reemplazar por foto real del Dr. Vargas
    photo: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=400&q=85",
    photoAlt: "Dr. Luis Alejandro Vargas, especialista en ecocardiografía en Incardio",
    isReal: false,
  },
];

function DoctorCard({
  doctor,
  index,
}: {
  doctor: (typeof doctors)[0];
  index: number;
}) {
  const lastName = doctor.name.split(" ").slice(-1)[0];

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.45, ease: "easeOut", delay: index * 0.08 }}
      className="group bg-white rounded-2xl border border-neutral-200 overflow-hidden hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
    >
      {/* Photo */}
      <div className="relative h-64 bg-neutral-100 overflow-hidden">
        <Image
          src={doctor.photo}
          alt={doctor.photoAlt}
          fill
          className="object-cover object-top group-hover:scale-[1.02] transition-transform duration-500"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 320px"
        />
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-neutral-900/40 to-transparent" />
      </div>

      {/* Info */}
      <div className="p-5">
        <h3 className="text-base font-bold text-neutral-900 leading-snug mb-1">
          {doctor.name}
        </h3>
        <p className="text-medical-600 font-semibold text-sm mb-1">
          {doctor.specialty}
        </p>
        <p className="text-neutral-500 text-xs mb-4 leading-relaxed">
          {doctor.subspecialties}
        </p>

        <div className="border-t border-neutral-100 pt-4 mb-4">
          <div className="flex items-start gap-1.5 text-xs text-neutral-600">
            <GraduationCap
              size={13}
              className="text-medical-400 flex-shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <span>{doctor.experience}</span>
          </div>
        </div>

        <a
          href={`https://wa.me/58291XXXXXXX?text=Hola%2C%20me%20gustaría%20agendar%20una%20cita%20con%20el%20Dr.%20${encodeURIComponent(lastName)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 w-full border-2 border-medical-500 text-medical-600 hover:bg-medical-500 hover:text-white text-sm font-semibold py-2.5 rounded-lg transition-all duration-200"
          aria-label={`Agendar cita con ${doctor.name}`}
        >
          <Calendar size={14} aria-hidden="true" />
          Agendar con Dr. {lastName}
        </a>
      </div>
    </motion.article>
  );
}

export default function Doctors() {
  return (
    <SectionWrapper id="medicos" className="bg-neutral-50">
      <SectionTitle
        label="Equipo médico"
        title="Nuestros cardiólogos especialistas"
        subtitle="Profesionales comprometidos con su salud cardiovascular, con formación de excelencia y años de dedicación a los pacientes de Oriente."
        centered
      />

      {/* Grid: 3 columnas en desktop, 2 en tablet, 1 en mobile */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
        {doctors.slice(0, 3).map((doc, i) => (
          <DoctorCard key={doc.id} doctor={doc} index={i} />
        ))}
      </div>

      {/* Últimos 2 centrados */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-[672px] mx-auto mt-6">
        {doctors.slice(3).map((doc, i) => (
          <DoctorCard key={doc.id} doctor={doc} index={i + 3} />
        ))}
      </div>
    </SectionWrapper>
  );
}
