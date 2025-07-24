"use client";

import React, { useRef, useState } from "react";
import { motion, useInView } from "motion/react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { Meteors } from "@/components/ui/meteors";

interface TeamUpSectionProps {
  title: string;
  highlight: string;
  description: string;
  buttonText: string;
  stats: {
    projects: { value: string; label: string };
    clients: { value: string; label: string };
    satisfaction: { value: string; label: string };
  };
  openings: {
    title: string;
    description1: string;
    description2: string;
    button: string;
    quote: string;
  };
}

export const TeamUpSection: React.FC<TeamUpSectionProps> = ({
  title,
  highlight,
  description,
  buttonText,
  stats,
  openings,
}) => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: false, margin: "-100px" });
  const [isHovered, setIsHovered] = useState(false);

  // Split title to highlight part of it
  const titleParts = title.split(highlight);
  const beforeHighlight = titleParts[0];
  const afterHighlight = titleParts[1] || "";

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-[#040711] px-4 py-24 md:py-32"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#040711] via-[#0a0d1c] to-[#13151f] opacity-80"></div>

      {/* Background circle element */}
      <div className="absolute -bottom-32 -right-32 h-[500px] w-[500px] opacity-30 sm:h-[700px] sm:w-[700px]">
        <Image
          src="/ai3.gif" // Changed from "/assets/services/Ellipse 2.png"
          alt=""
          fill
          className="object-cover"
        />
      </div>

      {/* Animated meteors */}
      <Meteors number={20} />

      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="mb-20 grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Left side - Text content */}
          <div className="text-center lg:text-left">
            <motion.h2
              className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.8, delay: 0.1 }}
            >
              {beforeHighlight}
              <motion.span
                initial={{ backgroundPosition: "0% 50%" }}
                animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                className="bg-purple-500 bg-clip-text text-transparent bg-size-200"
              >
                {highlight}
              </motion.span>
              {afterHighlight}
            </motion.h2>

            <motion.p
              className="mx-auto mt-6 max-w-2xl text-xl text-gray-300 lg:mx-0"
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : { opacity: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
            >
              {description}
            </motion.p>

            <motion.div
              className="mt-10"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              <motion.button whileHover={{ y: -6 }} whileTap={{ scale: 0.97 }}>
                <Button
                  size="lg"
                  className="rounded-full bg-white px-8 py-6 text-lg font-semibold text-black shadow-xl hover:bg-gray-100 transition-all duration-300"
                >
                  {buttonText}
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </motion.button>
            </motion.div>

            {/* Stats row */}
            <motion.div
              className="mt-16 grid grid-cols-3 gap-8"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.7, delay: 0.7 }}
            >
              {[
                { value: stats.projects.value, label: stats.projects.label },
                { value: stats.clients.value, label: stats.clients.label },
                {
                  value: stats.satisfaction.value,
                  label: stats.satisfaction.label,
                },
              ].map((stat, index) => (
                <div key={index} className="text-center">
                  <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={
                      isInView
                        ? { scale: 1, opacity: 1 }
                        : { scale: 0.8, opacity: 0 }
                    }
                    transition={{
                      duration: 0.5,
                      delay: 0.8 + index * 0.1,
                      type: "spring",
                    }}
                    className="flex flex-col items-center"
                  >
                    <span className="text-4xl md:text-5xl font-bold bg-purple-500 bg-clip-text text-transparent">
                      {stat.value}
                    </span>
                    <span className="mt-2 text-sm font-medium uppercase tracking-wider text-gray-400">
                      {stat.label}
                    </span>
                  </motion.div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right side - 3D AI visual */}
          <motion.div
            className="relative mx-auto max-w-sm lg:max-w-none"
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <div className="relative aspect-square">
              {/* Main image with glow effect */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-purple-600/20 to-pink-600/20 blur-2xl"></div>

              <motion.div
                className="relative z-10 h-full w-full rounded-3xl border border-purple-500/20 bg-gray-900/50 p-2 backdrop-blur-sm"
                whileHover={{
                  scale: 1.02,
                  rotate: 1,
                  transition: { duration: 0.3 },
                }}
              >
                <div className="relative h-full w-full overflow-hidden rounded-2xl">
                  <Image
                    src="/career_advice2.mp4" // Changed from "/assets/careers/ai-world.jpg"
                    alt="AI Innovation"
                    fill
                    className="object-cover"
                  />

                  {/* Animated overlay */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-purple-900/40 via-transparent to-pink-900/40"></div>

                  {/* Scanning line animation */}
                  <motion.div
                    className="absolute left-0 top-0 h-20 w-full bg-gradient-to-b from-purple-500/30 to-transparent"
                    animate={{
                      y: ["0%", "400%", "0%"],
                    }}
                    transition={{
                      duration: 8,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                  />
                </div>
              </motion.div>

              {/* Floating elements */}
              {/* Top-right floating element */}
              <motion.div
                className="absolute -right-6 -top-6 w-32 h-32 md:w-40 md:h-40 overflow-hidden rounded-2xl border border-purple-500/20 shadow-xl"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isInView ? { 
                  opacity: 1, 
                  scale: typeof window !== "undefined" && window.innerWidth < 768 ? 1.15 : 1.35,
                  y: [0, 10, 0],
                  rotate: [0, 5, 0]
                } : { opacity: 0, scale: 1.1 }}
                transition={{ 
                  duration: 6,
                  y: { duration: 4, repeat: Infinity, repeatType: "reverse" },
                  rotate: { duration: 5, repeat: Infinity, repeatType: "reverse" },
                }}
              >
                <Image
                  src="https://d33609liqwio9r.cloudfront.net/2025-07-19T11:36:08.798Z-college-students-reviewing-programing-code-2025-01-29-08-36-04-utc%20(1).webp"
                  alt="AI Chip"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-purple-900/30" />
              </motion.div>

              {/* Bottom-left floating element */}
              <motion.div
                className="absolute -bottom-6 -left-6 w-40 h-20 md:w-52 md:h-28 rounded-2xl overflow-hidden border border-pink-500/20 shadow-xl"
                initial={{ opacity: 0, scale: 1.1 }}
                animate={isInView ? { 
                  opacity: 1, 
                  scale: typeof window !== "undefined" && window.innerWidth < 768 ? 1.1 : 1.25,
                  y: [0, 10, 0],
                  rotate: [0, -3, 0]
                } : { opacity: 0, scale: 0.9 }}
                transition={{ 
                  duration: 5,
                  delay: 0.3,
                  y: { duration: 5, repeat: Infinity, repeatType: "reverse" },
                  rotate: { duration: 6, repeat: Infinity, repeatType: "reverse" },
                }}
              >
                <Image
                  src="https://d33609liqwio9r.cloudfront.net/2025-07-19T11:40:26.919Z-explaining-colleague-how-lamp-works-2025-03-14-15-09-05-utc%20(1).webp"
                  alt="AI Code"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-pink-900/30"></div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Current Openings - Second Row */}
        <motion.div
          className="mx-auto mt-20 max-w-5xl rounded-3xl border p-12 backdrop-blur-md md:mt-24 md:p-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          <motion.h3
            className="mb-8 text-center text-4xl font-bold text-white"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.7, delay: 0.6 }}
          >
            {openings.title}
          </motion.h3>

          <motion.div
            className="mb-10 space-y-6 leading-relaxed text-xl text-gray-300"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.7, delay: 0.7 }}
          >
            <p>{openings.description1}</p>
            <p>{openings.description2}</p>
          </motion.div>

          <motion.div
            className="flex justify-center"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.7, delay: 0.8 }}
          >
            <motion.button whileHover={{ y: -6 }} whileTap={{ scale: 0.97 }}>
              <Button
                variant="outline"
                size="lg" // Increased size
                className="rounded-full border-purple-500 bg-transparent px-12 py-5 text-xl font-semibold text-purple-400 hover:bg-purple-500 hover:text-white transition-all duration-300"
              >
                {openings.button}
                <ArrowRight className="ml-3 h-6 w-6 transition-transform duration-300 group-hover:translate-x-1" />
              </Button>
            </motion.button>
          </motion.div>

          <motion.blockquote
            className="mt-12 text-center text-xl font-medium italic text-gray-400"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.7, delay: 0.9 }}
          >
            {openings.quote}
          </motion.blockquote>
        </motion.div>
      </div>
    </section>
  );
};
