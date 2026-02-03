"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import partyhat from "../../../public/Image/partyhat.png";
import { manrope, PlusJakartaSans, poppins } from "@/src/utils/fonts";
import profile from "../../../public/Image/profile.png";
import Link from "next/link";

export default function SubscriptionPopUp() {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 40 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="relative z-10 w-full max-w-[760px] bg-white rounded-2xl shadow-xl px-6 lg:px-12 py-8 mb-72 text-center -mt-[100px]"
        >
            {/* Confetti icon */}
            <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2, duration: 0.4, ease: "easeOut" }}
                className="flex justify-center mb-4"
            >
                <Image
                    src={partyhat}
                    alt="Arrow"
                    width={200}
                    height={200}
                    className="my-2"
                />
            </motion.div>

            {/* Heading */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35, duration: 0.5 }}
                className="flex flex-col items-center justify-center"
            >
                <h2 className={`${PlusJakartaSans.className} text-[25px] sm:text-[35px] md:text-[45px] font-extrabold text-[#1D0D4D]`}>
                    Awesome, You’re in!
                </h2>

                <p className=" tex-[14px] tsm:text-[16px] md:text-[18px] font-medium text-[#909193] mt-2 w-[200px] md:w-[400px]">
                    We’re excited to show you CrewPather.
                    This might just be the last scheduling headache you’ll ever have.
                </p>
            </motion.div>

            {/* Purple info box */}
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.55, duration: 0.5 }}
                className="relative mt-6 bg-[#7B4CE2] rounded-4xl p-4 sm:p-6 md:p-12 text-white"
            >
                {/* MOBILE / SM */}
                <div className="block sm:hidden space-y-4">
                    {/* Image on top */}
                    {/* <div className="flex justify-center">
                        <Image
                            src={profile}
                            alt="Founder"
                            width={220}
                            height={200}
                            className="rounded-lg"
                        />
                    </div> */}

                    {/* List below */}
                    <div className="flex items-center justify-center">
                        <ul
                        className={`${manrope.className} space-y-2 text-[14px] font-medium flex flex-col items-start`}
                    >
                        <li>✓ Your demo is booked</li>
                        <li>✓ Calendar invite is on its way</li>
                        <li>✓ Grab your coffee — we’ll do the rest</li>
                    </ul>
                    </div>
                </div>

                {/* DESKTOP (ORIGINAL DESIGN – untouched) */}
                <div className="hidden sm:block">
                    <ul
                        className={`${manrope.className} space-y-2 sm:text-[16px] md:text-[18px] font-medium flex flex-col items-start`}
                    >
                        <li>✓ Your demo is booked</li>
                        <li>✓ Calendar invite is on its way</li>
                        <li>✓ Grab your coffee — we’ll do the rest</li>
                    </ul>

                    <div className="absolute bottom-0 right-0">
                        <Image
                            src={profile}
                            alt="Founder"
                            width={220}
                            height={200}
                            className="rounded-lg"
                        />
                    </div>
                </div>
            </motion.div>

            {/* Details */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.75, duration: 0.4 }}
                className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6 text-xs text-gray-600"
            >
                <div>
                    <p className={`${PlusJakartaSans.className} text-[#909193] font-medium text-[14px] sm:text-[16px] md:text-[18px]`}>Date</p>
                    <p className={`${PlusJakartaSans.className} font-bold text-[#1D0D4D] text-[14px] sm:text-[16px] md:text-[18px]`}>(748) 745-7458</p>
                </div>
                <div>
                    <p className={`${PlusJakartaSans.className} text-[#909193] font-medium  text-[14px] sm:text-[16px]tmd:ext-[18px]`}>Email</p>
                    <p className={`${PlusJakartaSans.className} font-bold text-[#1D0D4D] text-[14px] sm:text-[16px] md:text-[18px]`}>hello@crewpather.com</p>
                </div>
                <div>
                    <p className={`${PlusJakartaSans.className} text-[#909193] font-medium text-[14px] sm:text-[16px] md:text-[18px]`}>Platform</p>
                    <p className={`${PlusJakartaSans.className} font-bold text-[#1D0D4D] text-[14px] sm:text-[16px] md:text-[18px]`}>Google Meet</p>
                </div>
            </motion.div>

            <p className={`${manrope.className} text-[16px] md:text-[18px] font-medium text-[#909193] mt-14`}>
                We actually pick up.
            </p>

            <hr className="my-6" />

            <div className="text-left mt-16">
                <h4 className={`${PlusJakartaSans.className} font-extrabold text-[18px]`}>
                    Quick heads up
                </h4>
                <p className={`${PlusJakartaSans.className} text-[14px] sm:text-[16px] md:text-[18px] font-medium text-[#909193] mt-1`}>
                    It’s a 15-minute call. No sales pitch. <br />
                    Just us showing You how it works for your crew size.
                </p>
            </div>

            {/* Button */}
            <Link href="/">
                <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={`${poppins.className} bg-[#EE7200] hover:bg-orange-600 text-white text-[14px] sm:text-[16px] md:text-[18px] font-bold px-6 py-2 rounded-full mt-16 sm:mt-20 md:mt-26`}
                >
                    BACK TO HOMEPAGE
                </motion.button>
            </Link>

            {/* Footer */}
            <div className="mt-14 pt-14 border-t text-left text-sm">
                <p className={`${manrope.className} text-[18px] font-medium text-[#909193]`}>
                    Looking forward to meeting you!
                </p>

                <div className="flex items-start gap-3 mt-3">
                    <span className="w-[4px] h-[52px] bg-[#EE7200]" />
                    <div>
                        <p className={`${PlusJakartaSans.className} text-[16px] lg:text-[18px] xl:text-[24px] font-semibold text-[#1A1A2E]`}>
                            Gordon J. Elliott
                        </p>
                        <p className={`${PlusJakartaSans.className} text-[12px] xl:text-[18px] font-medium text-[#6D6D7D]`}>
                            Founder
                        </p>
                    </div>
                </div>
            </div>
        </motion.div>
    );
}
