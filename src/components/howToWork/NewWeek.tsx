"use client";

import Image from "next/image";
import banner from "../../../public/Image/banner.png"
import { manrope, PlusJakartaSans, poppins } from "@/src/utils/fonts";
import arrow from "../../../public/Image/arrow.png"

const weekData = [
    {
        id: 1,
        badge: "SUNDAY NIGHT",
        before: {
            title: "Before",
            text: `Calling flaggers one by one. Building spreadsheets.
Hoping people remember what they said. Stressful.
Slow. Easy to mess up.`,
        },
        after: {
            title: "After",
            text: `Availability already in the app. Open your phone —
everyone’s status is right there. Green means yes.
Red means no. 10 minutes and you’re done. Go watch TV.`,
        },
        image: {
            src: banner,
            alt: "Sunday Night",
        },
    },
    {
        id: 2,
        badge: "MONDAY MORNING",
        before: {
            title: "Before",
            text: `6 AM panic starts. Did everyone get the message?
Do they know where to go? Are they on the way?
Your phone buzzing with “where am I going?” texts.`,
        },
        after: {
            title: "After",
            text: `Everyone got their assignment last night. Site
address, start time, who else is on the crew.
They know. You know. Drink your chai. Morning is calm.`,
        },
        image: {
            src: banner,
            alt: "Monday Morning",
        },
    },

    {
        id: 3,
        badge: "DURING THE DAY",
        before: {
            title: "Before",
            text: `"Did they reach the site?" Calling crew leaders.
Texting. Waiting. No idea if the job started on
time. Client calls asking status — you don't know.`,
        },
        after: {
            title: "After",
            text: `Crew leader taps "Start Job" when they arrive. GPS
confirms the location. You see it on your dashboard
map — green dot, job running. Client calls? You
already know the answer.`,
        },
        image: {
            src: banner,
            alt: "Monday Morning",
        },
    },
    {
        id: 4,
        badge: "END OF WEEK",
        before: {
            title: "Before",
            text: `Paper timesheets coming in. Hours don't match.
Mileage missing. Chasing people on WhatsApp for
receipts. Payroll delayed. Friday night ruined.`,
        },
        after: {
            title: "After",
            text: `Everything already logged in the app. Hours, mileage, expenses — crews entered it daily. Click export. Payroll||ready. Friday evening is yours again.`,
        },
        image: {
            src: banner,
            alt: "Monday Morning",
        },
    },
];

export default function NewWeek() {
    return (
        <section className="w-full bg-white pb-20 px-4">
            <div className="max-w-[1400px] mx-auto">
                {/* Heading */}
                <div className="text-center mb-16">
                    <h2 className={`${PlusJakartaSans.className} text-[45px] font-extrabold text-[#1A1E46]`}>
                        Your New Week
                    </h2>
                    <p className={`${manrope.className} text-[18px] font-medium text-[#909193] mt-2`}>
                        How your Monday–Friday changes with CrewPather
                    </p>
                </div>

                {/* Blocks */}
                {weekData.map((item, index) => (
                    <div key={item.id}>
                        {/* Card */}
                        <div className="border border-gray-200 rounded-xl p-8 flex flex-col lg:flex-row gap-10 items-start">
                            {/* Left */}
                            <div className="flex-1">
                                <span className={`${poppins.className} inline-block bg-[#EE7200] text-white text-[10px] xl:text-[13px] font-bold px-3 py-1 rounded-full mb-4`}>
                                    {item.badge}
                                </span>

                                <h4 className={`${manrope.className} text-[#DC3545] font-extrabold mb-2 text-[18px] xl:text-[22px]`}>
                                    {item.before.title}
                                </h4>
                                <p className={`${manrope.className} text-[18px] xl:text-[22px] font-medium text-[#52476E] leading-relaxed mb-6 whitespace-pre-line`}>
                                    {item.before.text}
                                </p>

                                <h4 className={`${manrope.className} text-[#00C853] font-extrabold mb-2 text-[18px] xl:text-[22px]`}>
                                    {item.after.title}
                                </h4>
                                <p className={`${manrope.className} text-[18px] xl:text-[22px] font-medium text-[#52476E] leading-relaxed whitespace-pre-line`}>
                                    {item.after.text}
                                </p>
                            </div>

                            {/* Right Image */}
                            {/* <div className="w-[642px] h-[483px] rounded-lg overflow-hidden shrink-0">
                                <Image
                                    src={item.image.src}
                                    alt={item.image.alt}
                                    width={642}
                                    height={483}
                                    className="object-cover w-full h-full"
                                />
                            </div> */}
                            <Image
                                src={item.image.src}
                                alt="After"
                                width={435}
                                height={350}
                                className="w-full object-cover lg:w-[40%] xl:w-[50%] rounded-xl"
                            />  
                        </div>

                        {/* Arrow (except last) */}
                        {index !== weekData.length - 1 && (
                            <div className="flex justify-center my-10">
                                {/* Arrow Image */}
                                <div className="flex justify-center">
                                    <Image
                                        src={arrow}
                                        alt="Arrow"
                                        width={50}
                                        height={50}
                                        className="my-2"
                                    />
                                </div>
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </section>
    );
}