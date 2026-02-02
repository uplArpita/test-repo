"use client";

import { manrope, PlusJakartaSans } from "@/src/utils/fonts";
import { useState } from "react";
import { FiChevronDown } from "react-icons/fi";
import { motion, AnimatePresence } from "framer-motion";

export const faqs = [
  {
    question: "How does the 14-day trial work?",
    answer:
      "You get full access to everything — dashboard, mobile apps, all features. No credit card needed to start. Try it risk-free and see how it works for you. If it’s not for you after 14 days, just don’t continue. No charges. No awkward cancellation call.",
  },
  { question: "Can I cancel anytime?", answer: "Yes, you can cancel anytime from your account settings." },
  { question: "What happens after the 12-month founding rate?", answer: "After 12 months, standard pricing applies." },
  { question: "What’s the user limit?", answer: "There is no hard user limit on the platform." },
  { question: "Is annual billing available?", answer: "Yes, we offer discounted annual billing plans." },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="relative w-full overflow-hidden pt-52">
      <div className="-mt-[505px] xl:-mt-[666px]">
        <div
          className="relative w-full bg-[#F4F9FF] xl:min-h-[595px] min-h-[510px]"
          style={{
            clipPath: "polygon(20% 62%, 95% 78%, 100% 77%, 0 100%, 0 93%)",
          }}
        />
      </div>

      {/* Slant */}
      <div
        className="absolute -bottom-1 left-0 right-0 top-0 bg-[#0000A0]"
        style={{
          clipPath: "polygon(0 18%, 100% 0, 100% 100%, 0 100%)",
        }}
      />

      {/* CONTENT */}
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        viewport={{ once: true }}
        className="relative z-10 mx-auto max-w-[1400px] grid grid-cols-1 lg:grid-cols-2 gap-16 px-6 items-start"
      >
        {/* LEFT */}
        <div className="w-full sm:w-[500px]">
          <h2 className={`${PlusJakartaSans.className} text-white text-[25px] sm:text-[35px] md:text-[45px] leading-tight font-extrabold`}>
            Frequently Asked Questions
          </h2>
          <p className={`${manrope.className} mt-4 text-[#E2ECFF] text-[14px] sm:text-[16px] md:text-[18px] font-medium max-w-md`}>
            Explore our FAQ section to find answers about Corporate Cards Program
          </p>
        </div>

        {/* RIGHT */}
        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = index === openIndex;

            return (
              <motion.div
                key={index}
                layout
                className="overflow-hidden bg-[#00008A]"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? -1 : index)}
                  className="w-full flex items-center justify-between px-6 py-5 text-left"
                >
                  <span className={`${PlusJakartaSans.className} text-white text-[16px] sm:text-[18px] md:text-[20px] font-semibold`}>
                    {faq.question}
                  </span>

                  <motion.div
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.25 }}
                  >
                    <FiChevronDown className="text-white text-xl" />
                  </motion.div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="content"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                      className="px-6 pb-6 bg-[#0000A0]"
                    >
                      <p className={`${PlusJakartaSans.className} text-[#E2ECFF] font-medium text-[16px] sm:text-[18px] md:text-[18px] leading-relaxed`}>
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
}
