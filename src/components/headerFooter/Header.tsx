import React from "react";
import Image from "next/image";
import { FiArrowRight } from "react-icons/fi";
import logo from "../../../public/Image/logo.png"
import { poppins } from "@/src/utils/fonts";

const Header = () => {
  return (
    <header className="w-full bg-[#02005A] py-3 px-6">
      {/* Navbar Container */}
      <div className="max-w-[1400px] mx-auto bg-white rounded-full h-[50px] sm:h-[64px] flex items-center justify-between px-6 shadow-sm">

        <div className="flex items-center justify-between gap-6 lg:gap-12">
          {/* Left - Logo */}
          <div className="flex items-center h-[100px] lg:h-[200px] w-[100px] lg:w-[200px]">
            <Image
              src={logo}
              alt="CrewPather"
              width={200}
              height={200}
              className="object-contain"
            />
          </div>

          {/* Center - Navigation */}
          <nav className="hidden sm:flex items-center gap-4 lg:gap-8 text-sm font-medium">
            <span className={`${poppins.className} text-[#6C6A72] text-[12px] lg:text-[16px] font-medium cursor-pointer hover:text-orange-500`}>Home</span>
            <span className={`${poppins.className} text-[#6C6A72] text-[12px] lg:text-[16px] font-medium cursor-pointer hover:text-orange-500`}>
              How It Works
            </span>
            <span className={`${poppins.className} text-[#6C6A72] text-[12px] lg:text-[16px] font-medium cursor-pointer hover:text-orange-500`}>
              Pricing
            </span>
          </nav>
        </div>

        {/* Right - Actions */}
        <div className="flex items-center gap-5">
          <span className="text-[14px] lg:text-[16px] text-[#0C017B] font-medium cursor-pointer">
            Log in
          </span>

          <button className={`${poppins.className} flex items-center gap-2 bg-[#EE7200] text-white text-[10px] sm:text-[14px] lg:text-[18px] font-bold px-5 py-2 rounded-full hover:opacity-90 transition`}>
            BOOK A DEMO
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
