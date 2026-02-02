"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence, Variants } from "framer-motion";
import {
  FiCalendar,
  FiDollarSign,
  FiFileText,
  FiMapPin,
  FiBriefcase,
  FiBell,
} from "react-icons/fi";
import phone from "../../../public/Image/phone.png";
import { PlusJakartaSans } from "@/src/utils/fonts";

/* ------------------ DATA ------------------ */

const features = [
  {
    id: "availability",
    side: "left",
    title: "Availability Update",
    desc: "Crew marks availability instantly. No confusion. No last-minute chaos.",
    image: phone,
    icon: FiCalendar,
  },
  {
    id: "mileage",
    side: "left",
    title: "Mileage & Expenses",
    desc: "Enter odometer readings and receipts in seconds.",
    image: phone,
    icon: FiDollarSign,
  },
  {
    id: "daily-log",
    side: "left",
    title: "Daily Log Form for Leaders",
    desc: "Submit tasks, incidents, and photos without paperwork.",
    image: phone,
    icon: FiFileText,
  },
  {
    id: "gps",
    side: "right",
    title: "GPS Check-In/Out",
    desc: "Verified attendance with on-site GPS proof.",
    image: phone,
    icon: FiMapPin,
  },
  {
    id: "my-work",
    side: "right",
    title: "My Work",
    desc: "Shift time, site, supervisor, and team—all in one place.",
    image: phone,
    icon: FiBriefcase,
  },
  {
    id: "notifications",
    side: "right",
    title: "Notifications",
    desc: "Shift updates and alerts delivered instantly.",
    image: phone,
    icon: FiBell,
  },
];

/* ------------------ ANIMATIONS ------------------ */

const container: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemFade: Variants = {
  hidden: {
    opacity: 0,
    y: 30,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.16, 1, 0.3, 1], // ✅ TS-safe easeOut
    },
  },
};

/* ------------------ MAIN COMPONENT ------------------ */

export default function FieldApp() {
  const [active, setActive] = useState(features[0]);

  return (
    <section className="relative overflow-hidden bg-slate-100">
      {/* Slanted Blue Background */}
      <div
        className="absolute inset-0 bg-[#0000A0]"
        style={{
          clipPath:
            typeof window !== "undefined" && window.innerWidth < 768
              ? "polygon(0 4%, 100% 0, 100% 100%, 0 100%)"
              : "polygon(0 15%, 100% 0, 100% 100%, 0 100%)",
        }}
      />


      <motion.div
        className="relative max-w-[1400px] mx-auto px-6 pt-40 md:pt-52"
        variants={container}
        initial="hidden"
        animate="visible"
      >
        {/* Heading */}
        <motion.div
          variants={itemFade}
          className="text-center text-white max-w-2xl mx-auto mb-20"
        >
          <h2
            className={`${PlusJakartaSans.className} text-[18px] md:text-[25px] lg:text-[35px] xl:text-[45px] font-extrabold`}
          >
            Field App for Crew Leaders & Flaggers
          </h2>
          <p
            className={`${PlusJakartaSans.className} mt-4 text-white text-[14px] md:text-[16px] lg:text-[18px] xl:text-[20px] font-medium`}
          >
            Your crews work in tough conditions. CrewPather gives them a
            reliable app that works anywhere—even with zero signal.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 items-center gap-4 lg:gap-0">
          {/* LEFT */}
          <motion.div
            variants={container}
            initial="hidden"
            animate="visible"
            className="space-y-12"
          >
            {features
              .filter((f) => f.side === "left")
              .map((item) => (
                <motion.div key={item.id} variants={itemFade}>
                  <Feature
                    item={item}
                    active={active.id === item.id}
                    onClick={() => setActive(item)}
                  />
                </motion.div>
              ))}
          </motion.div>

          {/* PHONE */}
          <div className="hidden md:flex justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{
                  duration: 0.4,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                <Image
                  src={active.image}
                  alt={active.title}
                  width={320}
                  height={640}
                />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* RIGHT */}
          <motion.div
            variants={container}
            initial="hidden"
            animate="visible"
            className="space-y-12"
          >
            {features
              .filter((f) => f.side === "right")
              .map((item) => (
                <motion.div key={item.id} variants={itemFade}>
                  <Feature
                    item={item}
                    active={active.id === item.id}
                    onClick={() => setActive(item)}
                    right
                  />
                </motion.div>
              ))}
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}

/* ------------------ FEATURE ------------------ */

function Feature({
  item,
  active,
  onClick,
  right,
}: {
  item: any;
  active: boolean;
  onClick: () => void;
  right?: boolean;
}) {
  const Icon = item.icon;

  return (
    <motion.button
      onClick={onClick}
      whileHover={{ y: -4 }}
      whileTap={{ scale: 0.97 }}
      // className={`flex gap-4 w-full items-start transition ${right ? "sm:flex-row-reverse text-start" : "text-start sm:text-end sm:flex-row-reverse sm:flex-row "
      //   }`}
      className={`flex gap-4 w-full items-start transition
  flex-row
  ${right ? "sm:flex-row-reverse sm:text-start" : "sm:flex-row-reverse sm:text-end"}
`}

    >
      {/* TEXT */}
      <div>
        <h4
          className={`${PlusJakartaSans.className} font-extrabold text-[14px] sm:text-[16px] md:text-[18px] lg:txt-[20px] xl:text-[24px] text-white`}
        >
          {item.title}
        </h4>
        <p
          className={`${PlusJakartaSans.className} text-[12px] md:text-[14px] lg:text-[16px] xl:text-[18px] font-medium text-white mt-1 max-w-[260px] md:max-w-xs`}
        >
          {item.desc}
        </p>
      </div>

      {/* ICON */}
      <div
        className={`p-2 lg:p-3 xl:p-5 rounded-lg flex items-center justify-center ${active ? "bg-[#1F66DC]" : "bg-white"
          }`}
      >
        <Icon
          // size={30}
          className={active ? "text-white text-[12px] md:text-[16px] lg:text-[18px] xl:text-[20px]" : "text-[#1F66DC] text-[12px] md:text-[16px] lg:text-[18px] xl:text-[20px]"}
        />
      </div>
    </motion.button>
  );
}
