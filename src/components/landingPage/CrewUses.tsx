import Image from "next/image"
import { FiWifiOff, FiSquare, FiClock } from "react-icons/fi"
import crewuse from "../../../public/Image/crewuse.png"
import { manrope, PlusJakartaSans, poppins } from "@/src/utils/fonts"

const features = [
  {
    icon: <FiWifiOff className="text-white text-xl" />,
    title: "Works Offline",
    desc: "No signal at the job site? No problem. Everything syncs when you’re back in range.",
  },
  {
    icon: <FiSquare className="text-white text-xl" />,
    title: "Big Buttons for Real Work",
    desc: "Designed for gloves and bright sunlight. Tap, don’t type.",
  },
  {
    icon: <FiClock className="text-white text-xl" />,
    title: "2-Minute Setup",
    desc: "Download, log in, done. No training. No manual. If they can text, they can use this.",
  },
]

export default function CrewUses() {
  return (
    // <section className="relative overflow-hidden bg-white crew-white-angle -mt-[250px] xl:-mt-[350px] z-20">
    <section className="relative overflow-hidden bg-white">

      <div className="relative max-w-[1400px] mx-auto px-6 pt-80 pb-24">
        {/* HEADING */}
        <div className="text-center ">
          <h1 className={`${PlusJakartaSans.className} text-[45px] leading-tight font-extrabold text-[#2F1C6A]`}>
            Your Crews Will Actually <br /> Use This
          </h1>
          <p className={`${manrope.className} mt-4 text-[#909193] text-[18px] max-w-[600px] mx-auto`}>
            We know — you’ve tried apps before. Crews complained.
            Too complicated. Too slow. Didn’t work at the job site.
            This one’s different.
          </p>
        </div>

        {/* CONTENT */}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          {/* LEFT */}
          <div className="space-y-5">
            {features?.map((item, i) => (
              <div
                key={i}
                className="flex items-start gap-4 bg-white rounded-xl shadow-sm border p-5"
              >
                <div className="w-8 lg:w-11 h-8 lg:h-11 rounded-lg bg-[#0000A0] flex items-center justify-center shrink-0">
                  {item.icon}
                </div>

                <div>
                  <h3 className={`${PlusJakartaSans.className} font-extrabold text-[15px] md:text-[18px] lg:text-[20px] text-[#1A1A2E]`}>
                    {item.title}
                  </h3>
                  <p className={`${PlusJakartaSans.className} text-[12px] md:text-[15px] lg:text-[18px] text-[#6D6D7D] mt-1`}>
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* RIGHT */}
          <div className="relative flex justify-center w-full">

            {/* PHONE */}
            <Image
              src={crewuse}
              alt="App preview"
              width={500}
              height={700}
              className="relative z-10"
            />
          </div>
        </div>
        {/* BUTTONS */}
            <div className="flex items-center gap-5 pt-4">
              <button className={`${poppins.className} px-6 py-3 bg-[#EE7200] text-white rounded-full text-[14px] md:text-[18px] font-bold hover:bg-orange-600 transition`}>
                BOOK A DEMO
              </button>

              <button className={`${poppins.className} text-[#305EFF] font-bold text-[18px] flex items-center gap-1`}>
                LEARN MORE →
              </button>
            </div>
      </div>
    </section>
  )
}