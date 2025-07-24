"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { motion, useInView } from "motion/react";
import { cn } from "@/lib/utils";
import { ArrowRight } from "lucide-react";

interface TitlesSectionProps {
  title: string;
  imageUrl: string;
  imageAlt: string;
  description1: string;
  description2: string;
  button1: string;
  button2: string;
}

export const TitlesSection: React.FC<TitlesSectionProps> = ({
  title,
  imageUrl,
  imageAlt,
  description1,
  description2,
  button1,
  button2,
}) => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: false, margin: "-100px" });

  // Split title to highlight "people" word
  const titleParts = title.split("people");
  const beforePeople = titleParts[0];
  const afterPeople = titleParts[1] || "";

  return (
    <section 
      ref={sectionRef} 
      className="relative overflow-hidden bg-[#040711] py-24 px-4"
    >
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#040711] to-[#13151f] opacity-80"></div>
      
      {/* Background Circle Element */}
      <div className="absolute -right-32 top-1/2 h-[400px] w-[400px] -translate-y-1/2 opacity-30 sm:h-[600px] sm:w-[600px] lg:h-[800px] lg:w-[800px]">
        <Image
          src="/assets/services/Ellipse 2.png"
          alt=""
          fill
          className="object-cover"
        />
      </div>
      
      <div className="relative z-10 mx-auto max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Text Content - Left Side */}
          <motion.div 
            className="text-left space-y-8"
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <div className="mb-4">
              <motion.div
                initial={{ width: 0 }}
                animate={isInView ? { width: "100px" } : { width: 0 }}
                transition={{ duration: 0.8, delay: 0.1 }}
                className="h-1 bg-purple-400"
              />
              
              <motion.h2 
                className="text-4xl sm:text-5xl font-bold mb-8 text-white leading-tight"
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                {beforePeople}
                <span className="bg-purple-500 bg-clip-text text-transparent">
                  people
                </span>
                {afterPeople}
              </motion.h2>
            </div>
            
            <motion.div
              className="space-y-6"
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : { opacity: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
            >
              <p className="text-lg md:text-xl text-gray-300 leading-relaxed">
                {description1}
              </p>
              
              <p className="text-base text-gray-400 leading-relaxed">
                {description2}
              </p>
              
              <div className="pt-4">
                <motion.button
                  whileHover={{ y: -6 }}
                  whileTap={{ scale: 0.97 }}
                  className="px-8 py-3 rounded-full bg-white text-black font-semibold inline-flex items-center group shadow-xl transition-all duration-300 hover:bg-gray-100"
                >
                  <span>{button1}</span>
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform duration-300" />
                </motion.button>
              </div>
            </motion.div>
          </motion.div>

          {/* Animated Image - Right Side */}
          <div className="relative">
            <motion.div
              className="absolute -inset-1 bg-purple-500 rounded-2xl opacity-70 blur-xl"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { 
                opacity: [0, 0.2, 0.1, 0.2],
                scale: 1,
              } : { opacity: 0, scale: 0.8 }}
              transition={{ 
                duration: 5, 
                repeat: Infinity,
                repeatType: "reverse"
              }}
            />
            
            <motion.div 
              className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-purple-500/20 shadow-xl"
              initial={{ opacity: 0, y: 50, rotateY: 10 }}
              animate={isInView ? { 
                opacity: 1, 
                y: 0,
                rotateY: 0
              } : { opacity: 0, y: 50, rotateY: 10 }}
              transition={{ 
                duration: 0.8,
                delay: 0.3,
                type: "spring"
              }}
              whileHover={{ 
                scale: 1.03, 
                rotateY: -5,
                transition: { duration: 0.5 } 
              }}
            >
              <Image
                src="/career1.webp"
                alt={imageAlt}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              
              {/* Animated gradient overlay */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-tr from-purple-600/20 via-transparent to-pink-600/20"
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.5 }}
                transition={{ 
                  duration: 2, 
                  repeat: Infinity,
                  repeatType: "reverse"
                }}
              />
              
              {/* Animated shine effect */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full"
                animate={{ 
                  translateX: ["100%", "-100%"],
                }}
                transition={{ 
                  duration: 3, 
                  repeat: Infinity,
                  repeatDelay: 4,
                  ease: "easeInOut" 
                }}
              />
            </motion.div>
            
            {/* Single floating badge */}
            <motion.div
              className="absolute -bottom-8 -left-8 bg-[#13151f]/80 backdrop-blur-sm shadow-xl py-3 px-6 rounded-full flex items-center space-x-2 border border-purple-500/20"
              initial={{ opacity: 0, x: -20 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
              transition={{ duration: 0.5, delay: 0.6 }}
            >
              <div className="flex -space-x-2">
                {[...Array(3)].map((_, i) => (
                  <div key={i} className={cn(
                    "h-8 w-8 rounded-full bg-gradient-to-r ring-2 ring-[#13151f]",
                    "from-purple-500"
                  )}/>
                ))}
              </div>
              <span className="font-medium text-white">{button2}</span>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};