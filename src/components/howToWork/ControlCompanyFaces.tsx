"use client"

import { useState } from "react"
import Image from "next/image"
import { FaCheckCircle } from "react-icons/fa"


// components/problemsData.ts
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
        image: "/Image/ceo-dashboard.png",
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
        image: "/Image/ops-dashboard.png",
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
        image: "/Image/admin-dashboard.png",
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
        image: "/Image/field-dashboard.png",
    },
]



export default function ControlCompanyFaces() {
    const [active, setActive] = useState(0)

    return (
        <section className="py-24 px-4">
            <div className="max-w-7xl mx-auto">

                {/* Heading */}
                <h2 className="text-center text-4xl font-semibold text-slate-900">
                    The Daily Problems Every Traffic Control Company Faces
                </h2>
                <p className="text-center text-slate-500 mt-3">
                    And how CrewPather removes them — without extra work, calls, or paperwork.
                </p>

                {/* Tabs */}
                <div className="flex justify-center gap-8 mt-12 border-b">
                    {problemsTabs.map((tab, i) => (
                        <button
                            key={tab.id}
                            onClick={() => setActive(i)}
                            className={`pb-3 text-sm font-medium transition
                ${active === i
                                    ? "text-orange-500 border-b-2 border-orange-500"
                                    : "text-slate-500 hover:text-slate-800"
                                }`}
                        >
                            {tab.label}
                        </button>
                    ))}
                </div>

                {/* Book Stack */}
                <div className="relative mt-16">

                    {/* Background pages */}
                    <div className="absolute inset-0 flex justify-center">
                        <div className="w-[94%] h-full bg-white rounded-2xl shadow-sm translate-y-6" />
                        <div className="w-[96%] h-full bg-white rounded-2xl shadow-sm translate-y-3 absolute" />
                    </div>

                    {/* Active Page */}
                    <div className="relative bg-white rounded-2xl shadow-xl p-12 grid grid-cols-1 lg:grid-cols-2 gap-12 transition-all duration-500">

                        {/* Left */}
                        <div>
                            <span className="inline-block bg-orange-100 text-orange-500 text-xs font-semibold px-3 py-1 rounded-full">
                                PARTNER PROGRAMS
                            </span>

                            <h3 className="text-2xl font-semibold mt-4">
                                {problemsTabs[active].title}
                            </h3>
                            <p className="text-slate-500 mt-2">
                                {problemsTabs[active].subtitle}
                            </p>

                            <p className="mt-6 font-medium text-slate-800">What you get:</p>

                            <ul className="mt-4 space-y-3">
                                {problemsTabs[active].points.map((point) => (
                                    <li key={point} className="flex gap-3 text-slate-600">
                                        <FaCheckCircle className="text-green-500 w-5 h-5 mt-1" />
                                        {point}
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Right */}
                        <div className="bg-[#E9F5F5] rounded-xl p-6 flex items-center justify-center">
                            <Image
                                src={problemsTabs[active].image}
                                alt="Dashboard"
                                width={600}
                                height={400}
                                className="rounded-lg shadow-md"
                            />
                        </div>

                    </div>
                </div>
            </div>
        </section>
    )
}
