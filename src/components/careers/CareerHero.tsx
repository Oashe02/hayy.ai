"use client";

import React, { useState } from "react";
import { motion } from "motion/react";
import { Spotlight } from "@/components/ui/spotlight-new";
import { ArrowRight } from "lucide-react";
import { useRouter } from "next/navigation";
import Link from "next/link";

interface CareerHeroProps {
  title: string;
  highlight: string;
  growing?: string; // Optional prop for the growing message
  button1?: string; // Optional prop for the first button text
  button2?: string; // Optional prop for the second button text
  description: string;
}

export const CareerHero: React.FC<CareerHeroProps> = ({
  title,
  highlight,
  growing,
  button1,
  button2,
  description,
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const router = useRouter();

  return (
    <section className="relative flex min-h-[100vh] items-center justify-center overflow-hidden bg-gradient-to-b from-gray-900 to-black px-6 py-12 md:px-10 md:py-16">
      {/* Video Background with improved height and smaller margins */}
      <div className="absolute inset-x-6 bottom-4 top-4 z-0 overflow-hidden rounded-2xl border border-purple-500/20 shadow-2xl md:inset-x-10 md:bottom-8 md:top-8 lg:inset-x-16">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="h-full w-full object-cover"
          style={{ objectPosition: "center center" }}
        >
          <source src="/career_advice1.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>

        {/* Very subtle gradient at the bottom for text readability */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/40 to-transparent"></div>
      </div>

      {/* Spotlight Animation with reduced intensity */}
      <Spotlight
        gradientFirst="radial-gradient(68.54% 68.72% at 55.02% 31.46%, hsla(270, 100%, 85%, .08) 0, hsla(280, 100%, 55%, .05) 50%, hsla(290, 100%, 45%, 0) 80%)"
        gradientSecond="radial-gradient(50% 50% at 50% 50%, hsla(260, 100%, 85%, .08) 0, hsla(280, 100%, 55%, .05) 80%, transparent 100%)"
        gradientThird="radial-gradient(50% 50% at 50% 50%, hsla(290, 100%, 85%, .06) 0, hsla(280, 100%, 45%, .05) 80%, transparent 100%)"
        translateY={-50}
        xOffset={250}
        duration={8}
        width={800}
        height={1500}
      />

      {/* Content container */}
      <div className="absolute inset-x-10 bottom-16 z-20 md:inset-x-16 md:bottom-20 lg:inset-x-24">
        <div className="rounded-2xl p-6 shadow-xl md:p-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-4 text-center"
          >
            {/* Animated badge - Reduced size */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="mb-2 inline-block"
            >
              <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-sm mix-blend-color font-medium text-white shadow-lg backdrop-blur-md">
                {growing}
              </span>
            </motion.div>

            {/* Main heading - Reduced size */}
            <h1 className="mb-3 text-3xl font-bold tracking-tight text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.7)] sm:text-5xl lg:text-6xl">
              <span className="text-purple-400">{highlight}</span>
            </h1>

            {/* Description text - Reduced size */}
            <motion.p
              className="mx-auto mb-6 max-w-2xl text-base font-medium leading-relaxed text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.7)] sm:text-xl md:text-2xl"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              {description}
            </motion.p>

            {/* Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex flex-wrap justify-center gap-3"
            >
              <motion.div
                whileHover={{ y: -6 }}
                whileTap={{ scale: 0.97 }}
                className="group relative"
                onHoverStart={() => setIsHovered(true)}
                onHoverEnd={() => setIsHovered(false)}
              >
                <button
                  className="relative flex items-center justify-center gap-2 rounded-full bg-white px-6 py-2.5 text-sm font-medium text-black shadow-xl transition-all duration-300 hover:bg-gray-100 md:text-base"
                  onClick={() => router.push('/careers/apply')}
                >
                  <span>{button1}</span>
                  <motion.div
                    animate={{ x: isHovered ? 5 : 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <ArrowRight className="h-4 w-4" />
                  </motion.div>
                </button>
              </motion.div>

              {/* Updated "Learn about our culture" button to match TeamUpSection's "Explore Jobs" */}
              <motion.div whileHover={{ y: -6 }} whileTap={{ scale: 0.97 }}>
                <Link
                  href="/our-culture"
                  className="group relative flex items-center justify-center rounded-full border border-purple-500 bg-purple-500 text-white px-6 py-2 font-semibold hover:bg-purple-500 hover:text-white transition-all duration-300"
                >
                  {button2}
                </Link>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>

    </section>
  );
};
