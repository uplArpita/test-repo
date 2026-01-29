"use client";

import { manrope, PlusJakartaSans, poppins, urbanist } from "@/src/utils/fonts";
import Image from "next/image";
import { useState } from "react";
import arrow from "../../../public/Image/arrow.png"

export default function ROICalculator() {
  /* ---------------- INPUTS ---------------- */
  const [flaggers, setFlaggers] = useState(25);
  const [hoursPerWeek, setHoursPerWeek] = useState(15);
  const [hourlyRate, setHourlyRate] = useState(25);

  /* ---------------- CONSTANTS ---------------- */
  const crewPatherAnnualCost = 2988;
  const crewPatherMonthlyCost = 249;

  /* ---------------- CALCULATIONS ---------------- */

  // Step 1
  const schedulingSaved =
    hoursPerWeek * 0.8 * 4.33 * hourlyRate;

  const noShowsSaved =
    flaggers * 0.32 * 150;

  const billingSaved =
    flaggers * 160 * hourlyRate * 0.08;

  // Step 2
  const totalMonthly =
    schedulingSaved + noShowsSaved + billingSaved;

  // Step 3
  const annualSavings = totalMonthly * 12;

  // Step 4
  const hoursSavedWeekly =
    hoursPerWeek * 0.8;

  // Step 5
  const roi = Math.round(
    annualSavings / crewPatherAnnualCost
  );

  // Step 6
  const paybackWeeks = Math.ceil(
    crewPatherAnnualCost / (totalMonthly / 4.33)
  );

  return (
    <section className="w-full bg-white">
      <div className="max-w-[1400px] mx-auto px-6">

        {/* HEADER */}
        <div className="text-center mb-12">
          <h2 className={`${PlusJakartaSans.className} text-[45px] font-extrabold text-[#2F1C6A]`}>
            ROI calculator
          </h2>
          <p className="text-[#909193] text-[18px] font-medium mt-2 max-w-xl mx-auto">
            Assign units your crews, compliance, and cash flow in one platform,
            giving you full visibility from jobsite to payment.
          </p>
        </div>

        <div className="rounded-xl border border-gray-200 p-2 sm:p-10">

          {/* GRID */}
          <div className="grid lg:grid-cols-3 gap-10 items-start">

            {/* ---------------- LEFT COLUMN ---------------- */}
            <div className="lg:col-span-2">
              <h3 className={`${PlusJakartaSans.className} text-[#1A1E46] font-extrabold text-[20px] sm:text-[25px] mb-7`}>
                Your Current Situation
              </h3>

              <div className="border border-gray-200 rounded-xl p-8">

                <Slider
                  label="Number of Flaggers"
                  value={flaggers}
                  min={10}
                  max={120}
                  onChange={setFlaggers}
                />

                <Slider
                  label="Hours Scheduling / Week"
                  value={hoursPerWeek}
                  min={5}
                  max={40}
                  onChange={setHoursPerWeek}
                />

                <Slider
                  label="Average Hourly Rate"
                  value={hourlyRate}
                  min={15}
                  max={75}
                  prefix="$"
                  onChange={setHourlyRate}
                />

                {/* DONUT + VALUES */}
                <div className="mt-10 flex flex-col md:flex-row items-center justify-between gap-10">
                  <div className="relative w-60 h-60 xl:w-80 xl:h-80">
                    <div
                      className="absolute inset-0 rounded-full"
                      style={{
                        background: `conic-gradient(#EE7200 0deg 220deg, #305EFF 220deg 360deg)`
                      }}
                    />
                    <div className="absolute inset-6 xl:inset-10 bg-white rounded-full flex flex-col items-center justify-center text-center">
                      <span className={`${urbanist.className} text-[21.15px] font-medium text-[#737373]`}>
                        CrewPather
                      </span>
                      <span className={`${urbanist.className} text-[30px] xl:text-[40px] font-bold text-[#0A0A0A]`}>
                        ${crewPatherMonthlyCost}/mo
                      </span>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <ValueCard value={`$${crewPatherMonthlyCost}/mo`} label="CrewPather" />
                    {/* Arrow Image */}
                    <div className="flex justify-center">
                      <Image
                        src={arrow}
                        alt="Arrow"
                        width={40}   // adjust size
                        height={40}
                        className="my-2"
                      />
                    </div>
                    <ValueCard
                      value={`$${Math.round(
                        totalMonthly - crewPatherMonthlyCost
                      ).toLocaleString()}/mo`}
                      label="You Keep"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* ---------------- RIGHT COLUMN ---------------- */}
            <div>
              <h3 className={`${PlusJakartaSans.className} text-[#1A1E46] font-extrabold text-[22px] sm:text-[30px] mb-6`}>
                Your Savings
              </h3>

              <div className="space-y-6">
                <SavingsCard
                  value={Math.round(hoursSavedWeekly)}
                  suffix="Hours saved weekly"
                  label="TIME"
                />

                <SavingsCard
                  value={`$${Math.round(totalMonthly).toLocaleString()}`}
                  suffix="Saved per month"
                  label="MONEY"
                />

                <SavingsCard
                  value={`${roi}X`}
                  suffix="Annual ROI"
                  label="RETURN"
                />

                <button className={`${poppins.className} w-full bg-[#EE7200] hover:bg-orange-600 text-white rounded-full py-3 font-bold text-[18px]`}>
                  BOOK A DEMO
                </button>

                <p className={`${poppins.className} text-center font-semibold text-[18px] text-[#909193]`}>
                  14-DAY FREE TRIAL UNLOCKS AFTER DEMO
                </p>

                <p className={`${manrope.className} text-center text-[18px] text-[#565656] font-medium mt-10`}>
                  No credit card required <span className="text-[#EE7200]">*</span>
                </p>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Components ---------------- */

function Slider({
  label,
  value,
  min = 0,
  max,
  prefix = "",
  onChange,
}: any) {
  return (
    <div className="mb-6">
      <div className={`${urbanist.className} flex justify-between mb-2 text-[20px] font-semibold text-[#44475B]`}>
        <span>{label}</span>
        <span className="bg-orange-50 text-[#EE7200] px-2 py-0.5 rounded">
          {prefix}{value}
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={1}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="roi-slider w-full"
        style={{
          background: `linear-gradient(
            to right,
            #EE7200 ${((value - min) / (max - min)) * 100}%,
            #EDEDED ${((value - min) / (max - min)) * 100}%
          )`,
        }}
      />
    </div>
  );
}

function SavingsCard({ value, suffix, label }: any) {
  return (
    <div className="bg-[#0000A0] rounded-xl text-white text-center py-2 sm:py-10">
      <div className={`${PlusJakartaSans.className} text-[32px] sm:text-[60px] lg:text-[50px] xl:text-[70px] font-bold`}>{value}</div>
      <div className={`${PlusJakartaSans.className} text-[12px] sm:text-[18px] lg:text-[16px] xl:text-[23px] font-medium mt-2`}>{suffix}</div>
      <div className={`${PlusJakartaSans.className} text-[12px] sm:text-[18px] lg:text-[16px] xl:text-[23px] font-bold mt-4 tracking-widest`}>
        {label}
      </div>
    </div>
  );
}

function ValueCard({ value, label }: any) {
  return (
    <div className="border border-[#E6E6E6] rounded-lg px-6 py-4 text-center bg-[#F8F9FC]">
      <div className={`${PlusJakartaSans.className} text-[#305EFF] font-extrabold text-[30px] xl:text-[40px]`}>{value}</div>
      <div className={`${PlusJakartaSans.className} text-[18px] xl:text-[23px] font-medium text-[#777777]`}>{label}</div>
    </div>
  );
}