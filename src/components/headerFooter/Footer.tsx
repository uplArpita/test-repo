import Image from "next/image";
import Link from "next/link";
import { FiLinkedin, FiInstagram, FiTwitter } from "react-icons/fi";
import logo from "../../../public/Image/logo.png"; 
import { PlusJakartaSans } from "@/src/utils/fonts";
import { RiLinkedinFill } from "react-icons/ri";
import { FaTwitter } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="w-full px-6 pt-20 lg:pt-10 pb-8">
      <div className="mx-auto max-w-[1400px]">
        {/* Top Section */}
        <div className="
          grid
          grid-cols-1
          gap-10
          sm:grid-cols-2
          lg:grid-cols-[1.4fr_1fr_1fr_1fr_1fr]
        ">
          {/* Left Content */}
          <div>
            <Image
              src={logo}
              alt="CrewPather"
              className="mb-4"
              priority
            />
            <p className={`${PlusJakartaSans.className} max-w-sm text-[16px] text-[#303030] font-normal leading-relaxed`}>
              Workforce management built specifically for traffic control
              companies. Guiding crews, simplifying operations.
            </p>
          </div>

          {/* Company */}
          <div>
            <h4 className={`${PlusJakartaSans.className} mb-4 text-[20px] font-bold text-[#303030]`}>
              Company
            </h4>
            <ul className={`${PlusJakartaSans.className} space-y-3 text-[16px] font-normal text-[#303030]`}>
              <li><Link href="#">Home</Link></li>
              <li><Link href="#">How it works</Link></li>
              <li><Link href="#">Pricing</Link></li>
            </ul>
          </div>

          {/* Company (second column like screenshot) */}
          <div>
            <h4 className={`${PlusJakartaSans.className} mb-4 text-[20px] font-bold text-[#303030]`}>
              Company
            </h4>
            <ul className={`${PlusJakartaSans.className} space-y-3 text-[16px] font-normal text-[#303030]`}>
              <li><Link href="#">ROI calculator</Link></li>
              <li><Link href="#">Book a Demo</Link></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className={`${PlusJakartaSans.className} mb-4 text-[20px] font-bold text-[#303030]`}>
              Legal
            </h4>
            <ul className={`${PlusJakartaSans.className} space-y-3 text-[16px] font-normal text-[#303030]`}>
              <li><Link href="#">Privacy Policy</Link></li>
              <li><Link href="#">Terms of Service</Link></li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className={`${PlusJakartaSans.className} mb-4 text-[20px] font-bold text-[#303030]`}>
              Social
            </h4>
            <div className="flex items-center gap-4 text-[#0000A0]">
              <Link href="#"><RiLinkedinFill size={18} /></Link>
              <Link href="#"><FiInstagram size={18} /></Link>
              <Link href="#"><FaTwitter size={18} /></Link>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="my-10 h-px w-full bg-gray-200" />

        {/* Bottom */}
        <p className={`${PlusJakartaSans.className} text-start text-[16px] font-medium text-[#303030]`}>
          © 2025 CrewPather. All rights reserved.
        </p>
      </div>
    </footer>
  );
}