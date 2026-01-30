"use client";

import React, { useState } from "react";
import Image from "next/image";
import { FiMenu, FiX } from "react-icons/fi";
import logo from "../../../public/Image/logo.png";
import { poppins } from "@/src/utils/fonts";
import { usePathname } from "next/navigation";
import Link from "next/link";

const navItems = [
  { label: "Home", href: "/" },
  { label: "How It Works", href: "/how-it-works" },
  { label: "Pricing", href: "/pricing" },
];

const Header = () => {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <>
      <header className="w-full bg-[#0000A0] py-8 px-6">
        <div className="max-w-[1400px] mx-auto bg-white rounded-full h-[50px] md:h-[64px] flex items-center justify-between px-6 shadow-sm">

          {/* Left */}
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

            {/* Desktop Navigation */}
            <nav className="hidden sm:flex items-center gap-4 lg:gap-8">
              {navItems?.map((item) => {
                const isActive = pathname === item.href;

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`${poppins.className}
          text-[12px] lg:text-[16px] font-medium cursor-pointer
          ${isActive ? "text-[#EE7200]" : "text-[#6C6A72] hover:text-orange-500"}
        `}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* Right */}
          <div className="flex items-center gap-5">
            <span className="text-[14px] lg:text-[16px] text-[#0C017B] font-medium cursor-pointer">
              Log in
            </span>

            <Link href="/subscription">
              <button
                className={`${poppins.className} hidden sm:flex items-center gap-2 cursor-pointer
                bg-[#EE7200] text-white 
                text-[10px] sm:text-[14px] lg:text-[18px] 
                font-bold px-2 py-1 sm:px-5 sm:py-2 rounded-full`}
              >
                BOOK A DEMO
              </button>
            </Link>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setOpen(true)}
              className="sm:hidden text-[#02005A] text-2xl"
            >
              <FiMenu />
            </button>
          </div>
        </div>
      </header>

      {/* Overlay */}
      {open && (
        <div
          onClick={() => setOpen(false)}
          className="fixed inset-0 bg-black/40 z-40"
        />
      )}

      {/* Side Drawer */}
      <div
        className={`fixed top-0 right-0 h-full w-[280px] bg-white z-50 transform transition-transform duration-300 ${open ? "translate-x-0" : "translate-x-full"
          }`}
      >
        <div className="flex items-center justify-end p-5 border-b">
          <button
            onClick={() => setOpen(false)}
            className="text-2xl text-gray-600"
          >
            <FiX />
          </button>
        </div>

        <nav className="flex flex-col gap-6 p-6">
          {navItems?.map((item) => {
            const isActive = pathname === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={`${poppins.className}
          text-[16px] font-medium cursor-pointer
          ${isActive ? "text-[#EE7200]" : "text-[#02005A]"}
        `}
              >
                {item.label}
              </Link>
            );
          })}

          <span className="text-[#02005A] font-medium">Log in</span>

          <button className="mt-4 bg-[#EE7200] text-white font-bold py-3 rounded-full">
            BOOK A DEMO
          </button>
        </nav>
      </div>
    </>
  );
};

export default Header;