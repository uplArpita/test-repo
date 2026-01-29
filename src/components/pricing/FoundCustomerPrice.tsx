"use client";

import {
  FiDollarSign,
  FiLock,
  FiPhoneCall,
  FiMessageCircle,
  FiArrowRight,
} from "react-icons/fi";

export default function FoundCustomerPrice() {
  const items = [
    {
      icon: <FiDollarSign size={22} />,
      title: "50% off",
      desc: "50% off — $249/mo instead of $499/mo",
    },
    {
      icon: <FiLock size={22} />,
      title: "Price Lock",
      desc: "Price locked for 12 months (won’t change on you)",
    },
    {
      icon: <FiPhoneCall size={22} />,
      title: "Founder Access",
      desc: "Direct access to founders (call us anytime)",
    },
    {
      icon: <FiMessageCircle size={22} />,
      title: "Feedback",
      desc: "Your feedback shapes what we build next",
    },
  ];

  return (
    <section className="w-full bg-white py-16 px-6">
      <div className="mx-auto max-w-[1200px]">
        {/* Heading */}
        <h2 className="text-[28px] font-semibold text-[#2A1F5E]">
          Why "Founding Customer" Pricing?
        </h2>
        <p className="mt-3 max-w-[500px] text-sm text-gray-500">
          We're launching CrewPather and looking for our first 20 customers
          who want to shape the product with us.
        </p>

        {/* Steps */}
        <div className="mt-14 flex flex-wrap items-center gap-s lg:flex-nowrap">
          {items.map((item, idx) => (
            <div key={idx} className="flex items-center">
              {/* Card */}
              <div className="flex w-[220px] flex-col items-center text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#2563EB] text-white">
                  {item.icon}
                </div>

                <h4 className="mt-4 text-sm font-semibold text-gray-900">
                  {item.title}
                </h4>
                <p className="mt-2 text-xs text-gray-500 leading-relaxed">
                  {item.desc}
                </p>
              </div>

              {/* Arrow (hide after last) */}
              {idx !== items.length - 1 && (
                <FiArrowRight className="mx-6 hidden text-blue-500 lg:block" size={28} />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}