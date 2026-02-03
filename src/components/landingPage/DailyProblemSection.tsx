"use client"

import React from "react"
import Image from "next/image"
import { FiAlertTriangle, FiCheck } from "react-icons/fi"
import { RxCross2 } from "react-icons/rx"
import { motion, type Variants } from "framer-motion"

import blue from "../../../public/Image/banner.png"
import green from "../../../public/Image/banner1.png"
import { manrope, PlusJakartaSans } from "@/src/utils/fonts"

/* =======================
   Animation Variants
======================= */

const fadeUp: Variants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.6,
            ease: "easeOut", // ✅ now valid
        },
    },
}

const fadeLeft: Variants = {
    hidden: { opacity: 0, x: -40 },
    visible: {
        opacity: 1,
        x: 0,
        transition: {
            duration: 0.6,
            ease: "easeOut",
        },
    },
}

const fadeRight: Variants = {
    hidden: { opacity: 0, x: 40 },
    visible: {
        opacity: 1,
        x: 0,
        transition: {
            duration: 0.6,
            ease: "easeOut",
        },
    },
}

/* =======================
   Data
======================= */

export const problemsData = [
    {
        id: 1,
        title: "PROBLEM 1: SCHEDULING CHAOS",
        subtitle: "Hundreds of calls. Last-minute changes. No clarity.",
        problemPoints: [
            "Availability unknown",
            "Double-bookings",
            "Spreadsheet mistakes",
            "Hours wasted daily",
        ],
        before: {
            image: blue,
            points: [
                "Calling 20+ crew members",
                "Last-minute changes",
                "Spreadsheet errors",
            ],
        },
        after: {
            image: green,
            points: [
                "Drag-drop scheduling",
                "Auto conflict check",
                "Instant clarity",
            ],
        },
        footerNote:
            "CrewPather auto-checks availability + conflicts. Drag, drop, done.",
    },
    {
        id: 2,
        title: "PROBLEM 2: NO-SHOW & TIMESHEET LOSSES",
        subtitle: "Flaggers don’t show up. Hours are missing. Payroll is wrong.",
        problemPoints: [
            "No-shows cost $150–300",
            "Missing hours",
            "Payroll disputes",
            "No accountability",
        ],
        before: {
            image: blue,
            points: [
                "No-shows cost $150–300",
                "Paper timesheets lost",
                "Hours guessed",
            ],
        },
        after: {
            image: green,
            points: [
                "GPS-verified check-ins",
                "Automatic timesheets",
                "No missing hours ever",
            ],
        },
        footerNote:
            "GPS-verified clock-ins + auto timesheets = no more missing hours.",
    },
    {
        id: 3,
        title: "PROBLEM 3: ZERO VISIBILITY",
        subtitle: "You don't know who started the job, who reached, or who is late.",
        problemPoints: [
            "No real-time crew location",
            "Job progress unknown",
            "Late arrivals uncovered",
            "No emergency visibility",
        ],
        before: {
            image: blue,
            points: [
                "No real-time crew data",
                "Late arrivals unnoticed",
                "No idea who started",
            ],
        },
        after: {
            image: green,
            points: [
                "Live map visibility",
                "Remote crew tracking",
                "Full control",
            ],
        },
        footerNote:
            "Live map + remote crew tracking = full control.",
    },
]

/* =======================
   Component
======================= */

