"use client";

import Image from "next/image";
import { FaPlay } from "react-icons/fa6";
import laptop from "../../../public/Image/laptop.png"
import { manrope, PlusJakartaSans } from "@/src/utils/fonts";

export default function BannerSection() {
  return (
    <section className="relative overflow-hidden">
      {/* BLUE SECTION */}
      <div className="relative bg-[#0000A0] text-white pt-20 pb-60">
        <div className="max-w-7xl mx-auto px-6 text-center">
          {/* Heading */}
          <h2 className={`${PlusJakartaSans.className} text-[35px] md:text-[45px] font-extrabold`}>
            See How CrewPather <br/>
            Works
          </h2>

          {/* Subheading */}
          <p className={`${manrope.className} mt-4 text-[18px] font-medium`}>
            2 minutes. No sales pitch. Just the real workflow.
          </p>

          {/* Laptop / Video */}
          <div className="relative mt-16 flex justify-center">
            <div className="relative w-full max-w-[1400px] overflow-hidden">
              <Image
                src={laptop}
                alt="How it works video"
                width={1200}
                height={700}
                className="w-full h-auto object-cover"
              />

              {/* Play Button */}
              {/* <button className="absolute inset-0 flex items-center justify-center">
                <span className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-blue-600 hover:bg-blue-500 flex items-center justify-center transition">
                  <FaPlay className="w-7 h-7 md:w-8 md:h-8 text-white ml-1" />
                </span>
              </button> */}
            </div>
          </div>

          {/* Footer Text */}
          <p className={`${manrope.className} mt- text-[18px] font-medium`}>
            Don&apos;t have 2 minutes? <br />
            Scroll down for the quick version.
          </p>
        </div>
      </div>
    </section>
  );
}