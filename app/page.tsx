import PageLoader from "@/components/ui/PageLoader";
import WhatsAppButton from "@/components/ui/WhatsAppButton";
import StickyBookingCTA from "@/components/ui/StickyBookingCTA";
import EmergencyBanner from "@/components/sections/EmergencyBanner";
import Navbar from "@/components/sections/Navbar";
import Hero from "@/components/sections/Hero";
import TrustStats from "@/components/sections/TrustStats";
import About from "@/components/sections/About";
import Doctors from "@/components/sections/Doctors";
import Location from "@/components/sections/Location";

export default function Home() {
  return (
    <>
      <PageLoader />
      <header className="sticky top-0 z-50">
        <EmergencyBanner />
        <Navbar />
      </header>
      <main>
        <Hero />
        <TrustStats />
        <About />
        <Doctors />
        <Location />
        {/* ──────────────────────────────────────────────────── */}
        {/* Servicios, HowToBook, Testimonials, Info, Emergencias, Footer — próxima fase */}
        {/* ──────────────────────────────────────────────────── */}
      </main>
      <WhatsAppButton />
      <StickyBookingCTA />
    </>
  );
}
