"use client";

import Image from "next/image";
import business from "../../../public/Image/business.png";
import { manrope, PlusJakartaSans } from "@/src/utils/fonts";
import { motion } from "framer-motion";

const BusinessSection = () => {
    return (
        <motion.section
            className="w-full flex justify-center py-16 px-6 bg-white"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
        >
            <div className="flex flex-col md:flex-row max-w-[1400px] w-full rounded-xl shadow-[0_10px_30px_rgba(0,0,0,0.08)] overflow-hidden">

                {/* Left Image Section */}
                <motion.div
                    className="flex md:items-center w-full md:w-auto overflow-hidden"
                    initial={{ x: -40, opacity: 0 }}
                    whileInView={{ x: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                >
                    <Image
                        src={business}
                        alt="Founder"
                        width={360}
                        height={420}
                        className="object-contain w-full h-auto md:w-auto md:h-auto"
                        priority
                    />
                </motion.div>

                {/* Right Content Section */}
                <motion.div
                    className="bg-white flex-1 px-10 py-8"
                    initial={{ x: 40, opacity: 0 }}
                    whileInView={{ x: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
                >
                    <h3 className={`${PlusJakartaSans.className} text-[25px] md:text-[28px] lg:text-[32px] xl:text-[35px] font-semibold text-[#23282B] mb-4`}>
                        We Know This Business
                    </h3>

                    <p className={`${manrope.className} text-[16px] md:text-[18px] lg:text-[20px] xl:text-[22px] font-medium leading-[25px] sm:leading-[35px] md:leading-[25px] lg:leading-[35px] xl:leading-[44px] text-[#52476E] mb-2 xl:mb-4`}>
                        After 7 years in traffic control and running our own flagging
                        company for 3 years, we built the tool we always needed.
                    </p>

                    <p className={`${manrope.className} text-[16px] md:text-[18px] lg:text-[20px] xl:text-[22px] leading-[25px] sm:leading-[35px] md:leading-[25px] lg:leading-[35px] xl:leading-[44px] text-[#52476E] mb-2 xl:mb-4`}>
                        The morning chaos. The no-shows. The payroll disputes. We lived all
                        of it.
                    </p>

                    <p className={`${manrope.className} text-[16px] md:text-[18px] lg:text-[20px] xl:text-[22px] leading-[25px] sm:leading-[35px] md:leading-[25px] lg:leading-[35px] xl:leading-[44px] text-[#52476E] mb-2 xl:mb-6`}>
                        CrewPather is what finally fixed it.
                    </p>

                    {/* Founder Info */}
                    <motion.div
                        className="flex items-start gap-3"
                        initial={{ y: 20, opacity: 0 }}
                        whileInView={{ y: 0, opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, ease: "easeOut", delay: 0.2 }}
                    >
                        <span className="w-[3px] h-[42px] bg-[#EE7200]" />
                        <div>
                            <p className={`${PlusJakartaSans.className} text-[16px] lg:text-[18px] xl:text-[24px] font-semibold text-[#1A1A2E]`}>
                                Gordon J. Elliott
                            </p>
                            <p className={`${PlusJakartaSans.className} text-[12px] xl:text-[18px] font-medium text-[#6D6D7D]`}>
                                Founder
                            </p>
                        </div>
                    </motion.div>
                </motion.div>
            </div>
        </motion.section>
    );
};

export default BusinessSection;
