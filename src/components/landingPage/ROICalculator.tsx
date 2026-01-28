"use client";

import { manrope, PlusJakartaSans, poppins, urbanist } from "@/src/utils/fonts";
import { useState } from "react";

export default function ROICalculator() {
  const [loggers, setLoggers] = useState(25);
  const [hours, setHours] = useState(15);
  const [rate, setRate] = useState(5);

  // ---- calculations (sample logic)
  const hoursSaved = loggers * (hours / 25);
  const moneySaved = Math.round(hoursSaved * rate * 52 * 4);
  const crewPatherCost = 249;
  const roi = Math.round(moneySaved / crewPatherCost);

  return (
    <section className="w-full py-20 bg-white">
      <div className="max-w-[1400px] mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className={`${PlusJakartaSans.className} text-[45px] font-extrabold text-[#2F1C6A]`}>
            ROI calculator
          </h2>
          <p className="text-[#909193] text-[18px] font-medium mt-2 max-w-xl mx-auto">
            Assign units your crews, compliance, and cash flow in one platform,
            giving you full visibility from jobsite to payment.
          </p>
        </div>

        <div className="rounded-xl border border-gray-200 p-10">
          <div className="flex items-center justify-between">
            <h3 className={`${PlusJakartaSans.className} text-[#1A1E46] font-extrabold text-[25px] mb-6`}>
              Your Current Situation
            </h3>
            <h3 className={`${PlusJakartaSans.className} text-[#1A1E46] font-extrabold text-[30px] mb-6`}>
              Your Current Situation
            </h3>
          </div>
          <div className="grid lg:grid-cols-3 gap-10">

            {/* LEFT */}
            <div className="lg:col-span-2 border border-gray-200 rounded-xl h-full p-8">

              {/* Slider */}
              <Slider
                label="Number of floggers"
                value={loggers}
                max={100}
                onChange={setLoggers}
              />

              <Slider
                label="Hours scheduling/week"
                value={hours}
                max={40}
                onChange={setHours}
              />

              <Slider
                label="Avg hourly rate"
                value={rate}
                max={50}
                prefix=""
                onChange={setRate}
              />

              {/* Bottom */}
              <div className="mt-10 flex flex-col md:flex-row items-center justify-between gap-10">
                {/* Donut */}
                <div className="relative w-60 h-60 xl:w-80 xl:h-80">
                  <div
                    className="absolute inset-0 rounded-full"
                    style={{
                      background: `conic-gradient(#EE7200 0deg 220deg, #305EFF 220deg 360deg)`,
                    }}
                  />
                  <div className="absolute inset-6 xl:inset-10 bg-white rounded-full flex flex-col items-center justify-center text-center">
                    <span className={`${urbanist.className} text-[21.15px] font-medium text-[#737373]`}>CrewPather</span>
                    <span className={`${urbanist.className} text-[30px] xl:text-[40px] font-bold text-[#0A0A0A]`}>
                      ${crewPatherCost}/mo
                    </span>
                  </div>
                </div>

                {/* Values */}
                <div className="space-y-6">
                  <ValueCard
                    value={`$${crewPatherCost}/mo`}
                    label="Crew Pather"
                  />
                  <div className="text-center text-blue-600 text-2xl">↓</div>
                  <ValueCard
                    value={`$${moneySaved - crewPatherCost}/mo`}
                    label="You Keep"
                  />
                </div>
              </div>
            </div>

            {/* RIGHT */}
            <div className="space-y-6">
              <SavingsCard
                value={Math.round(hoursSaved)}
                suffix="Hours per week"
                label="TIME"
              />
              <SavingsCard
                value={`$${moneySaved.toLocaleString()}`}
                suffix="Saved per month"
                label="MONEY"
              />
              <SavingsCard
                value={`${roi}X`}
                suffix="ROI from investment"
                label="RETURN"
              />

              <button className={`${poppins.className} w-full bg-[#EE7200] hover:bg-orange-600 text-white rounded-full py-3 font-bold text-[18px]`}>
                BOOK A DEMO
              </button>

              <p className={`${poppins.className} text-center font-semibold text-[18px] text-[#909193]`}>
                14-DAY FREE TRIAL UNLOCKS AFTER DEMO
              </p>
              <p className={`${manrope.className} text-center text-[18px] text-[#909193] font-medium`}>
                No credit card required *
              </p>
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
  max,
  prefix = "",
  onChange,
}: any) {
  return (
    <div className="mb-6">
      <div className={`${urbanist.className} flex justify-between mb-2 text-[20px] font-semibold text-[#44475B]`}>
        <span>{label}</span>
        <span className="bg-orange-50 text-[#EE7200] px-2 py-0.5 rounded">
          {prefix}
          {value}
        </span>
      </div>
      <input
  type="range"
  min={0}
  max={max}
  value={value}
  onChange={(e) => onChange(Number(e.target.value))}
  className="roi-slider w-full"
  style={{
    background: `linear-gradient(
      to right,
      #EE7200 ${(value / max) * 100}%,
      #EDEDED ${(value / max) * 100}%
    )`,
  }}
/>
    </div>
  );
}

function SavingsCard({ value, suffix, label }: any) {
  return (
    <div className="bg-[#0000A0] rounded-xl text-white text-center py-10">
      <div className={`${PlusJakartaSans.className} text-[60px] xl:text-[70px] font-bold`}>{value}</div>
      <div className={`${PlusJakartaSans.className} text-[18px] xl:text-[23px] font-medium mt-2`}>{suffix}</div>
      <div className={`${PlusJakartaSans.className} text-[18px] xl:text-[23px] font-bold mt-4 tracking-widest`}>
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