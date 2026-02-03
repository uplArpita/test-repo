"use client";

import Image from "next/image";
import runtraffic from "../../../public/Image/runtraffic.png";
import { manrope, PlusJakartaSans, poppins } from "@/src/utils/fonts";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function RunTrafficControle() {
  const pathname = usePathname();
  const showSlantedBg = pathname === "/";
  const isPricingPage = pathname === "/pricing";

  function useIsLgDown() {
    const [isLgDown, setIsLgDown] = useState(false);

    useEffect(() => {
      const check = () => setIsLgDown(window.innerWidth < 1024); // lg = 1024px
      check();
      window.addEventListener("resize", check);
      return () => window.removeEventListener("resize", check);
    }, []);

    return isLgDown;
  }

  const isLgDown = useIsLgDown();

  return (
    <section
      className={`relative w-full overflow-hidden ${showSlantedBg ? "bg-[#ffffff]" : "bg-[#0000A0]"
        }`}
    >
      {/* Slanted Blue Background */}
      {showSlantedBg && (
        <div
          className="absolute inset-0 bg-[#0000A0]"
          style={{
            clipPath: isLgDown
              ? "polygon(0 0, 100% 3%, 100% 100%, 0 100%)"   // mobile
              : "polygon(0 0, 100% 15%, 100% 100%, 0 100%)", // desktop
          }}
        />

      )}

      <div
        className={`relative z-10 max-w-[1500px] mx-auto px-6 pb-[700px]
    ${isPricingPage ? "pt-16" : "pt-16 sm:pt-20 lg:pt-64"}
  `}
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-16">

          {/* LEFT CONTENT */}
          <motion.div
            className="text-white max-w-3xl"
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h1
              className={`${PlusJakartaSans.className} text-[22px] sm:text-[32px] md:text-[42px] lg:text-[52px] xl:text-[62px] sm:leading-[55px] md:leading-[66px] font-extrabold mb-6`}
            >
              Ready to Run Your Traffic Control Operations Smoothly?
            </h1>

            <p
              className={`${manrope.className} text-[14px] sm:text-[16px] md:text-[18px] leading-[20px] md:leading-[28px] text-white mb-6`}
            >
              If you're tired of chasing flaggers, fixing timesheets,
              and managing chaos every morning, CrewPath is built
              for you. A simple tool that works even where the signal
              doesn’t.
            </p>

            <p
              className={`${manrope.className} text-[14px] sm:text-[16px] md:text-[18px] leading-[20px] md:leading-[28px] text-white mb-10`}
            >
              Your 14-day free trial unlocks after demo — no credit
              card needed. Built for the people who stand in the
              heat, dust, and traffic every day.
            </p>

            <motion.button
              className={`${poppins.className} bg-[#EE7200] hover:bg-orange-600 cursor-pointer whitespace-nowrap transition text-white px-8 py-3 rounded-full text-[12px] sm:text-[14px] md:text-[16px] lg:text-[18px] font-bold`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              BOOK A DEMO
            </motion.button>
          </motion.div>

          {/* RIGHT IMAGE */}
          <motion.div
            className="relative flex justify-center lg:justify-end"
            initial={{ opacity: 0, x: 80 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          >
            <Image
              src={runtraffic}
              alt="App preview"
              width={640}
              height={680}
              className="relative z-10"
              priority
            />
          </motion.div>

        </div>
      </div>
    </section>
  );
}
