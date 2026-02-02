"use client"

import { useState } from "react"
import Image from "next/image"
import { TiTick } from "react-icons/ti"
import { motion, AnimatePresence } from "framer-motion"
import ceo from "../../../public/Image/ceo.png"
import { manrope, PlusJakartaSans, poppins } from "@/src/utils/fonts"

export const problemsTabs = [
    {
        id: "ceo",
        label: "CEO View",
        title: "CEO / Company Owner",
        subtitle: "Big-picture visibility of your traffic control business.",
        points: [
            "Live map showing all active crews",
            "Who's reliable, who's at risk",
            "Job performance & cost overview",
            "Instant clarity across all job sites",
        ],
        image: ceo,
    },
    {
        id: "ops",
        label: "OPS Manager View",
        title: "Operations Manager",
        subtitle: "Full control of daily operations.",
        points: [
            "Crew scheduling & assignments",
            "Real-time job status",
            "Instant issue resolution",
        ],
        image: ceo,
    },
    {
        id: "admin",
        label: "Admin / HR View",
        title: "Admin / HR",
        subtitle: "People, payroll, and compliance.",
        points: [
            "Timesheets & payroll",
            "Compliance tracking",
            "Employee records",
        ],
        image: ceo,
    },
    {
        id: "field",
        label: "Field Worker View",
        title: "Field Worker",
        subtitle: "Everything crews need on-site.",
        points: [
            "Job details on mobile",
            "Check-in / check-out",
            "Instant updates",
        ],
        image: ceo,
    },
]

export default function ControlCompanyFaces() {
    const [active, setActive] = useState(0)

    return (
        <section className="py-14 lg:py-24 px-4 bg-slate-100">
            <div className="max-w-[1400px] mx-auto">

                {/* Heading */}
                <div className="flex flex-col items-center justify-center">
                    <h2 className={`${PlusJakartaSans.className} text-center text-[25px] sm:text-[35px] md:text-[45px] font-extrabold text-[#1A1E46] w-full lg:w-[700px]`}>
                        The Daily Problems Every Traffic Control Company Faces
                    </h2>
                    <p className={`${manrope.className} text-center text-[12px] sm:text-[16px] md:text-[18px] font-medium text-[#909193] mt-3 w-full lg:w-[500px]`}>
                        And how CrewPather removes them — without extra work, calls, or paperwork.
                    </p>
                </div>

                {/* Tabs */}
                <div className="flex justify-center gap-8 mt-12 border-b border-slate-300">
                    {problemsTabs.map((tab, i) => (
                        <button
                            key={tab.id}
                            onClick={() => setActive(i)}
                            className={`${PlusJakartaSans.className} pb-3 md:pb-6 text-[10px] sm:text-[14px] md:text-[16px] md:text-[20px] font-semibold transition
                            ${active === i
                                ? "text-orange-600 border-b-2 border-orange-500"
                                : "text-black border-b-2 border-transparent hover:text-slate-800"
                            }`}
                        >
                            {tab.label}
                        </button>
                    ))}
                </div>

                {/* PAGE STACK */}
                <div className="relative mt-24">

                    {/* BACK PAGES */}
                    <div className="absolute inset-0 flex justify-center pointer-events-none">
                        <div className="w-[90%] h-full bg-[#fafafa] rounded-sm -translate-y-16 shadow-xl"
                            style={{ boxShadow: "0 -12px 24px -12px rgba(0,0,0,0.15)" }}
                        />
                        <div className="w-[95%] h-full bg-[#fdfdfd] rounded-sm -translate-y-8 absolute"
                            style={{ boxShadow: "0 -12px 24px -12px rgba(0,0,0,0.15)" }}
                        />
                    </div>

                    {/* ACTIVE PAGE */}
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={active}
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -30 }}
                            transition={{ duration: 0.45, ease: "easeOut" }}
                            className="relative z-10 bg-white rounded-sm p-4 md:p-14 grid grid-cols-1 lg:grid-cols-2 gap-12"
                            style={{ boxShadow: "0 -12px 24px -12px rgba(0,0,0,0.15)" }}
                        >

                            {/* LEFT CONTENT */}
                            <motion.div
                                initial={{ opacity: 0, x: -30 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.45, ease: "easeOut" }}
                            >
                                <span className={`${poppins.className} inline-block font-bold px-3 py-1 border border-orange-300 text-white bg-[#EE7200] text-[11px] rounded-full`}>
                                    PARTNER PROGRAMS
                                </span>

                                <h3 className={`${PlusJakartaSans.className} text-[18px] sm:text-[29px] md:text-[39px] font-extrabold mt-4 text-[#23282B]`}>
                                    {problemsTabs[active].title}
                                </h3>

                                <p className={`${manrope.className} text-[#52476E] text-[13px] sm:text-[18px] md:text-[22px] font-medium mt-2`}>
                                    {problemsTabs[active].subtitle}
                                </p>

                                <p className="mt-6 font-extrabold text-[#52476E] text-[14px] sm:text-[18px] md:text-[22px]">
                                    What you get:
                                </p>

                                <ul className="mt-4 space-y-3">
                                    {problemsTabs[active].points.map((point) => (
                                        <li
                                            key={point}
                                            className={`${manrope.className} flex items-center gap-3 text-[#23282B] text-[14px] sm:text-[18px] md:text-[22px] font-medium`}
                                        >
                                            <TiTick className="text-green-500 w-5 h-5 mt-1" />
                                            {point}
                                        </li>
                                    ))}
                                </ul>
                            </motion.div>

                            {/* RIGHT IMAGE */}
                            <motion.div
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.45, ease: "easeOut" }}
                                className="rounded-md p-6 flex items-center justify-center"
                            >
                                <Image
                                    src={problemsTabs[active].image}
                                    alt="Dashboard"
                                    width={600}
                                    height={400}
                                    className="rounded-sm"
                                />
                            </motion.div>

                        </motion.div>
                    </AnimatePresence>
                </div>
            </div>
        </section>
    )
}
