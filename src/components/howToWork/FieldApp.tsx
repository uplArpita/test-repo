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
import phonecontent1 from "../../../public/Image/phonecontent1.png"

/* ------------------ DATA ------------------ */

const features = [
  {
    id: "availability",
    side: "left",
    title: "Availability Update",
    desc: "Crew marks availability instantly. No confusion. No last-minute chaos.",
    image: phonecontent1,
    icon: FiCalendar,
  },
  {
    id: "mileage",
    side: "left",
    title: "Mileage & Expenses",
    desc: "Enter odometer readings and receipts in seconds.",
    image: phonecontent1,
    icon: FiDollarSign,
  },
  {
    id: "daily-log",
    side: "left",
    title: "Daily Log Form for Leaders",
    desc: "Submit tasks, incidents, and photos without paperwork.",
    image: phonecontent1,
    icon: FiFileText,
  },
  {
    id: "gps",
    side: "right",
    title: "GPS Check-In/Out",
    desc: "Verified attendance with on-site GPS proof.",
    image: phonecontent1,
    icon: FiMapPin,
  },
  {
    id: "my-work",
    side: "right",
    title: "My Work",
    desc: "Shift time, site, supervisor, and team—all in one place.",
    image: phonecontent1,
    icon: FiBriefcase,
  },
  {
    id: "notifications",
    side: "right",
    title: "Notifications",
    desc: "Shift updates and alerts delivered instantly.",
    image: phonecontent1,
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
        className="absolute -bottom-[2px] left-0 right-0 top-0 bg-[#0000A0]"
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
            <div className="relative w-[380px] h-[700px]">
              {/* PHONE FRAME */}
              <Image
                src={phone}
                alt="Phone frame"
                fill
                className="object-contain"
                priority
              />

              {/* SCREEN CONTENT ABOVE FRAME */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={active.id}
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute top-[20px] left-[10px] right-[10px] bottom-[10px] 
                   overflow-hidden z-20"
                >
                  <Image
                    src={active.image}
                    alt={active.title}
                    fill
                    className="object-contain"
                  />
                </motion.div>
              </AnimatePresence>
            </div>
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
      className={`flex w-full items-start gap-4 transition ${right ? "sm:flex-row-reverse text-start" : "sm:flex-row text-start sm:text-end"
        }`}
    >
      {/* TEXT */}
      <div className="order-2 sm:order-none">
        <h4 className={`${PlusJakartaSans.className} font-extrabold text-white`}>
          {item.title}
        </h4>
        <p className={`${PlusJakartaSans.className} text-white mt-1 max-w-xs`}>
          {item.desc}
        </p>
      </div>

      {/* ICON */}
      <div
        className={`order-1 sm:order-none p-2 sm:p-3 lg:p-3 xl:p-5 rounded-lg flex items-center justify-center ${active ? "bg-[#1F66DC]" : "bg-white"
          }`}
      >
        <Icon
          className={
            active
              ? "text-white text-[16px] md:text-[16px] lg:text-[18px] xl:text-[20px]"
              : "text-[#1F66DC] text-[16px] md:text-[16px] lg:text-[18px] xl:text-[20px]"
          }
        />
      </div>
    </motion.button>

  );
}
