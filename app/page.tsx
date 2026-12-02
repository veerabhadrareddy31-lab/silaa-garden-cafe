import { ReservationProvider } from '@/components/ReservationContext';
import { ReservationModal } from '@/components/ReservationModal';
import { CinematicIntro } from '@/components/CinematicIntro';
import { CustomCursor } from '@/components/CustomCursor';
import { Navbar } from '@/components/Navbar';
import { HeroExperience } from '@/components/sections/HeroExperience';
import { ExperiencePanels } from '@/components/sections/ExperiencePanels';
import { FoodGallery } from '@/components/sections/FoodGallery';
import { SilaaSessions } from '@/components/sections/SilaaSessions';
import { DayNight } from '@/components/sections/DayNight';
import { Reviews } from '@/components/sections/Reviews';
import { GardenGallery } from '@/components/sections/GardenGallery';
import { VisitSection } from '@/components/sections/VisitSection';
import { Footer } from '@/components/sections/Footer';

export default function Home() {
  return (
    <ReservationProvider>
      <main className="min-h-screen bg-silaa-night">
        <CinematicIntro />
        <CustomCursor />
        <Navbar />
        <HeroExperience />
        <ExperiencePanels />
        <FoodGallery />
        <SilaaSessions />
        <DayNight />
        <Reviews />
        <GardenGallery />
        <VisitSection />
        <Footer />
        <ReservationModal />
        <div className="grain-overlay" aria-hidden="true" />
      </main>
    </ReservationProvider>
  );
}
