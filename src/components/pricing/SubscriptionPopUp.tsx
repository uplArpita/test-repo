"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import partyhat from "../../../public/Image/partyhat.png";
import { manrope, PlusJakartaSans, poppins } from "@/src/utils/fonts";
import profile from "../../../public/Image/profile.png";

export default function SubscriptionPopUp() {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 40 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="relative z-50 w-full max-w-[760px] bg-white rounded-2xl shadow-xl px-6 lg:px-12 py-8 mb-60 text-center"
        >
            {/* Confetti icon */}
            <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2, duration: 0.4, ease: "easeOut" }}
                className="flex justify-center mb-4 text-9xlxl"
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
                <h2 className={`${PlusJakartaSans.className} text-[45px] font-extrabold text-[#1D0D4D]`}>
                    Awesome, You’re in!
                </h2>

                <p className="text-[18px] font-medium text-[#909193] mt-2 w-[400px]">
                    We’re excited to show you CrewPather.
                    This might just be the last scheduling headache you’ll ever have.
                </p>
            </motion.div>

            {/* Purple info box */}
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.55, duration: 0.5 }}
                className="relative mt-6 bg-[#7B4CE2] rounded-4xl p-12 text-left text-white"
            >
                <ul className={`${manrope.className} space-y-2 text-[18px] font-medium`}>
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
            </motion.div>

            {/* Details */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.75, duration: 0.4 }}
                className="grid grid-cols-3 gap-4 mt-6 text-xs text-gray-600"
            >
                <div>
                    <p className={`${PlusJakartaSans.className} text-[#909193] font-medium text-[18px]`}>Date</p>
                    <p className={`${PlusJakartaSans.className} font-bold text-[#1D0D4D] text-[18px]`}>(748) 745-7458</p>
                </div>
                <div>
                    <p className={`${PlusJakartaSans.className} text-[#909193] font-medium text-[18px]`}>Email</p>
                    <p className={`${PlusJakartaSans.className} font-bold text-[#1D0D4D] text-[18px]`}>hello@crewpather.com</p>
                </div>
                <div>
                    <p className={`${PlusJakartaSans.className} text-[#909193] font-medium text-[18px]`}>Platform</p>
                    <p className={`${PlusJakartaSans.className} font-bold text-[#1D0D4D] text-[18px]`}>Google Meet</p>
                </div>
            </motion.div>

            <p className={`${manrope.className} text-[18px] font-medium text-[#909193] mt-14`}>
                We actually pick up.
            </p>

            <hr className="my-6" />

            <div className="text-left mt-16">
                <h4 className={`${PlusJakartaSans.className} font-extrabold text-[18px]`}>
                    Quick heads up
                </h4>
                <p className={`${PlusJakartaSans.className} text-[18px] font-medium text-[#909193] mt-1`}>
                    It’s a 15-minute call. No sales pitch.
                </p>
            </div>

            {/* Button */}
            <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`${poppins.className} bg-[#EE7200] hover:bg-orange-600 text-white text-[18px] font-bold px-6 py-2 rounded-full mt-28`}
            >
                BACK TO HOMEPAGE
            </motion.button>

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
