

"use client";

import { motion } from "framer-motion";
import React from "react";
import { AuroraBackground } from "../ui/aurora-background";
import Image from "next/image";

export default function WhatIsSection() {
  return (
    <div className="relative w-full">
      <AuroraBackground>
        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 py-16 md:py-24">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-center">
            
            {/* Left Side - Image */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{
                delay: 0.2,
                duration: 0.8,
                ease: "easeInOut",
              }}
              className="relative"
            >
              <div className="relative h-[400px] w-full md:h-[500px] rounded-2xl overflow-hidden">
                <Image
                  src="https://d33609liqwio9r.cloudfront.net/2025-07-23T11:27:52.770Z-ai_realstate.jpg"
                  alt="Hayy.AI Demo"
                  layout="fill"
                  objectFit="cover"
                  className="rounded-2xl"
                  priority
                />
              </div>
            </motion.div>

            {/* Right Side - Content */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{
                delay: 0.4,
                duration: 0.8,
                ease: "easeInOut",
              }}
              className="space-y-6"
            >
              <div>
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-6">
                  What Is Hayy.AI?
                </h2>

                <div className="space-y-4 text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
                  <p>
                    Hayy.AI is your <strong>always-on, intelligent real estate companion</strong> — built with advanced AI agents. It’s not just smart — it acts. It negotiates. It follows up. Whether you’re a first-time buyer, top agent, or developer — Hayy.AI helps you move faster, work smarter, and close better.
                  </p>
                </div>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  delay: 0.6,
                  duration: 0.6,
                  ease: "easeInOut",
                }}
              >
                <button className="group inline-flex items-center justify-center px-8 py-3 text-base font-medium text-gray-700 bg-white border-2 border-gray-300 rounded-full hover:bg-gray-50 hover:border-gray-400 transition-all duration-200 shadow-sm hover:shadow-md">
                  <span>Explore</span>
                </button>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </AuroraBackground>
    </div>
  );
}
