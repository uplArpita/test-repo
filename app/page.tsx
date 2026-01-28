import BusinessSection from "@/src/components/landingPage/BusinessSection";
import ContactSection from "@/src/components/landingPage/ContactSection";
import CrewUses from "@/src/components/landingPage/CrewUses";
import CustomerPrice from "@/src/components/landingPage/CustomerPrice";
import DailyProblemsSection from "@/src/components/landingPage/DailyProblemSection";
import HeroSection from "@/src/components/landingPage/HeroSection";
import ROICalculator from "@/src/components/landingPage/ROICalculator";
import RunTrafficControle from "@/src/components/landingPage/RunTrafficControle";
import SolveSection from "@/src/components/landingPage/SolveSection";


export default function Home() {
  return (
    <>
      <div>
        <HeroSection/>
        <DailyProblemsSection/>
        <SolveSection/>
        <CrewUses/>
        <ROICalculator/>
        <CustomerPrice/>
        <BusinessSection/>
        <RunTrafficControle/>
        <ContactSection/>
      </div>
    </>
  );
}
