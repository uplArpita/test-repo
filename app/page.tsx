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
        <HeroSection />
        <div className="-mt-[505px] xl:-mt-[590px]">
          <div
            className="relative w-full bg-white xl:min-h-[595px] min-h-[510px]"
            style={{
              // clipPath: "polygon(89% 90%, 100% 67%, 100% 100%, 0 100%, 0 59%)",
              clipPath: "polygon(87% 85%, 100% 67%, 100% 100%, 0 100%, 0 73%)"

            }}
          >
          </div>
        </div>
        <DailyProblemsSection />
        <SolveSection />
        <div className="-mt-[350px]">
          <div
            className="bg-white min-h-[500px] "
            style={{
              clipPath:
                "polygon(29% 0, 65% 41%, 100% 6%, 100% 100%, 0 100%, 0 69%)",
            }}
          />
        </div>
        <CrewUses />
        <ROICalculator />
        <CustomerPrice />
        <BusinessSection />
        <RunTrafficControle />
        <ContactSection />

      </div>
    </>
  );
}
