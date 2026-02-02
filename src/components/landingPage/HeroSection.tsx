"use client"

import Image from "next/image"
import { FaMapMarkerAlt, FaUserAlt } from "react-icons/fa"
import { HiArrowRight } from "react-icons/hi"
import heroImage from "../../../public/Image/heroimage.png"
import { manrope, PlusJakartaSans, poppins, urbanist } from "@/src/utils/fonts"
import { RiPriceTag3Fill } from "react-icons/ri"
import { FaDiamond } from "react-icons/fa6"
import { motion } from "framer-motion"

export default function HeroSection() {
  return (
    <section className="relative bg-[#0000A0] overflow-hidden px-6">
      <div className="relative max-w-[1400px] mx-auto pt-16 md:pt-28 pb-18 grid grid-cols-1 lg:grid-cols-2">

        {/* ================= LEFT CONTENT ================= */}
        <motion.div
          className="text-white max-w-5xl"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          {/* Badge */}
          <motion.div
            className={`${urbanist.className} max-w-md bg-[#D2EDFF] text-[12px] md:text-[16px] font-semibold text-[#0000A0] px-4 py-1.5 rounded-full mb-6`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <div className="flex items-center gap-2">
              <FaDiamond /> Built Exclusively For Traffic Flagging Companies
            </div>
          </motion.div>

          {/* Headings */}
          <motion.h1
            className={`${PlusJakartaSans.className} text-[25px] sm:text-[44px] md:text-[50px] lg:text-[40px] xl:text-[62px] font-extrabold leading-[30px] sm:leading-[40px] md:leading-[55px] xl:leading-[66px] whitespace-nowrap`}
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
          >
            Stop Chasing Flaggers.
          </motion.h1>

          <motion.h1
            className={`${PlusJakartaSans.className} text-[25px] sm:text-[44px] md:text-[50px] lg:text-[40px] xl:text-[62px] font-extrabold leading-[30px] sm:leading-[40px] md:leading-[55px] xl:leading-[66px] text-[#FA7B1E] mt-2 md:mt-4`}
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
          >
            Start Running Your Business.
          </motion.h1>

          {/* Description */}
          <motion.p
            className={`${manrope.className} mt-4 lg:mt-2 xl:mt-6 text-[12px] sm:text-[14px] md:text-[16px] xl:text-[18px] font-medium text-white`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            Drag-and-drop scheduling, GPS tracking, and digital
            timesheets—built for traffic control companies.
            Works offline on remote job sites.
          </motion.p>

          {/* CTA */}
          <motion.div
            className="mt-8 md:mt-2 xl:mt-8 flex items-center gap-6"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            <button className={`${poppins.className} bg-[#EE7200] cursor-pointer whitespace-nowrap text-[12px] sm:text-[14px] md:text-[16px] lg:text-[18px] hover:bg-orange-600 transition text-white font-semibold px-5 py-2 md:px-7 md:py-3 rounded-full`}>
              BOOK A DEMO
            </button>

            <button className={`${poppins.className} flex items-center gap-2 whitespace-nowrap text-[12px] sm:text-[14px] md:text-[16px] lg:text-[18px] font-bold hover:underline`}>
              SEE IT IN ACTION <HiArrowRight size={18} />
            </button>
          </motion.div>

          {/* checklist */}
          <motion.ul
            className="mt-4 xl:mt-8 space-y-2 text-sm text-white/80"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
          >
            <li className={`${manrope.className} flex items-center gap-2 text-[15px] md:text-[18px] lg:text-[16px] xl:text-[22px] font-medium`}>
              <RiPriceTag3Fill /> 14-day free trial
            </li>
            <li className={`${manrope.className} flex items-center gap-2 text-[15px] md:text-[18px] lg:text-[16px] xl:text-[22px] font-medium`}>
              <RiPriceTag3Fill /> No credit card
            </li>
            <li className={`${manrope.className} flex items-center gap-2 text-[15px] md:text-[18px] lg:text-[16px] xl:text-[22px] font-medium`}>
              <RiPriceTag3Fill /> Works offline
            </li>
          </motion.ul>
        </motion.div>

        {/* ================= RIGHT IMAGE ================= */}
        <motion.div
          className="relative -mt-[90px] sm:-mt-[200px] lg:-mt-[50px] xl:-mt-[100px]"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
        >
          <Image
            src={heroImage}
            alt="Hero"
            width={800}
            height={800}
            priority
          />
        </motion.div>
      </div>
    </section>
  )
}
