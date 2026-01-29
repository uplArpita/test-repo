import React from "react";
import Image from "next/image";
import map from "../../../public/Image/map.png";
import { manrope, PlusJakartaSans } from "@/src/utils/fonts";

const ContactSection = () => {
  return (
    <section className="w-full py-6 lg:py-24 px-6">
      <div className="mx-auto max-w-[1400px] flex flex-col lg:flex-row border border-gray-200 bg-white rounded-2xl shadow-xl px-5 lg:px-10 xl:px-14 py-8 lg:py-16 xl:py-20">

        {/* LEFT */}
        <div className="w-full lg:w-[80%] xl:w-[60%]">
          <h2 className={`${PlusJakartaSans.className} text-[35px] xl:text-[45px] font-extrabold text-[#1A1E46] leading-[42px] xl:leading-[52px]`}>
            Have Questions or Need Help?
          </h2>

          <p className={`${manrope.className} mt-4 text-[16px] xl:text-[18px] text-[#909193] max-w-sm`}>
            Our team is here to support you. Reach out anytime — we respond quickly.
          </p>

          <div className="mt-14 xl:mt-28 space-y-6">
            <div>
              <p className={`${manrope.className} text-[#1A1E46B2] text-[16px] xl:text-[18px] font-medium`}>Phone</p>
              <p className={`${PlusJakartaSans.className} font-extrabold text-[#1A1E46] text-[20px] xl:text-[25px]`}>(845) 745-745</p>
            </div>

            <div>
              <p className={`${manrope.className} text-[#1A1E46B2] text-[16px] xl:text-[18px] font-medium`}>Email</p>
              <p className={`${PlusJakartaSans.className} xl:text-[25px] font-extrabold text-[20px] xl:text-[#1A1E46]`}>
                support@crewpatherr.com
              </p>
            </div>

            <div>
              <p className={`${manrope.className} text-[#1A1E46B2] text-[16px] xl:text-[18px] font-medium`}>Office Hours</p>
              <p className={`${PlusJakartaSans.className} text-[20px] xl:text-[25px] font-extrabold text-[#1A1E46]`}>
                8 AM – 6 PM (Mon–Sat)
              </p>
            </div>
          </div>
        </div>

        {/* RIGHT: MAP WITH FORM */}
        <div className="w-full mt-10 lg:mt-0 relative">

          {/* Map Image */}
          <Image
            src={map}
            alt="map background"
            className="object-cover"
            priority
          />

          {/* FORM OVERLAY */}
          <div className="hidden absolute right-4 lg:right-28 top-1/2 -translate-y-1/2 
                  w-[90%] sm:w-[400px] h-[400px] bg-white rounded-2xl shadow-2xl 
                  p-6 lg:p-8">

          </div>
        </div>

      </div>
    </section>
  );
};

export default ContactSection;