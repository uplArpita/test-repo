"use client";
import { useState } from "react";
import Image from "next/image";
import {
  FiCalendar,
  FiDollarSign,
  FiFileText,
  FiMapPin,
  FiBriefcase,
  FiBell,
} from "react-icons/fi";
import phone from "../../../public/Image/phone.png"
import { PlusJakartaSans } from "@/src/utils/fonts";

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

export default function FieldApp() {
  const [active, setActive] = useState(features[0]);

  return (
    <section className="relative overflow-hidden">
      {/* Slanted Blue Background */}
            <div
                className="absolute inset-0 bg-[#0000A0]"
                style={{
                    // clipPath: "polygon(0 0, 100% 15%, 100% 100%, 0 100%)",
                    clipPath: "polygon(0 15%, 100% 0, 100% 100%, 0 100%)"

                }}
            />

      <div className="relative max-w-[1400px] mx-auto px-6 pt-52">
        {/* heading */}
        <div className="text-center text-white max-w-2xl mx-auto mb-20">
          <h2 className={`${PlusJakartaSans.className} text-[45px] font-extrabold`}>
            Field App for Crew Leaders & Flaggers
          </h2>
          <p className={`${PlusJakartaSans.className} mt-4 text-white text-[20px] font-medium`}>
            Your crews work in tough conditions. CrewPather gives them a
            reliable app that works anywhere—even with zero signal.
          </p>
        </div>

        {/* grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap- items-center">
          {/* LEFT */}
          <div className="space-y-12">
            {features
              .filter((f) => f.side === "left")
              .map((item) => (
                <Feature
                  key={item.id}
                  item={item}
                  active={active.id === item.id}
                  onClick={() => setActive(item)}
                />
              ))}
          </div>

          {/* PHONE */}
          <div className="flex justify-center">
            <Image
              src={active.image}
              alt={active.title}
              width={320}
              height={640}
              className="rounded-3xl shadow-2xl transition-all duration-300"
            />
          </div>

          {/* RIGHT */}
          <div className="space-y-12">
            {features
              .filter((f) => f.side === "right")
              .map((item) => (
                <Feature
                  key={item.id}
                  item={item}
                  active={active.id === item.id}
                  onClick={() => setActive(item)}
                  right
                />
              ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// -------------------------component-------------------------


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
    <button
      onClick={onClick}
      className={`flex gap-4 w-full text-end items-start transition ${
        right ? "flex-row-reverse text-start" : ""
      }`}
    >

      {/* TEXT */}
      <div>
        <h4 className={`${PlusJakartaSans.className} font-extrabold text-[24px] text-white`}>
          {item.title}
        </h4>
        <p className={`${PlusJakartaSans.className} text-[18px] font-medium text-white mt-1 max-w-xs`}>
          {item.desc}
        </p>
      </div>

      {/* ICON */}
      <div
        className={`w-16 h-16 rounded-lg flex items-center justify-center
        ${
          active
            ? "bg-[#1F66DC]"
            : "bg-white"
        }`}
      >
        <Icon
          size={30}
          className={active ? "text-[#ffffff]" : "text-[#1F66DC]"}
        />
      </div>
    </button>
  );
}