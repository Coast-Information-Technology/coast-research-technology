import HeroSection from "./sections/HeroSection";
import ValueSection from "./sections/ValueSection";
import PhilosophySection from "./sections/PhilosophySection";
import CapabilityAreasSection from "./sections/CapabilityAreasSection";
import EngineeringSection from "./sections/EngineeringSection";
import EvidenceSection from "./sections/EvidenceSection";
import TalentSection from "./sections/TalentSection";
import VerificationSection from "./sections/VerificationSection";
import ClosingSection from "./sections/ClosingSection";

export default function Homepage() {
  return (
    <main id="main-content" className="bg-white text-slate-900">
      <HeroSection />
      <ValueSection />
      <PhilosophySection />
      <CapabilityAreasSection />
      <EngineeringSection />
      <EvidenceSection />
      <TalentSection />
      <VerificationSection />
      <ClosingSection />
    </main>
  );
}
