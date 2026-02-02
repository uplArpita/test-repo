"use client";

import { manrope, PlusJakartaSans } from "@/src/utils/fonts";
import Image from "next/image";
import {
  FiDollarSign,
  FiLock,
  FiPhoneCall,
  FiMessageCircle,
} from "react-icons/fi";
import arrow from "../../../public/Image/arrow.png";
import { motion, Variants } from "framer-motion";

/* ---------------- ANIMATION VARIANTS ---------------- */

const container: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const fadeUp: Variants = {
  hidden: {
    opacity: 0,
    y: 30,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
    },
  },
};

export default function WhyFoundPricing() {
  const items = [
    {
      icon: <FiDollarSign size={25} />,
      title: "50% off",
      desc: "50% off — $249/mo instead of $499/mo",
    },
    {
      icon: <FiLock size={25} />,
      title: "Price Lock",
      desc: "Price locked for 12 months (won’t change on you)",
    },
    {
      icon: <FiPhoneCall size={25} />,
      title: "Founder Access",
      desc: "Direct access to founders (call us anytime)",
    },
    {
      icon: <FiMessageCircle size={25} />,
      title: "Feedback",
      desc: "Your feedback shapes what we build next",
    },
  ];

  return (
    <section className="w-full bg-white py-16 px-6">
      <motion.div
        className="mx-auto max-w-[1400px]"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={container}
      >
        {/* Heading */}
        <motion.h2
          variants={fadeUp}
          className={`${PlusJakartaSans.className} text-[25px] sm:text-[30px] md:text-[35px] xl:text-[45px] font-extrabold text-[#2F1C6A]`}
        >
          Why "Founding Customer" Pricing?
        </motion.h2>

        <motion.p
          variants={fadeUp}
          className={`${manrope.className} mt-3 max-w-[500px] text-[14px] sm:text-[16px] md:text-[18px] font-medium text-[#909193]`}
        >
          We're launching CrewPather and looking for our first 20 customers
          who want to shape the product with us.
        </motion.p>

        {/* Steps */}
        <motion.div
          variants={container}
          className="mt-14 flex flex-wrap items-center justify-center md:justify-start gap-5 sm:gap-20 xl:flex-nowrap"
        >
          {items.map((item, idx) => (
            <motion.div
              key={idx}
              variants={fadeUp}
              className="flex items-center"
            >
              {/* Card */}
              <div className="flex w-[180px] xl:w-[220px] flex-col items-center sm:items-start text-center md:text-start">
                <div className="flex h-16 w-16 xl:h-20 xl:w-20 items-center justify-center rounded-full bg-[#0060FF] text-white">
                  {item.icon}
                </div>

                <h4
                  className={`${PlusJakartaSans.className} mt-4 text-[20px] xl:text-[26px] font-bold text-[#1A1E46]`}
                >
                  {item.title}
                </h4>

                <p
                  className={`${manrope.className} mt-2 text-[14px] xl:text-[16px] font-medium text-[#909193] leading-relaxed max-w-[150px] xl:max-w-[200px]`}
                >
                  {item.desc}
                </p>
              </div>

              {/* Arrow */}
              {idx !== items.length - 1 && (
                <motion.div
                  variants={fadeUp}
                  className="hidden sm:flex justify-center items-center"
                >
                  <Image
                    src={arrow}
                    alt="Arrow"
                    width={50}
                    height={50}
                    className="my-2 rotate-[-90deg]"
                  />
                </motion.div>
              )}
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
