import WhatIncluded from '@/src/components/pricing/WhatIncluded'
import BusinessSection from '@/src/components/landingPage/BusinessSection'
import ContactSection from '@/src/components/landingPage/ContactSection'
import CustomerPrice from '@/src/components/landingPage/CustomerPrice'
import RunTrafficControle from '@/src/components/landingPage/RunTrafficControle'
import WhyFoundPricing from '@/src/components/pricing/WhyFoundPricing'
import React from 'react'
import FAQSection from '@/src/components/pricing/FAQSection'

const page = () => {
  return (
    <>
      <div>
        <div className='bg-[#0000A0] pb-40'>
          <CustomerPrice />
        </div>
        <div className="-mt-[505px] xl:-mt-[590px]">
          <div
            className="relative w-full bg-white xl:min-h-[595px] min-h-[510px]"
            style={{
              // clipPath: "polygon(89% 90%, 100% 67%, 100% 100%, 0 100%, 0 59%)",
              clipPath: "polygon(87% 85%, 100% 67%, 100% 100%, 0 100%, 0 73%)"

            }}
          >
          </div>
        </div>
        <WhatIncluded />
        <WhyFoundPricing />


        <BusinessSection />
        <FAQSection/>
        <RunTrafficControle />
        <div className="-mt-[350px]">
          <div
            className="bg-white min-h-[500px] "
            style={{
              clipPath:
                "polygon(29% 0, 65% 41%, 100% 6%, 100% 100%, 0 100%, 0 69%)",
            }}
          />
        </div>
        <div className="relative">
          {/* This empty spacer keeps layout flow */}
          <div className="h-[100px] md:h-[150px] xl:h-[200px]"></div>

          {/* Contact floats into RunTrafficControle */}
          <div className="absolute left-0 right-0 -top-[750px] z-20">
            <ContactSection />
          </div>
        </div>
      </div>
    </>
  )
}

export default page
