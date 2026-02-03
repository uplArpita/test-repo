"use client";

import { manrope, PlusJakartaSans } from "@/src/utils/fonts";
import { FiMonitor, FiSmartphone, FiHeadphones } from "react-icons/fi";
import { motion, type Variants } from "framer-motion";

const features = [
  {
    title: "Web Dashboard",
    icon: FiMonitor,
    items: [
      "Live map showing all crews",
      "Drag-and-drop scheduling",
      "See everyone's availability",
      "Timesheet reports",
      "Crew profiles and notes",
      "Export hours to payroll",
      "Daily logs from field",
      "Expense tracking",
    ],
  },
  {
    title: "Mobile App",
    icon: FiSmartphone,
    items: [
      "See tomorrow’s assignment",
      "GPS clock-in/out",
      "Mark available days",
      "Submit daily logs",
      "Enter mileage & expenses",
      "Works completely offline",
      "Push notifications",
      "iOS + Android",
    ],
  },
  {
    title: "Support",
    icon: FiHeadphones,
    items: [
      "Email support",
      "Phone support",
      "Help guides and videos",
      "Onboarding call included",
      "Direct founder access (during beta)",
    ],
  },
];

/* ---------------- FRAMER MOTION VARIANTS ---------------- */

const sectionVariant: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.6 },
  },
};

const gridVariant: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const cardVariant: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: "easeOut",
    },
  },
};

const iconVariant: Variants = {
  hidden: { scale: 0 },
  visible: {
    scale: 1,
    transition: {
      type: "spring" as const,
      stiffness: 120,
    },
  },
};

export default function WhatIncluded() {
  return (
    <motion.section
      variants={sectionVariant}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      className="w-full pb-10 px-6 bg-white"
    >
      <div className="max-w-[1400px] mx-auto">
        {/* Header */}
        <h2
          className={`${PlusJakartaSans.className} text-[25px] md:text-[35px] lg:text-[45px] font-extrabold text-[#2F1C6A]`}
        >
          What's Included
        </h2>
        <p
          className={`${manrope.className} text-[#909193] font-medium text-[14px] sm:text-[16px] md:text-[18px] mt-2`}
        >
          Everything you need. Nothing held back.
        </p>

        {/* Cards */}
        <motion.div
          variants={gridVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-12"
        >
          {features.map((card, i) => (
            <motion.div
              key={i}
              variants={cardVariant}
              className="border border-gray-200 rounded-xl p-8 bg-white"
            >
              {/* Icon */}
              <motion.div
                variants={iconVariant}
                className="w-10 h-10 sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-full bg-[#0000A0] flex items-center justify-center"
              >
                <card.icon className="text-white text-2xl" />
              </motion.div>

              {/* Title */}
              <h3
                className={`${PlusJakartaSans.className} text-[16px] sm:text-[20px] md:text-[26px] text-[#1A1E46] font-bold mt-6`}
              >
                {card.title}
              </h3>

              {/* List */}
              <ul className="mt-5 space-y-3">
                {card.items.map((item, idx) => (
                  <li
                    key={idx}
                    className={`${manrope.className} flex items-start gap-3 text-[#23282B] font-medium text-[16px] sm:text-[18px] md:text-[22px]`}
                  >
                    <span className="text-green-500 text-sm mt-1">✔</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </motion.section>
  );
}
