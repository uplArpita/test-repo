"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { FaPlay } from "react-icons/fa6";
import { motion } from "framer-motion";
import laptop from "../../../public/Image/laptop.png";
import { manrope, PlusJakartaSans } from "@/src/utils/fonts";

export default function BannerSection() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const handlePlay = () => {
    if (videoRef.current) {
      videoRef.current.play();
      setIsPlaying(true);
    }
  };

  return (
    <section className="relative overflow-hidden">
      {/* BLUE SECTION */}
      <div className="relative bg-[#0000A0] text-white pt-20 pb-60">
        <div className="max-w-7xl mx-auto px-6 text-center">

          {/* Heading */}
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className={`${PlusJakartaSans.className} text-[25px] sm:text-[35px] md:text-[45px] font-extrabold`}
          >
            See How CrewPather
            Works
          </motion.h2>

          {/* Subheading */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className={`${manrope.className} mt-4 text-[14px] sm:text-[16px] md:text-[18px] font-medium`}
          >
            2 minutes. No sales pitch. Just the real workflow.
          </motion.p>

          {/* LAPTOP + VIDEO */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="relative mt-16 flex justify-center"
          >
            <div className="relative w-full max-w-[1200px]">

              {/* LAPTOP FRAME */}
              <Image
                src={laptop}
                alt="Laptop frame"
                width={1200}
                height={700}
                className="relative z-10 w-full h-auto pointer-events-none"
                priority
              />

              {/* VIDEO */}
              <motion.video
                ref={videoRef}
                src="/video.mp4"
                muted
                playsInline
                controls={isPlaying}
                onEnded={() => setIsPlaying(false)}
                initial={{ opacity: 0 }}
                animate={{ opacity: isPlaying ? 1 : 0 }}
                transition={{ duration: 0.3 }}
                className={`
                  absolute z-20
                  top-[2%] left-[9%]
                  w-[82%] h-[79%]
                  object-cover rounded-md bg-black
                  ${!isPlaying ? "pointer-events-none" : "pointer-events-auto"}
                `}
              />

              {/* PLAY BUTTON */}
              {!isPlaying && (
                <motion.button
                  onClick={handlePlay}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.3 }}
                  className="absolute inset-0 z-30 flex items-center justify-center"
                >
                  <span
                    className="
                      w-20 h-20 md:w-28 md:h-28
                      rounded-full bg-[#0000A0]
                      flex items-center justify-center
                    "
                  >
                    <FaPlay className="w-8 h-8 md:w-10 md:h-10 text-white ml-1" />
                  </span>
                </motion.button>
              )}
            </div>
          </motion.div>

          {/* Footer Text */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className={`${manrope.className} mt-10 text-[14px] sm:text-[16px] md:text-[18px] font-medium`}
          >
            Don&apos;t have 2 minutes? <br />
            Scroll down for the quick version.
          </motion.p>

        </div>
      </div>
    </section>
  );
}