const DailyProblemsSection = () => {
    return (
        <section className="bg-white">
            <div className="container mx-auto px-4 max-w-[1400px]">

                {/* Heading */}
                <motion.div
                    variants={fadeUp}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    className="text-center mb-16 w-full flex flex-col items-center"
                >
                    <h2 className={`${PlusJakartaSans.className} text-[25px] sm:text-[35px] md:text-[45px] font-extrabold text-[#1A1E46] w-full md:w-[60%]`}>
                        The Daily Problems Every Traffic Control Company Faces
                    </h2>
                    <p className={`${manrope.className} mt-4 text-[12px] sm:text-[14px] md:text-[18px] text-[#909193] font-medium max-w-2xl mx-auto w-full md:w-[40%]`}>
                        And how CrewPather removes them — without extra work, calls, or paperwork.
                    </p>
                </motion.div>

                {/* Problems */}
                {problemsData.map((problem) => (
                    <motion.div
                        key={problem.id}
                        variants={fadeUp}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        className="mb-24"
                    >

                        {/* Title */}
                        <div className="text-center mb-12">
                            <h3 className={`${PlusJakartaSans.className} text-[20px] sm:text-[24px] md:text-[28px] font-extrabold text-[#1A1E46]`}>
                                {problem.title}
                            </h3>
                            <p className={`${manrope.className} text-[#909193] text-[12px] sm:text-[14px] md:text-[18px] font-medium mt-2`}>
                                “{problem.subtitle}”
                            </p>
                        </div>

                        {/* Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

                            {/* Before */}
                            <motion.div
                                variants={fadeLeft}
                                className="border border-gray-100 rounded-xl overflow-hidden flex flex-col sm:flex-row md:flex-col w-full"
                            >
                                <Image src={problem.before.image} alt="Before" width={435} height={350} className="w-full object-cover sm:w-[50%] md:w-full" />
                                <div className="p-5">
                                    <h4 className={`${PlusJakartaSans.className} text-[#DC3545] text-[18px] lg:text-[25px] font-semibold mb-3`}>
                                        Before
                                    </h4>
                                    <ul className="space-y-2">
                                        {problem.before.points.map((item, i) => (
                                            <li key={i} className={`${manrope.className} flex gap-2 items-center text-[#23282B] text-[14px] lg:text-[18px] font-medium`}>
                                                <RxCross2 className="text-[#DC3545]" /> {item}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </motion.div>

                            {/* Problem Box */}
                            <div className="lg:flex items-center">
                                <motion.div
                                    variants={fadeUp}
                                    initial="hidden"
                                    whileInView="visible"
                                    viewport={{ once: true }}
                                    className="border border-gray-100 rounded-xl p-6 w-full bg-white shadow-sm"
                                >
                                    <h4 className={`${PlusJakartaSans.className} font-semibold text-[#FF6F00] mb-4 text-[18px] lg:text-[25px]`}>
                                        Problem
                                    </h4>

                                    <ul className="space-y-3 text-sm text-slate-700">
                                        {problem.problemPoints.map((item, index) => (
                                            <li
                                                key={index}
                                                className={`${manrope.className} flex gap-2 items-center text-[#23282B] text-[14px] lg:text-[18px] font-medium`}
                                            >
                                                <FiAlertTriangle className="text-[#FF6F00] mt-0.5 shrink-0" />
                                                {item}
                                            </li>
                                        ))}
                                    </ul>
                                </motion.div>
                            </div>

                            {/* After */}
                            <motion.div
                                variants={fadeRight}
                                className="border border-gray-100 rounded-xl overflow-hidden flex flex-col sm:flex-row md:flex-col"
                            >
                                <Image src={problem.after.image} alt="After" width={435} height={350} className="w-full object-cover sm:w-[50%] md:w-full" />
                                <div className="p-5">
                                    <h4 className={`${PlusJakartaSans.className} text-[#00C853] text-[18px] lg:text-[25px] font-semibold mb-3`}>
                                        After
                                    </h4>
                                    <ul className="space-y-2">
                                        {problem.after.points.map((item, i) => (
                                            <li key={i} className={`${manrope.className} flex gap-2 items-center text-[#23282B] text-[14px] lg:text-[18px] font-medium`}>
                                                <FiCheck className="text-[#00C853]" /> {item}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </motion.div>
                        </div>

                        {/* Footer */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.4 }}
                            viewport={{ once: true }}
                            className="mt-8 bg-[#D2EDFF] text-[#0000A0] px-3 sm:px-6 py-3 rounded-full text-[10px] sm:text-[14px] md:text-[16px] lg:text-[20px] font-semibold flex items-center justify-center"
                        >
                            👉 {problem.footerNote}
                        </motion.div>

                    </motion.div>
                ))}
            </div>
        </section>
    )
}

export default DailyProblemsSection
