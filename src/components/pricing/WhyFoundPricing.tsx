"use client";

import { manrope, PlusJakartaSans } from "@/src/utils/fonts";
import Image from "next/image";
import {
    FiDollarSign,
    FiLock,
    FiPhoneCall,
    FiMessageCircle,
    FiArrowRight,
} from "react-icons/fi";
import arrow from "../../../public/Image/arrow.png"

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
            <div className="mx-auto max-w-[1400px]">
                {/* Heading */}
                <h2 className={`${PlusJakartaSans.className} text-[30px] md:text-[35px] xl:text-[45px] font-extrabold text-[#2F1C6A]`}>
                    Why "Founding Customer" Pricing?
                </h2>
                <p className={`${manrope.className} mt-3 max-w-[500px] text-[18px] font-medium text-[#909193]`}>
                    We're launching CrewPather and looking for our first 20 customers
                    who want to shape the product with us.
                </p>

                {/* Steps */}
                <div className="mt-14 flex flex-wrap items-center justify-center md:justify-start gap-5 sm:gap-20 md:flex-nowrap">
                    {items.map((item, idx) => (
                        <div key={idx} className="flex items-center">
                            {/* Card */}
                            <div className="flex w-[180px] xl:w-[220px] flex-col items-center sm:items-start text-center md:text-start">
                                <div className="flex h-16 w-16 xl:h-20 xl:w-20 items-center justify-center rounded-full bg-[#0060FF] text-white">
                                    {item.icon}
                                </div>

                                <h4 className={`${PlusJakartaSans.className} mt-4 text-[20px] xl:text-[26px] font-bold text-[#1A1E46]`}>
                                    {item.title}
                                </h4>
                                <p className={`${manrope.className} mt-2 text-[14px] xl:text-[16px] font-medium text-[#909193] leading-relaxed max-w-[150px] xl:max-w-[200px]`}>
                                    {item.desc}
                                </p>
                            </div>

                            {/* Arrow (hide after last) */}
                            {idx !== items.length - 1 && (
                                <div className="hidden sm:flex justify-center items-center">
                                    <Image
                                        src={arrow}
                                        alt="Arrow"
                                        width={50}
                                        height={50}
                                        className="my-2 rotate-[-90deg]"
                                    />
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
