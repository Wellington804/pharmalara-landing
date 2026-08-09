import { useState } from "react";
import { Navbar } from "./components/Navbar";
import { HeroSection } from "./components/HeroSection";
import { FeatureGrid } from "./components/FeatureGrid";
import { RoiCalculator } from "./components/RoiCalculator";
import { PricingSection } from "./components/PricingSection";
import { FaqSection } from "./components/FaqSection";
import { LeadModal } from "./components/LeadModal";
import { Footer } from "./components/Footer";

export function App() {
  const [leadModalOpen, setLeadModalOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<string | undefined>();

  const handleOpenLead = (planName?: string) => {
    setSelectedPlan(planName);
    setLeadModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#111411] text-[#f6fbf1]">
      <Navbar onOpenLead={handleOpenLead} />
      <main>
        <HeroSection onOpenLead={handleOpenLead} />
        <FeatureGrid />
        <RoiCalculator onOpenLead={handleOpenLead} />
        <PricingSection onOpenLead={handleOpenLead} />
        <FaqSection />
      </main>
      <Footer />

      <LeadModal
        open={leadModalOpen}
        onClose={() => setLeadModalOpen(false)}
        planName={selectedPlan}
      />
    </div>
  );
}

export default App;
