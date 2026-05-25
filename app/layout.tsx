import type { Metadata } from "next";
import { Inter, Lora } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-inter",
  display: "swap",
});

const lora = Lora({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-lora",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Incardio - Centro Cardiológico en Maturín, Venezuela",
  description:
    "Centro cardiológico privado en Maturín, Estado Monagas. 5 cardiólogos especialistas, electrocardiogramas, ecocardiogramas, prueba de esfuerzo, Holter y más. Cuidamos el corazón de Oriente.",
  keywords:
    "cardiologo Maturin, clinica cardiologica Maturin, electrocardiograma Maturin, ecocardiograma Maturin, cardiologo Monagas, especialista corazon Venezuela, Incardio",
  authors: [{ name: "Incardio C.A." }],
  openGraph: {
    title: "Incardio - Centro Cardiológico en Maturín",
    description:
      "Cuidamos el corazón de Maturín y Monagas desde hace más de 20 años. 5 cardiólogos especialistas, estudios completos y atención humanizada.",
    locale: "es_VE",
    type: "website",
    siteName: "Incardio",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const schemaOrg = {
  "@context": "https://schema.org",
  "@type": "MedicalClinic",
  name: "Incardio",
  alternateName: "Instituto Cardiológico Integral",
  description:
    "Centro Cardiológico privado en Maturín, Venezuela. Diagnóstico y tratamiento de enfermedades cardiovasculares.",
  medicalSpecialty: "Cardiovascular",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Maturín",
    addressRegion: "Monagas",
    addressCountry: "VE",
  },
  telephone: "+58 291 XXX XXXX",
  priceRange: "$$",
  openingHours: ["Mo-Fr 08:00-17:00", "Sa 08:00-13:00"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${inter.variable} ${lora.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaOrg) }}
        />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
      </head>
      <body className="font-sans bg-white text-neutral-800 antialiased">
        {children}
      </body>
    </html>
  );
}
