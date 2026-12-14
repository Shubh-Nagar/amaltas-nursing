import AcademicsSection from '../components/home/AcademicsSection';
import AdmissionPopup from '../components/home/AdmissionPopup';
import AdmissionCta from '../components/home/AdmissionCta';
import EventsPreview from '../components/home/EventsPreview';
import FacilitiesBento from '../components/home/FacilitiesBento';
import GalleryMasonry from '../components/home/GalleryMasonry';
import HeroSection from '../components/home/HeroSection';
import LeadershipMessages from '../components/home/LeadershipMessages';
import ProgrammesStrip from '../components/home/ProgrammesStrip';
import StatsAndPillars from '../components/home/StatsAndPillars';
import { usePageTitle } from '../hooks/usePageTitle';

export default function HomePage() {
  usePageTitle(null);
  return (
    <>
      <HeroSection />
      <StatsAndPillars />
      <FacilitiesBento />
      <AcademicsSection />
      <ProgrammesStrip />
      <LeadershipMessages />
      <GalleryMasonry />
      <EventsPreview />
      <AdmissionCta />
      <AdmissionPopup />
    </>
  );
}
