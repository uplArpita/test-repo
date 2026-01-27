import Image from "next/image";
import business from "../../../public/Image/business.png"
import { manrope, PlusJakartaSans } from "@/src/utils/fonts";

const BusinessSection = () => {
    return (
        <section className="w-full flex justify-center py-20 px-6 bg-white">
            <div className="flex flex-col md:flex-row max-w-[1400px] w-full rounded-xl shadow-[0_10px_30px_rgba(0,0,0,0.08)] overflow-hidden">

                {/* Left Image Section */}
                <div className="flex items-center">
                    <Image
                        src={business} // replace with your image path
                        alt="Founder"
                        width={360}
                        height={420}
                        className="object-contain"
                        priority
                    />
                </div>

                {/* Right Content Section */}
                <div className="bg-white flex-1 px-10 py-8">
                    <h3 className={`${PlusJakartaSans.className} text-[28px] lg:text-[35px] font-semibold text-[#23282B] mb-4`}>
                        We Know This Business
                    </h3>

                    <p className={`${manrope.className} text-[18px] lg:text-[22px] font-medium leading-[35px] lg:leading-[44px] text-[#52476E] mb-4`}>
                        After 7 years in traffic control and running our own flagging
                        company for 3 years, we built the tool we always needed.
                    </p>

                    <p className={`${manrope.className} text-[18px] lg:text-[22px] leading-[35px] lg:leading-[44px] text-[#52476E] mb-4`}>
                        The morning chaos. The no-shows. The payroll disputes. We lived all
                        of it.
                    </p>

                    <p className={`${manrope.className} text-[18px] lg:text-[22px] leading-[35px] lg:leading-[44px] text-[#52476E] mb-6`}>
                        CrewPather is what finally fixed it.
                    </p>

                    {/* Founder Info */}
                    <div className="flex items-start gap-3">
                        <span className="w-[3px] h-[42px] bg-[#EE7200]" />
                        <div>
                            <p className={`${PlusJakartaSans.className} text-[18px] lg:text-[24px] font-semibold text-[#1A1A2E]`}>
                                Gordon J. Elliott
                            </p>
                            <p className={`${PlusJakartaSans.className} text-[12px] lg:text-[18px] font-medium text-[#6D6D7D]`}>
                                Founder
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default BusinessSection;