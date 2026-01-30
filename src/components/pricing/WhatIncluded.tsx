"use client";

import { manrope, PlusJakartaSans } from "@/src/utils/fonts";
import { FiMonitor, FiSmartphone, FiHeadphones } from "react-icons/fi";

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

export default function WhatIncluded() {
  return (
    <section className="w-full pb-10 px-6 bg-white">
      <div className="max-w-[1400px] mx-auto">
        {/* Header */}
        <h2 className={`${PlusJakartaSans.className} text-[45px] font-extrabold text-[#2F1C6A]`}>
          What's Included
        </h2>
        <p className={`${manrope.className} text-[#909193] font-medium text-[18px] mt-2`}>
          Everything you need. Nothing held back.
        </p>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
          {features.map((card, i) => (
            <div
              key={i}
              className="border border-gray-200 rounded-xl p-8 bg-white"
            >
              {/* Icon */}
              <div className="w-16 h-16 rounded-full bg-[#0000A0] flex items-center justify-center">
                <card.icon className="text-white text-2xl" />
              </div>

              {/* Title */}
              <h3 className={`${PlusJakartaSans.className} text-[26px] text-[#1A1E46] font-bold mt-6`}>
                {card.title}
              </h3>

              {/* List */}
              <ul className="mt-5 space-y-3">
                {card.items.map((item, idx) => (
                  <li
                    key={idx}
                    className={`${manrope.className} flex items-start gap-3 text-[#23282B] font-medium text-[22px]`}
                  >
                    <span className="text-green-500 text-sm mt-1">✔</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// (17% 69%, 100% 100%, 0 100%, 0 92%)