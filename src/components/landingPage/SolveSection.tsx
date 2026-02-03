"use client";

import Image from "next/image";
import { FiCheck } from "react-icons/fi";
import { motion } from "framer-motion";
import solve1 from "../../../public/Image/solve1.png";
import solve2 from "../../../public/Image/solve2.png";
import solve3 from "../../../public/Image/solve3.png";
import solve4 from "../../../public/Image/solve4.png";
import { manrope, PlusJakartaSans, poppins } from "@/src/utils/fonts";

export const stepsData = [
    {
        step: "STEP 1",
        title: "Crews Update Their Availability",
        problem: "Problem solved: guesswork + calls",
        points: [
            "Flaggers quickly mark when they can work. Office gets a real-time view of who’s available – no more phone calls or confusion.",
            "Outcome: Scheduling becomes 10x faster.",
        ],
        image: solve1,
        layout: "right",
    },
    {
        step: "STEP 2",
        title: "Scheduler Assigns Shifts in Minutes",
        problem: "Problem solved: chaos + double bookings",
        description: "Drag-and-drop scheduling with automatic checks:",
        points: [
            "Availability",
            "Conflicts",
            "Crew compatibility",
            "Zone/Project match",
        ],
        image: solve2,
        layout: "left",
    },
    {
        step: "STEP 3",
        title: "Crew Leader Starts Job with GPS Proof",
        problem: "Problem solved: no-shows + fake hours",
        description: "Drag-and-drop scheduling with automatic checks:",
        points: [
            "Crew Leader clocks in the team on-site. Real GPS gets captured — even without network.",
            "Every hour is verified, no time theft.",
        ],
        image: solve3,
        layout: "right",
    },
    {
        step: "STEP 4",
        title: "Logs, Hours & Expenses Auto-Sync",
        problem: "Problem solved: paper mess + payroll errors",
        description: "Drag-and-drop scheduling with automatic checks:",
        points: [
            "Daily logs, hours, notes, and mileage sync automatically to the office dashboard.",
            "Payroll becomes 100% accurate, no missing hours, no paperwork.",
        ],
        image: solve4,
        layout: "left",
    },
];

const fadeUp = {
    hidden: { opacity: 0, y: 60 },
    visible: { opacity: 1, y: 0 },
};

const fadeSide = (direction: "left" | "right") => ({
    hidden: {
        opacity: 0,
        x: direction === "left" ? -80 : 80,
    },
    visible: {
        opacity: 1,
        x: 0,
    },
});

const SolveSection = () => {
    return (
        <section className="relative w-full overflow-hidden bg-white">
            {/* Slanted Blue Background */}
            <div
                className="absolute inset-0 bg-[#0000A0]"
                style={{
                    clipPath:
                        typeof window !== "undefined" && window.innerWidth < 768
                            ? "polygon(0 0, 100% 5%, 100% 100%, 0 100%)"
                            : "polygon(0 0, 100% 2%, 100% 100%, 0 100%)",
                }}
            />

            <div className="relative z-10 pt-40 pb-96">
                <div className="max-w-[2000px] mx-auto px-6">

                    {/* Section Header */}
                    <motion.div
                        className="mb-10 xl:mb-0 md:pl-30 lg:pl-48"
                        variants={fadeUp}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        transition={{ duration: 0.7 }}
                    >
                        <h2 className={`${PlusJakartaSans.className} text-white text-[25px] md:text-[35px] lg:text-[45px] font-extrabold`}>
                            How CrewPather Solves It
                        </h2>
                        <p className={`${manrope.className} text-[#F0F0F0] text-[14px] md:text-[15px] lg:text-[18px] font-medium mt-3 max-w-xl`}>
                            From scheduling to timesheets — everything flows smoothly in one
                            connected workflow.
                        </p>
                    </motion.div>

                    {/* Steps */}
                    <div className="space-y-5 xl:space-y-0">
                        {stepsData.map((step, index) => (
                            <div
                                key={index}
                                className={`flex flex-col ${step.layout === "right"
                                    ? "md:flex-row"
                                    : "md:flex-row-reverse"
                                    } md:items-center gap-5 md:gap-16`}
                            >
                                {/* Text Section */}
                                <motion.div
                                    className={`flex-1 text-white ${step.layout === "right" ? "xl:pl-48" : "xl:pr-48"
                                        }`}
                                    variants={fadeSide(step.layout === "right" ? "left" : "right")}
                                    initial="hidden"
                                    whileInView="visible"
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.8, ease: "easeOut" }}
                                >
                                    <span className={`${poppins.className} inline-block bg-[#6A5CFF] text-[11px] font-bold px-4 py-1 rounded-full mb-6`}>
                                        {step.step}
                                    </span>

                                    <h3 className={`${PlusJakartaSans.className} text-[25px] md:text-[29px] lg:text-[39px] font-semibold mb-4`}>
                                        {step.title}
                                    </h3>

                                    <p className={`${manrope.className} text-[16px] md:text-[18px] lg:text-[22px] font-medium text-white mb-6`}>
                                        {step.problem}
                                    </p>

                                    {step.description && (
                                        <p className={`${manrope.className} text-[16px] md:text-[18px] lg:text-[22px] text-white font-medium mb-6`}>
                                            {step.description}
                                        </p>
                                    )}

                                    <ul className="space-y-4">
                                        {step.points.map((point, i) => (
                                            <li
                                                key={i}
                                                className={`${manrope.className} flex items-start gap-3 font-medium text-[15px] lg:text-[22px] text-white`}
                                            >
                                                <span className="mt-1 text-[#30CD73]">
                                                    <FiCheck size={18} />
                                                </span>
                                                <span>{point}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </motion.div>

                                {/* Image Section */}
                                <motion.div
                                    className={`flex-1 relative px-4 sm:px-8 ${step.layout === "left" ? "xl:pl-40" : ""
                                        }`}
                                    variants={fadeSide(step.layout === "right" ? "right" : "left")}
                                    initial="hidden"
                                    whileInView="visible"
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.8, ease: "easeOut" }}
                                >
                                    <div className="relative w-full h-[450px] xl:h-[700px]">
                                        <Image
                                            src={step.image}
                                            alt={step.title}
                                            fill
                                            className="object-contain"
                                            priority
                                        />
                                    </div>
                                </motion.div>
                            </div>
                        ))}
                    </div>

                </div>
            </div>
        </section>
    );
};

export default SolveSection;
