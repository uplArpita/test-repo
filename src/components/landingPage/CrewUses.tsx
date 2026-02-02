"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import crewuse from "../../../public/Image/crewuse.png";
import { manrope, PlusJakartaSans, poppins } from "@/src/utils/fonts";
import icon1 from "../../../public/Image/icon1.png";
import icon2 from "../../../public/Image/icon2.png";
import icon3 from "../../../public/Image/icon3.png";

const features = [
  {
    icon: icon1,
    title: "Works Offline",
    desc: "No signal at the job site? No problem. Everything syncs when you’re back in range.",
  },
  {
    icon: icon2,
    title: "Big Buttons for Real Work",
    desc: "Designed for gloves and bright sunlight. Tap, don’t type.",
  },
  {
    icon: icon3,
    title: "2-Minute Setup",
    desc: "Download, log in, done. No training. No manual. If they can text, they can use this.",
  },
];

// animations
const fadeUp = {
  hidden: { opacity: 0, y: 60 },
  visible: { opacity: 1, y: 0 },
};

const fadeSide = (dir: "left" | "right") => ({
  hidden: { opacity: 0, x: dir === "left" ? -80 : 80 },
  visible: { opacity: 1, x: 0 },
});

export default function CrewUses() {
  return (
    <section className="relative overflow-hidden bg-white -mt-[10px]">
      <div className="relative max-w-[1400px] mx-auto px-6 pb-24">

        {/* HEADING */}
        <motion.div
          className="text-center"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <h1 className={`${PlusJakartaSans.className} text-[25px] sm:text-[30px] md:text-[38px] lg:text-[45px] leading-tight font-extrabold text-[#2F1C6A]`}>
            Your Crews Will Actually <br /> Use This
          </h1>
          <p className={`${manrope.className} mt-4 text-[#909193] text-[14px] md:text-[16px] lg:text-[18px] max-w-[600px] mx-auto`}>
            We know — you’ve tried apps before. Crews complained.
            Too complicated. Too slow. Didn’t work at the job site.
            This one’s different.
          </p>
        </motion.div>

        {/* CONTENT */}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">

          {/* LEFT */}
          <motion.div
            className="space-y-5"
            variants={fadeSide("left")}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            {features.map((item, i) => (
              <motion.div
                key={i}
                className="flex items-start gap-4 bg-[#F8F9FC] rounded-xl shadow-sm p-5"
                variants={fadeUp}
                transition={{ duration: 0.5, delay: i * 0.12 }}
              >
                <div className="w-9 h-9 md:w-12 md:h-12 lg:w-16 lg:h-16 rounded-lg bg-[#0000A0] flex items-center justify-center shrink-0 relative">
                  <Image
                    src={item.icon}
                    alt={item.title}
                    fill
                    className="object-contain p-2"
                    priority
                  />
                </div>

                <div>
                  <h3 className={`${PlusJakartaSans.className} font-extrabold text-[15px] md:text-[18px] lg:text-[20px] text-[#1A1A2E]`}>
                    {item.title}
                  </h3>
                  <p className={`${PlusJakartaSans.className} text-[12px] md:text-[15px] lg:text-[18px] text-[#6D6D7D] mt-1`}>
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* RIGHT */}
          <motion.div
            className="relative flex justify-center w-full"
            variants={fadeSide("right")}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <Image
              src={crewuse}
              alt="App preview"
              width={500}
              height={700}
              className="relative z-10"
            />
          </motion.div>
        </div>

        {/* BUTTONS */}
        <motion.div
          className="flex items-center gap-5"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <button className={`${poppins.className} px-6 py-3 bg-[#EE7200] cursor-pointer whitespace-nowrap text-white rounded-full text-[14px] md:text-[18px] font-bold hover:bg-orange-600 transition`}>
            BOOK A DEMO
          </button>

          <button className={`${poppins.className} text-[#305EFF] whitespace-nowrap font-bold text-[18px] flex items-center gap-1`}>
            LEARN MORE →
          </button>
        </motion.div>

      </div>
    </section>
  );
}
