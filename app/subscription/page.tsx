import SubscriptionPopUp from '@/src/components/pricing/SubscriptionPopUp'
import React from 'react'

const page = () => {
  return (
    <div className="relative min-h-screen bg-[#0000A0]">

      {/* CLIP-PATH BACKGROUND ONLY */}
      <div
        className="absolute inset-0 bg-white"
        style={{
          clipPath: "polygon(87% 85%, 100% 67%, 100% 100%, 0 100%, 0 73%)",
        }}
      />

      {/* POPUP LAYER */}
      <div className="relative flex items-center justify-center top-52">
        <SubscriptionPopUp />
      </div>

    </div>
  )
}

export default page
