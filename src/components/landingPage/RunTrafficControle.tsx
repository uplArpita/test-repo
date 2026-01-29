"use client"

import Image from "next/image";
import runtraffic from "../../../public/Image/runtraffic.png"
import { manrope, PlusJakartaSans, poppins } from "@/src/utils/fonts";
import { usePathname } from "next/navigation";

export default function RunTrafficControle() {
  const pathname = usePathname();

  const showSlantedBg = pathname === "/";

  return (
    <section className={`relative w-full overflow-hidden ${
        showSlantedBg ? "bg-[#ffffff]" : "bg-[#0000A0]"
      }`}>
      {/* Slanted Blue Background */}
      {showSlantedBg && (
        <div
          className="absolute inset-0 bg-[#0000A0]"
          style={{
            clipPath: "polygon(0 0, 100% 15%, 100% 100%, 0 100%)",
          }}
        />
      )}

      <div className="relative z-10 max-w-[1500px] mx-auto px-6 pt-64 pb-[700px]">
        <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-16">

          {/* LEFT CONTENT */}
          <div className="text-white max-w-3xl">
            <h1 className={`${PlusJakartaSans.className} text-[42px] sm:text-[52px] md:text-[62px] leading-[55px] md:leading-[66px] font-extrabold mb-6`}>
              Ready to Run Your Traffic Control Operations Smoothly?
            </h1>

            <p className={`${manrope.className} text-[16px] md:text-[18px] leading-[20px] md:leading-[28px] text-white mb-6`}>
              If you're tired of chasing flaggers, fixing timesheets,
              and managing chaos every morning, CrewPath is built
              for you. A simple tool that works even where the signal
              doesn’t.
            </p>

            <p className={`${manrope.className} text-[16px] md:text-[18px] leading-[20px] md:leading-[28px] text-white mb-10`}>
              Your 14-day free trial unlocks after demo — no credit
              card needed. Built for the people who stand in the
              heat, dust, and traffic every day.
            </p>

            <button className={`${poppins.className} bg-[#EE7200] hover:bg-orange-600 transition text-white px-8 py-3 rounded-full text-[18px] font-bold`}>
              BOOK A DEMO
            </button>
          </div>

          {/* RIGHT IMAGE */}
          <div className="relative flex justify-center lg:justify-end">
            {/* Phone */}
            <Image
              src={runtraffic}
              alt="App preview"
              width={640}
              height={680}
              className="relative z-10"
              priority
            />
          </div>

        </div>
      </div>
    </section>
  );
}