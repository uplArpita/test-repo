"use client";

import { manrope, PlusJakartaSans, poppins, urbanist } from "@/src/utils/fonts";
import Image from "next/image";
import { useState } from "react";
import arrow from "../../../public/Image/arrow.png";
import { motion } from "framer-motion";

export default function ROICalculator() {
  /* ---------------- INPUTS ---------------- */
  const [flaggers, setFlaggers] = useState(25);
  const [hoursPerWeek, setHoursPerWeek] = useState(15);
  const [hourlyRate, setHourlyRate] = useState(25);

  /* ---------------- CONSTANTS ---------------- */
  const crewPatherAnnualCost = 2988;
  const crewPatherMonthlyCost = 249;

  /* ---------------- CALCULATIONS ---------------- */
  const schedulingSaved = hoursPerWeek * 0.8 * 4.33 * hourlyRate;
  const noShowsSaved = flaggers * 0.32 * 150;
  const billingSaved = flaggers * 160 * hourlyRate * 0.08;

  const totalMonthly = schedulingSaved + noShowsSaved + billingSaved;
  const annualSavings = totalMonthly * 12;
  const hoursSavedWeekly = hoursPerWeek * 0.8;

  const roi = Math.round(annualSavings / crewPatherAnnualCost);

  return (
    <motion.section
      className="w-full bg-white"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      viewport={{ once: true }}
    >
      <div className="max-w-[1400px] mx-auto px-6">
        {/* HEADER */}
        <div className="text-center mb-6 sm:mb-12">
          <h2 className={`${PlusJakartaSans.className} text-[25px] md:text-[35px] lg:text-[45px] font-extrabold text-[#2F1C6A]`}>
            ROI calculator
          </h2>
          <p className="text-[#909193] text-[14px] md:text-[16px] lg:text-[18px] font-medium mt-2 max-w-xl mx-auto">
            Assign units your crews, compliance, and cash flow in one platform,
            giving you full visibility from jobsite to payment.
          </p>
        </div>

        <div className="rounded-xl border border-gray-200 p-2 sm:p-10">
          <div className="grid lg:grid-cols-3 gap-10 items-start">
            {/* LEFT */}
            <motion.div
              className="lg:col-span-2"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
            >
              <h3 className={`${PlusJakartaSans.className} text-[#1A1E46] font-extrabold text-[18px] md:text-[20px] lg:text-[25px] mb-7`}>
                Your Current Situation
              </h3>

              <div className="border border-gray-200 rounded-xl p-2 sm:p-8">
                <Slider label="Number of Flaggers" value={flaggers} min={10} max={120} onChange={setFlaggers} />
                <Slider label="Hours Scheduling / Week" value={hoursPerWeek} min={5} max={40} onChange={setHoursPerWeek} />
                <Slider label="Average Hourly Rate" value={hourlyRate} min={15} max={75} prefix="$" onChange={setHourlyRate} />

                {/* DONUT */}
                <div className="mt-10 flex flex-col md:flex-row items-center justify-between gap-10">
                  <motion.div
                    className="relative w-44 h-44 sm:w-60 sm:h-60 xl:w-80 xl:h-80"
                    initial={{ rotate: -90, opacity: 0 }}
                    whileInView={{ rotate: 0, opacity: 1 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    viewport={{ once: true }}
                  >
                    <div
                      className="absolute inset-0 rounded-full"
                      style={{
                        background: `conic-gradient(#EE7200 0deg 220deg, #305EFF 220deg 360deg)`,
                      }}
                    />
                    <div className="absolute inset-6 xl:inset-10 bg-white rounded-full flex flex-col items-center justify-center text-center">
                      <span className={`${urbanist.className} text-[15px] md:text-[17px] lg:text-[21px] font-medium text-[#737373]`}>
                        CrewPather
                      </span>
                      <span className={`${urbanist.className} text-[20px] md:text-[30px] lg:text-[40px] font-bold`}>
                        ${crewPatherMonthlyCost}/mo
                      </span>
                    </div>
                  </motion.div>

                  <div className="space-y-6">
                    <ValueCard value={`$${crewPatherMonthlyCost}/mo`} label="CrewPather" />

                    <motion.div
                      className="flex justify-center"
                      animate={{ y: [0, 6, 0] }}
                      transition={{ duration: 1.4, repeat: Infinity }}
                    >
                      <Image src={arrow} alt="Arrow" width={40} height={40} />
                    </motion.div>

                    <ValueCard
                      value={`$${Math.round(totalMonthly - crewPatherMonthlyCost).toLocaleString()}/mo`}
                      label="You Keep"
                    />
                  </div>
                </div>
              </div>
            </motion.div>

            {/* RIGHT */}
            <div>
              <h3 className={`${PlusJakartaSans.className} text-[#1A1E46] font-extrabold text-[20px] md:text-[22px] lg:text-[30px] mb-6`}>
                Your Savings
              </h3>
              <motion.div
                className="space-y-6"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={{
                  hidden: {},
                  visible: { transition: { staggerChildren: 0.15 } },
                }}
              >
                <SavingsCard value={Math.round(hoursSavedWeekly)} suffix="Hours saved weekly" label="TIME" />
                <SavingsCard value={`$${Math.round(totalMonthly).toLocaleString()}`} suffix="Saved per month" label="MONEY" />
                <SavingsCard value={`${roi}X`} suffix="Annual ROI" label="RETURN" />

                <button className={`${poppins.className} w-full bg-[#EE7200] hover:bg-orange-600 cursor-pointer text-white rounded-full py-2 sm:py-3 font-bold text-[14px] md:text-[16px] lg:text-[18px]`}>
                  BOOK A DEMO
                </button>

                <p className={`${poppins.className} text-center font-semibold text-[14px] md:text-[16px] lg:text-[18px] text-[#909193]`}>
                  14-DAY FREE TRIAL UNLOCKS AFTER DEMO
                </p>

                <p className={`${manrope.className} text-center text-[14px] md:text-[16px] lg:text-[18px] text-[#565656] font-medium mt-5 sm:mt-10`}>
                  No credit card required <span className="text-[#EE7200]">*</span>
                </p>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}

/* ---------------- Components ---------------- */

function Slider({ label, value, min = 0, max, prefix = "", onChange }: any) {
  return (
    <div className="mb-6">
      <div className={`${urbanist.className} flex justify-between mb-2 text-[14px] sm:text-[16px] md:text-[18px] lg:text-[20px] font-semibold text-[#44475B]`}>
        <span>{label}</span>
        <span className="bg-orange-50 text-[#EE7200] px-2 py-0.5 rounded flex items-center justify-end w-[18%]">
          {prefix}
          {value}
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="roi-slider w-full"
        style={{
          background: `linear-gradient(to right, #EE7200 ${((value - min) / (max - min)) * 100}%, #EDEDED 0%)`,
        }}
      />
    </div>
  );
}

function SavingsCard({ value, suffix, label }: any) {
  return (
    <motion.div
      className="bg-[#0000A0] rounded-xl text-white text-center py-2 sm:py-10"
      variants={{
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0 },
      }}
      transition={{ duration: 0.4 }}
    >
      <div className={`${PlusJakartaSans.className} text-[32px] sm:text-[60px] xl:text-[70px] font-bold`}>
        {value}
      </div>
      <div className={`${PlusJakartaSans.className} text-[18px] font-medium mt-2`}>
        {suffix}
      </div>
      <div className={`${PlusJakartaSans.className} text-[18px] font-bold mt-4 tracking-widest`}>
        {label}
      </div>
    </motion.div>
  );
}

function ValueCard({ value, label }: any) {
  return (
    <div className="border border-[#E6E6E6] rounded-lg px-6 py-4 text-center bg-[#F8F9FC] w-[250px] sm:w-[280px] max-h-[210px]">
      <div className={`${PlusJakartaSans.className} text-[#305EFF] font-extrabold text-[30px] xl:text-[40px]`}>
        {value}
      </div>
      <div className={`${PlusJakartaSans.className} text-[18px] xl:text-[23px] font-medium text-[#777777]`}>
        {label}
      </div>
    </div>
  );
}
