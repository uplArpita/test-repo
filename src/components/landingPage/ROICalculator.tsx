"use client";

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
      <div className="max-w-[1200px] mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-semibold text-gray-900">
            ROI calculator
          </h2>
          <p className="text-gray-500 mt-2 max-w-xl mx-auto">
            Assign units your crews, compliance, and cash flow in one platform,
            giving you full visibility from jobsite to payment.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-10">
          {/* LEFT */}
          <div className="lg:col-span-2 border rounded-xl p-8">
            <h3 className="font-semibold text-lg mb-6">
              Your Current Situation
            </h3>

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
              prefix="$"
              onChange={setRate}
            />

            {/* Bottom */}
            <div className="mt-10 flex flex-col md:flex-row items-center gap-10">
              {/* Donut */}
              <div className="relative w-44 h-44">
                <div
                  className="absolute inset-0 rounded-full"
                  style={{
                    background: `conic-gradient(#2563eb 0deg 220deg, #f97316 220deg 360deg)`,
                  }}
                />
                <div className="absolute inset-5 bg-white rounded-full flex flex-col items-center justify-center text-center">
                  <span className="text-sm text-gray-500">CrewPather</span>
                  <span className="text-xl font-semibold">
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

            <button className="w-full bg-orange-500 hover:bg-orange-600 text-white rounded-full py-3 font-semibold">
              BOOK A DEMO
            </button>

            <p className="text-center text-xs text-gray-500">
              14-DAY FREE TRIAL UNLOCKS AFTER DEMO
            </p>
            <p className="text-center text-xs text-gray-400">
              No credit card required *
            </p>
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
      <div className="flex justify-between mb-2 text-sm">
        <span>{label}</span>
        <span className="bg-orange-50 text-orange-600 px-2 py-0.5 rounded">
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
        className="w-full accent-orange-500"
      />
    </div>
  );
}

function SavingsCard({ value, suffix, label }: any) {
  return (
    <div className="bg-blue-900 rounded-xl text-white text-center py-10">
      <div className="text-4xl font-bold">{value}</div>
      <div className="text-sm mt-2">{suffix}</div>
      <div className="text-xs opacity-70 mt-4 tracking-widest">
        {label}
      </div>
    </div>
  );
}

function ValueCard({ value, label }: any) {
  return (
    <div className="border rounded-lg px-6 py-4 text-center">
      <div className="text-blue-600 font-semibold">{value}</div>
      <div className="text-xs text-gray-500">{label}</div>
    </div>
  );
}