import BannerSection from '@/src/components/howToWork/BannerSection'
import ControlCompanyFaces from '@/src/components/howToWork/ControlCompanyFaces'
import FieldApp from '@/src/components/howToWork/FieldApp'
import NewWeek from '@/src/components/howToWork/NewWeek'
import ContactSection from '@/src/components/landingPage/ContactSection'
import RunTrafficControle from '@/src/components/landingPage/RunTrafficControle'
import React from 'react'

const page = () => {
  return (
    <>
      <div>
        <BannerSection />
        <div className="md:-mt-[500px] -mt-[435px]">
          <div
            className="bg-white min-h-[440px] md:min-h-[520px] "
            style={{
              clipPath:
                "polygon(100% 89%, 100% 100%, 0 100%, 0 48%)",
            }}
          />
        </div>
        <NewWeek />

        <ControlCompanyFaces />
        <FieldApp />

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
          <div className="hidden sm:block h-[100px] md:h-[150px] xl:h-[200px]"></div>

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
