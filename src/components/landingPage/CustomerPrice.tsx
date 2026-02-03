"use client";

import { manrope, PlusJakartaSans, poppins } from "@/src/utils/fonts";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { motion } from "framer-motion";

const PRICING = {
  monthly: {
    price: "249",
    period: "Per Month",
    regular: "$499/mo",
    badge: "Save $50",
  },
  annual: {
    price: "2,490",
    period: "Per Year",
    regular: "$4,990/yr",
    badge: "2 months free · Save $498",
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
};

const CustomerPrice = () => {
  const [billing, setBilling] = useState<"monthly" | "annual">("annual");
  const pathname = usePathname();

  const isPricingPage = pathname === "/pricing";
  const textColor = isPricingPage ? "text-white" : "text-[#909193]";

  return (
    <motion.section
      className="w-full py-6 sm:py-16"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={fadeUp}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <div className="max-w-[1200px] mx-auto px-4">

        {/* Heading */}
        <motion.div
          className="text-center max-w-5xl mx-auto"
          variants={fadeUp}
          transition={{ duration: 0.6 }}
        >
          <h2
            className={`
              ${PlusJakartaSans.className}
              text-[25px] sm:text-[35px] md:text-[45px] font-extrabold
              ${isPricingPage ? "text-white" : "text-[#1A1E46]"}
            `}
          >
            Founding Customer Pricing <span>(50% Off)</span>
          </h2>

          <p className={`${manrope.className} mt-4 text-[14px] md:text-[16px] lg:text-[18px] font-medium ${textColor}`}>
            Be one of the first 20 companies to shape CrewPartner — and lock in lifetime savings.
          </p>
          <p className={`${manrope.className} mt-2 text-[14px] md:text-[16px] lg:text-[18px] font-medium ${textColor}`}>
            Simple flat pricing. No per-user fees. No hidden charges.
          </p>

          {/* Toggle */}
          <div className="mt-6 inline-flex bg-gray-100 rounded-full p-1">
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={() => setBilling("monthly")}
              className={`${poppins.className} px-5 py-2 text-[12px] md:text-[14px] lg:text-[16px] font-semibold rounded-full transition cursor-pointer ${billing === "monthly"
                  ? "bg-[#0000A0] text-white"
                  : "text-gray-500"
                }`}
            >
              Monthly
            </motion.button>

            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={() => setBilling("annual")}
              className={`px-5 py-2 text-[12px] md:text-[14px] lg:text-[16px] rounded-full transition cursor-pointer ${billing === "annual"
                  ? "bg-[#0000A0] text-white"
                  : "text-gray-500"
                }`}
            >
              Annual
            </motion.button>
          </div>
        </motion.div>

        {/* Card */}
        <div className="mt-12 flex justify-center">
          <motion.div
            className="relative w-full max-w-[900px] bg-white rounded-2xl shadow-lg border border-gray-200 grid md:grid-cols-2 overflow-hidden"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >

            {/* Ribbon */}
            <div className="absolute top-0 right-0">
              <div className="w-32 h-32 overflow-hidden">
                <div className="absolute top-4 right-[-45px] rotate-45 bg-[#305EFF] text-white text-xs font-semibold px-10 py-1">
                  50% OFF
                </div>
              </div>
            </div>

            {/* Left */}
            <motion.div
              className="p-8 md:p-10"
              initial={{ x: -40, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <h3 className={`${PlusJakartaSans.className} text-[16px] sm:text-[18px] md:text-[20px] lg:text-[26px] font-semibold text-[#0C0435] flex items-center justify-center`}>
                Founding Customer Rate
              </h3>

              <div className="mt-4 flex items-center justify-center gap-2">
                <span className={`${PlusJakartaSans.className} relative inline-flex text-[#0C0435]`}>
                  <span className="absolute -top-2 left-0 text-[16px] sm:text-[18px] md:text-[20px] lg:text-[24px] font-extrabold">$</span>
                  <motion.span
                    key={billing}
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.3 }}
                    className="pl-4 text-[35px] sm:text-[45px] md:text-[55px] lg:text-[65px] font-extrabold leading-none"
                  >
                    {PRICING[billing].price}
                  </motion.span>
                </span>
                <span className={`${PlusJakartaSans.className} text-[16px] sm:text-[18px] md:text-[20px] lg:text-[24px] mt-3 lg:mt-6 font-bold text-[#2F1C6A] mb-1`}>
                  {PRICING[billing].period}
                </span>
              </div>

              <p className={`${PlusJakartaSans.className} mt-2 text-[14px] sm:text-[16px] md:text-[18px] lg:text-[20px]  font-bold text-[#0C0435] text-center`}>
                Regular price <br />
                <span className="line-through">{PRICING[billing].regular}</span>
              </p>

              <div className="flex items-center justify-center">
                <div className={`${PlusJakartaSans.className} w-full sm:w-[50%] md:w-full mt-3 px-4 py-1 text-[14px] sm:text-[16px] md:text-[18px] lg:text-[20px] font-semibold bg-green-100 text-[#00C871] rounded-full text-center`}>
                  {PRICING[billing].badge}
                </div>
              </div>

              <div className="flex items-center justify-center">
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className={`${poppins.className} mt-6 w-[50%] md:w-full bg-[#EE7200] hover:bg-orange-600 cursor-pointer transition whitespace-nowrap text-white text-[12px] sm:text-[14px] md:text-[16px] lg:text-[18px]  font-bold py-3 rounded-full`}
                >
                  BOOK A DEMO
                </motion.button>
              </div>

              <p className="mt-3 text-[12px] sm:text-[14px] md:text-[16px] lg:text-[18px] text-[#565656] text-center">
                14-day free trial unlocks after demo <br /> no credit card.
              </p>
            </motion.div>

            {/* Right */}
            <motion.div
              className="p-8 md:p-10 border-gray-200 border-t md:border-t-0 md:border-l"
              initial={{ x: 40, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <h4 className={`${PlusJakartaSans.className} font-bold text-[16px] md:text-[18px] lg:text-[20px] text-[#0C0435]`}>
                What’s Included:
              </h4>

              <ul className={`${manrope.className} mt-4 space-y-3 text-[14px] md:text-[16px] lg:text-[18px] font-medium text-[#565656]`}>
                {[
                  "Unlimited flaggers (no per-user fees)",
                  "Web + Mobile apps",
                  "GPS check-in/out",
                  "Offline mode (works anywhere)",
                  "Timesheets, logs, expenses",
                  "Price locked for 12 months",
                ].map((item, i) => (
                  <li key={i} className="flex gap-3">
                    <span className="text-black">✓</span>
                    {item}
                  </li>
                ))}
              </ul>

              <button className={`${poppins.className} mt-4 text-[12px] md:text-[15px] lg:text-[17px] text-[#305EFF] font-extrabold`}>
                SEE FULL PRICING
              </button>

              {/* Progress */}
              <div className="mt-6">
                <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: "40%" }}
                    transition={{ duration: 0.8 }}
                    className="h-full bg-[#EE7200] rounded-full"
                  />
                </div>
                <p className={`${manrope.className} mt-2 text-[14px] md:text-[16px] lg:text-[18px] text-[#565656] font-medium`}>
                  <span className="text-[#EE7200] font-bold">8 of 20</span>{" "}
                  founding customer spots filled
                </p>
              </div>
            </motion.div>

          </motion.div>
        </div>
      </div>
    </motion.section>
  );
};

export default CustomerPrice;
