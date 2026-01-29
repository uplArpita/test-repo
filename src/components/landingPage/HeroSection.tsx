import Image from "next/image"
import { FaMapMarkerAlt, FaUserAlt } from "react-icons/fa"
import { HiArrowRight } from "react-icons/hi"
import heroImage from "../../../public/Image/heroimage.png"
import { manrope, PlusJakartaSans, poppins, urbanist } from "@/src/utils/fonts"
import { RiPriceTag3Fill } from "react-icons/ri";
import { FaDiamond } from "react-icons/fa6";

export default function HeroSection() {
  return (
    <section className="relative bg-[#0000A0] overflow-hidden px-6">

      <div className="relative max-w-[1400px] mx-auto pt-16 md:pt-28 pb-18 grid grid-cols-1 lg:grid-cols-2">

        {/* ================= LEFT CONTENT ================= */}
        <div className="text-white max-w-5xl">
          <div className={`${urbanist.className} max-w-md bg-[#D2EDFF] text-[12px] md:text-[16px] font-semibold text-[#0000A0] px-4 py-1.5 rounded-full mb-6`}>
            <div className="flex items-center gap-2"><FaDiamond />Built Exclusively For Traffic Flagging Companies</div>
          </div>

          <h1 className={`${PlusJakartaSans.className} text-[25px] sm:text-[44px] md:text-[50px] xl:text-[62px] font-extrabold sm:leading-[40px] md:leading-[55px] xl:leading-[66px] whitespace-nowrap`}>
            Stop Chasing Flaggers.
          </h1>
          <h1 className={`${PlusJakartaSans.className} text-[25px] sm:text-[44px] md:text-[50px] xl:text-[62px] font-extrabold sm:leading-[40px] md:leading-[55px] xl:leading-[66px] text-[#FA7B1E] xl:mt-2`}>
            Start Running Your Business.
          </h1>

          <p className={`${manrope.className} xl:mt-6 text-[12px] sm:text-[14px] md:text-[16px] xl:text-[18px] font-medium text-white`}>
            Drag-and-drop scheduling, GPS tracking, and digital
            timesheets—built for traffic control companies.
            Works offline on remote job sites.
          </p>

          {/* CTA */}
          <div className="mt-8 md:mt-2 xl:mt-8 flex items-center gap-6">
            <button className={`${poppins.className} bg-[#EE7200] text-[14px] md:text-[18px] hover:bg-orange-600 transition text-white font-semibold px-7 py-3 rounded-full`}>
              BOOK A DEMO
            </button>

            <button className={`${poppins.className} flex items-center gap-2 text-[18px] font-bold hover:underline`}>
              SEE IT IN ACTION <HiArrowRight size={18} />
            </button>
          </div>

          {/* checklist */}
          <ul className="mt-8 space-y-2 text-sm text-white/80">
            <li className={`${manrope.className} flex items-center gap-2 text-[22px] font-medium`}><RiPriceTag3Fill /> 14-day free trial</li>
            <li className={`${manrope.className} flex items-center gap-2 text-[22px] font-medium`}><RiPriceTag3Fill /> No credit card</li>
            <li className={`${manrope.className} flex items-center gap-2 text-[22px] font-medium`}><RiPriceTag3Fill /> Works offline</li>
          </ul>
        </div>

        {/* ================= RIGHT IMAGE ================= */}
        <div className="relative">

          {/* Image */}
          <Image
            src={heroImage}
            alt="Hero"
            width={800}
            height={800}
            priority
            className="relative"
          />
        </div>
      </div>
    </section>
  )
}
