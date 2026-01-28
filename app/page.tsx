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
        <DailyProblemsSection />
        <SolveSection />
        <CrewUses />
        <ROICalculator />
        <CustomerPrice />
        <BusinessSection />
        <RunTrafficControle />
        <ContactSection />
        <div className="">
          {/* <section className="relative w-full overflow-hidden"> */}
            {/* BLUE SHAPE */}
            <div
              className="bg-red-700 min-h-[500px] "
              style={{
                clipPath:
                  "polygon(29% 0, 65% 41%, 100% 6%, 100% 100%, 0 100%, 0 69%)",
              }}
            />


            {/* WHITE CONTENT AREA */}
            <div className="bg-white text-center absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-50">
              <h2 className="text-4xl font-bold text-purple-900">
                Your Crews Will Actually Use This
              </h2>
              <p className="mt-4 text-gray-500 max-w-xl mx-auto">
                We know — you've tried apps before. Crews complained. Too complicated.
                Too slow. This one’s different.
              </p>
            </div>
          {/* </section> */}
        </div>
      </div>
    </>
  );
}
