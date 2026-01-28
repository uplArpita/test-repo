import BusinessSection from "@/src/components/landingPage/BusinessSection";
import CrewUses from "@/src/components/landingPage/CrewUses";
import CustomerPrice from "@/src/components/landingPage/CustomerPrice";
import DailyProblemsSection from "@/src/components/landingPage/DailyProblemSection";
import HeroSection from "@/src/components/landingPage/HeroSection";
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
        <CustomerPrice/>
        <BusinessSection/>
        <RunTrafficControle/>
      </div>
    </>
  );
}
