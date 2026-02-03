"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { FiMenu, FiX } from "react-icons/fi";
import logo from "../../../public/Image/logo.png";
import { poppins } from "@/src/utils/fonts";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { motion, AnimatePresence, type Variants } from "framer-motion";

/* ---------------- NAV ITEMS ---------------- */
const navItems = [
  { label: "Home", href: "/" },
  { label: "How It Works", href: "/how-it-works" },
  { label: "Pricing", href: "/pricing" },
];

/* ---------------- ANIMATIONS ---------------- */
const headerBarVariants: Variants = {
  hidden: { opacity: 0, y: -16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 },
  },
};

const navContainer: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};

const navItem: Variants = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0 },
};

const overlayVariants: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
};

const drawerVariants: Variants = {
  hidden: { x: "100%" },
  visible: {
    x: 0,
    transition: {
      duration: 0.3,
      ease: [0.4, 0, 0.2, 1],
    },
  },
  exit: {
    x: "100%",
    transition: { duration: 0.2 },
  },
};

/* ---------------- COMPONENT ---------------- */
const Header = () => {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  /* 🔥 CLOSE DRAWER ON ROUTE CHANGE */
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <>
      {/* BLUE BACKGROUND */}
      <header className="w-full bg-[#0000A0] py-8 px-6">
        {/* WHITE HEADER BAR */}
        <motion.div
          variants={headerBarVariants}
          initial="hidden"
          animate="visible"
          className="
            fixed top-8 left-6 right-6
            max-w-[1400px] mx-auto
            bg-white rounded-full
            h-[35px] sm:h-[50px] md:h-[64px]
            flex items-center justify-between
            px-6 shadow-sm
            z-[100]
          "
        >
          {/* LEFT */}
          <div className="flex items-center justify-between gap-6 lg:gap-12">
            <div className="flex items-center h-[100px] lg:h-[200px] w-[100px] lg:w-[200px]">
              <Link href="/" aria-label="CrewPather Home">
                <Image
                  src={logo}
                  alt="CrewPather"
                  width={200}
                  height={200}
                  className="object-contain cursor-pointer"
                  priority
                />
              </Link>
            </div>

            {/* DESKTOP NAV */}
            <motion.nav
              variants={navContainer}
              initial="hidden"
              animate="visible"
              className="hidden sm:flex items-center gap-4 lg:gap-8"
            >
              {navItems.map((item) => {
                const isActive = pathname === item.href;

                return (
                  <motion.div key={item.href} variants={navItem}>
                    <Link
                      href={item.href}
                      className={`${poppins.className}
                        text-[12px] lg:text-[16px] font-medium cursor-pointer
                        ${isActive
                          ? "text-[#EE7200]"
                          : "text-[#6C6A72] hover:text-orange-500"
                        }
                      `}
                    >
                      {item.label}
                    </Link>
                  </motion.div>
                );
              })}
            </motion.nav>
          </div>

          {/* RIGHT */}
          <div className="flex items-center gap-5">
            <span className={`${poppins.className} hidden sm:block text-[14px] lg:text-[16px] text-[#0C017B] font-medium cursor-pointer`}>
              Log in
            </span>

            <Link href="/subscription">
              <button
                className={`${poppins.className} hidden sm:flex items-center gap-2 cursor-pointer
                  bg-[#EE7200] text-white hover:bg-orange-600 transition
                  text-[10px] sm:text-[14px] lg:text-[18px] 
                  font-bold px-2 py-1 sm:px-5 sm:py-2 rounded-full`}
              >
                BOOK A DEMO
              </button>
            </Link>

            {/* MOBILE MENU */}
            <button
              onClick={() => setOpen(true)}
              className="sm:hidden text-[#02005A] text-2xl"
            >
              <FiMenu />
            </button>
          </div>
        </motion.div>
      </header>

      {/* OVERLAY */}
      <AnimatePresence>
        {open && (
          <motion.div
            onClick={() => setOpen(false)}
            variants={overlayVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
            className="fixed inset-0 bg-black/40 z-40"
          />
        )}
      </AnimatePresence>

      {/* DRAWER */}
      <AnimatePresence>
        {open && (
          <motion.div
            variants={drawerVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="fixed top-0 right-0 h-full w-[280px] bg-white z-[100]"
          >
            <div className="flex items-center justify-end p-5 border-b border-gray-300">
              <button
                onClick={() => setOpen(false)}
                className="text-2xl text-gray-600 px-4"
              >
                <FiX />
              </button>
            </div>

            <motion.nav
              variants={navContainer}
              initial="hidden"
              animate="visible"
              className="flex flex-col gap-6 p-6"
            >
              {navItems.map((item) => {
                const isActive = pathname === item.href;

                return (
                  <motion.div key={item.href} variants={navItem}>
                    <Link
                      href={item.href}
                      className={`${poppins.className}
                        text-[16px] font-medium cursor-pointer
                        ${isActive
                          ? "text-[#EE7200]"
                          : "text-[#02005A]"
                        }
                      `}
                    >
                      {item.label}
                    </Link>
                  </motion.div>
                );
              })}
              <span className={`${poppins.className} text-[16px] text-[#0C017B] font-medium cursor-pointer`}>
              Log in
            </span>

              <div className="flex items-center justify-center">
                <Link href="/subscription">
                  <motion.button
                    variants={navItem}
                    className="mt-4 bg-[#EE7200] hover:bg-orange-600 transition cursor-pointer text-white text-[10px] sm:text-[14px] lg:text-[18px] font-bold px-5 py-3 rounded-full"
                  >
                    BOOK A DEMO
                  </motion.button>
                </Link>
              </div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;
