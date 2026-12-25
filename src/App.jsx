import { ActivitiesSection } from "./components/ActivitiesSection";
import { FinalArgumentSection } from "./components/FinalArgumentSection";
import { FinalCtaSection } from "./components/FinalCtaSection";
import { Header } from "./components/Header";
import { HeroSection } from "./components/HeroSection";
import { HowItWorksSection } from "./components/HowItWorksSection";
import { MobileStickyCta } from "./components/MobileStickyCta";
import { OpportunitySection } from "./components/OpportunitySection";
import { SecurityAlertSection } from "./components/SecurityAlertSection";

export default function App() {
  return (
    <div className="min-h-screen bg-white text-[#111827]">
      <Header />
      <main>
        <HeroSection />
        <OpportunitySection />
        <ActivitiesSection />
        <HowItWorksSection />
        <SecurityAlertSection />
        <FinalArgumentSection />
        <FinalCtaSection />
      </main>
      <MobileStickyCta />
    </div>
  );
}
