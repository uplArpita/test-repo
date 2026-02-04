"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, type Variants } from "framer-motion";
import { FiInstagram } from "react-icons/fi";
import { RiLinkedinFill } from "react-icons/ri";
import { FaTwitter } from "react-icons/fa";
import logo from "../../../public/Image/logo.png";
import { PlusJakartaSans } from "@/src/utils/fonts";
import { usePathname } from "next/navigation";

/* ---------------- ANIMATION VARIANTS ---------------- */
const container: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const item: Variants = {
  hidden: {
    opacity: 0,
    y: 20,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.25, 0.1, 0.25, 1], // easeOut (TS safe)
    },
  },
};

export default function Footer() {
  const pathname = usePathname();

  return (
    <motion.footer
      className={`w-full px-6 md:pt-20 lg:pt-10 pb-8 z-50 ${pathname === "/subscription" ? "mt-64" : ""
        }`}
      variants={container}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
    >
      <div className="mx-auto max-w-[1400px]">

        {/* Top Section */}
        <motion.div
          variants={container}
          className="
            grid
            grid-cols-1
            gap-10
            sm:grid-cols-2
            lg:grid-cols-[1.4fr_1fr_1fr_1fr_1fr]
          "
        >
          {/* Left Content */}
          <motion.div variants={item}>
            <div className="w-[200px]">
              <Image
                src={logo}
                alt="CrewPather"
                className="mb-4"
                priority
              />
            </div>
            <p
              className={`${PlusJakartaSans.className} max-w-sm text-[16px] text-[#303030] font-normal leading-relaxed`}
            >
              Workforce management built specifically for traffic control
              companies. Guiding crews, simplifying operations.
            </p>
          </motion.div>

          {/* Company */}
          <motion.div variants={item}>
            <h4 className={`${PlusJakartaSans.className} mb-4 text-[20px] font-bold text-[#303030]`}>
              Company
            </h4>
            <ul className={`${PlusJakartaSans.className} space-y-3 text-[16px] font-normal text-[#303030]`}>
              <li><Link href="/" className="transition-colors duration-200 hover:text-[#0000A0]">Home</Link></li>
              <li><Link href="/how-it-works" className="transition-colors duration-200 hover:text-[#0000A0]">How it works</Link></li>
              <li><Link href="/pricing" className="transition-colors duration-200 hover:text-[#0000A0]">Pricing</Link></li>
            </ul>
          </motion.div>

          {/* Company Second Column */}
          <motion.div variants={item}>
            <h4 className={`${PlusJakartaSans.className} mb-4 text-[20px] font-bold text-[#303030]`}>
              Company
            </h4>
            <ul
              className={`${PlusJakartaSans.className} space-y-3 text-[16px] font-normal text-[#303030]`}
            >
              <li>
                <Link
                  href="/#roi-calculator"
                  className="transition-colors duration-200 hover:text-[#0000A0]"
                >
                  ROI calculator
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="transition-colors duration-200 hover:text-[#0000A0]"
                >
                  Book a Demo
                </Link>
              </li>
            </ul>

          </motion.div>

          {/* Legal */}
          <motion.div variants={item}>
            <h4 className={`${PlusJakartaSans.className} mb-4 text-[20px] font-bold text-[#303030]`}>
              Legal
            </h4>
            <ul className={`${PlusJakartaSans.className} space-y-3 text-[16px] font-normal text-[#303030]`}>
              <li><Link href="#" className="transition-colors duration-200 hover:text-[#0000A0]">Privacy Policy</Link></li>
              <li><Link href="#" className="transition-colors duration-200 hover:text-[#0000A0]">Terms of Service</Link></li>
            </ul>
          </motion.div>

          {/* Social */}
          <motion.div variants={item}>
            <h4 className={`${PlusJakartaSans.className} mb-4 text-[20px] font-bold text-[#303030]`}>
              Social
            </h4>
            <div className="flex items-center gap-4 text-[#0000A0]">
              <motion.div whileHover={{ scale: 1.1 }}>
                <Link href="#"><RiLinkedinFill size={18} /></Link>
              </motion.div>
              <motion.div whileHover={{ scale: 1.1 }}>
                <Link href="#"><FiInstagram size={18} /></Link>
              </motion.div>
              <motion.div whileHover={{ scale: 1.1 }}>
                <Link href="#"><FaTwitter size={18} /></Link>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>

        {/* Divider */}
        <motion.div
          variants={item}
          className="my-10 h-px w-full bg-gray-200"
        />

        {/* Bottom */}
        <motion.p
          variants={item}
          className={`${PlusJakartaSans.className} text-start text-[16px] font-medium text-[#303030]`}
        >
          © 2025 CrewPather. All rights reserved.
        </motion.p>
      </div>
    </motion.footer>
  );
}
