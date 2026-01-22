import Image from "next/image"
import { FaMapMarkerAlt, FaUserAlt } from "react-icons/fa"
import { HiArrowRight } from "react-icons/hi"
import heroImage from "../../../public/Image/heroimage.png"

export default function HeroSection() {
  return (
    <section className="relative bg-[#0A0FC7] overflow-hidden">
      {/* Bottom curve */}
      <div className="absolute bottom-0 left-0 w-full h-32 bg-white rounded-t-[120%]" />

      <div className="relative max-w-7xl mx-auto px-6 pt-28 pb-36 grid grid-cols-1 lg:grid-cols-2 gap-10">
        
        {/* ================= LEFT CONTENT ================= */}
        <div className="text-white max-w-xl">
          <span className="inline-block bg-white/10 text-sm px-4 py-1.5 rounded-full mb-6">
            Built Exclusively For Traffic Flagging Companies
          </span>

          <h1 className="text-[44px] md:text-[56px] font-extrabold leading-[1.15]">
            Stop Chasing
            <br />
            Flaggers.
            <br />
            <span className="text-orange-400">
              Start Running Your
              <br />
              Business.
            </span>
          </h1>

          <p className="mt-6 text-base text-white/80">
            Drag-and-drop scheduling, GPS tracking, and digital
            timesheets—built for traffic control companies.
            Works offline on remote job sites.
          </p>

          {/* CTA */}
          <div className="mt-8 flex items-center gap-6">
            <button className="bg-orange-500 hover:bg-orange-600 transition text-white font-semibold px-7 py-3 rounded-full">
              BOOK A DEMO
            </button>

            <button className="flex items-center gap-2 text-sm font-medium hover:underline">
              SEE IT IN ACTION <HiArrowRight size={18} />
            </button>
          </div>

          {/* checklist */}
          <ul className="mt-8 space-y-2 text-sm text-white/80">
            <li>✔ 14-day free trial</li>
            <li>✔ No credit card</li>
            <li>✔ Works offline</li>
          </ul>
        </div>

        {/* ================= RIGHT IMAGE ================= */}
        <div className="relative flex justify-center items-start">
          {/* Circle */}
          <div className="absolute top-16 w-[480px] h-[480px] rounded-full border border-white/30" />

          {/* Floating icons */}
          <div className="absolute top-10 right-48 bg-white p-2.5 rounded-full shadow">
            <FaMapMarkerAlt className="text-[#0A0FC7]" />
          </div>

          <div className="absolute left-24 bottom-48 bg-white p-2.5 rounded-full shadow">
            <FaUserAlt className="text-[#0A0FC7]" />
          </div>

          {/* Image */}
          <Image
            src={heroImage}
            alt="Hero"
            width={360}
            height={360}
            priority
            className="relative z-10 mt-12"
          />
        </div>
      </div>
    </section>
  )
}
