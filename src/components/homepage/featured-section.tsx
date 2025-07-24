"use client";

import { motion } from "motion/react";
import React from "react";
import Image from "next/image";

const logos = [
  {
    name: "VIN-TAGE",
    src: "https://d33609liqwio9r.cloudfront.net/2025-07-23T16:02:06.900Z-vinc-removebg-preview.png", 
    width: 140,
    height: 70,
  },
  {
    name: "VIOLET",
    src: "https://d33609liqwio9r.cloudfront.net/2025-07-23T16:02:49.230Z-WhatsApp_Image_2025-07-23_at_5.40.18_PM__2_-removebg-preview.png", 
    width: 140,
    height: 70,
  },
  {
    name: "CEATHES",
    src: "https://d33609liqwio9r.cloudfront.net/2025-07-23T16:03:54.703Z-chetas.png", 
    width: 140,
    height: 70,
  },
  {
    name: "Greater Fav",
    src: "https://d33609liqwio9r.cloudfront.net/2025-07-23T16:04:53.868Z-creater.png",
    width: 140,
    height: 70,
  },
  {
    name: "LAVENDER AGENCY",
    src: "https://d33609liqwio9r.cloudfront.net/2025-07-23T16:05:43.167Z-lavender.png", 
    width: 140,
    height: 70,
  },
];

export default function FeaturedSection() {
  return (
    <div className="relative w-full bg-gradient-to-br from-slate-50 via-white to-slate-100 py-20 md:py-28 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 25px 25px, rgba(0,0,0,0.2) 2px, transparent 0)`,
          backgroundSize: '50px 50px'
        }}></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.8,
            ease: "easeOut",
          }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{
              duration: 0.6,
              delay: 0.2,
              ease: "easeOut",
            }}
            className="inline-block"
          >
            <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-gray-900 via-gray-700 to-gray-900 bg-clip-text text-transparent mb-4">
              Featured In
            </h2>
            <div className="h-1 w-24 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full mx-auto"></div>
          </motion.div>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{
              duration: 0.6,
              delay: 0.4,
            }}
            className="text-gray-600 mt-6 text-lg max-w-2xl mx-auto"
          >
            Trusted by leading companies and featured in top publications worldwide
          </motion.p>
        </motion.div>

        {/* Logos Container */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{
            duration: 1,
            delay: 0.3,
          }}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 md:gap-12 items-center justify-items-center"
        >
          {logos.map((logo, index) => (
            <motion.div
              key={logo.name}
              initial={{ opacity: 0, y: 30, scale: 0.8 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              transition={{
                duration: 0.6,
                delay: index * 0.15,
                ease: "easeOut",
              }}
              whileHover={{ 
                scale: 1.1,
                y: -8,
                transition: { duration: 0.3, ease: "easeOut" }
              }}
              className="group cursor-pointer"
            >
              <div className="relative p-6 md:p-8 bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100 group-hover:border-gray-200">
                {/* Subtle background gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-white to-gray-50 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                
                {/* Logo */}
                <div className="relative z-10 flex items-center justify-center h-16 md:h-20">
                  <Image
                    src={logo.src}
                    alt={logo.name}
                    width={logo.width}
                    height={logo.height}
                    className="filter grayscale hover:grayscale-0 transition-all duration-500 opacity-60 group-hover:opacity-100 object-contain max-w-full max-h-full"
                    priority={index < 3}
                  />
                </div>

                {/* Hover shine effect */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-1000 ease-out"></div>
              </div>

              {/* Company name on hover */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileHover={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2 }}
                className="text-center mt-4 opacity-0 group-hover:opacity-100"
              >
                <span className="text-sm font-medium text-gray-600 bg-white px-3 py-1 rounded-full shadow-sm">
                  {logo.name}
                </span>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>

        {/* Decorative elements */}
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{
            duration: 1,
            delay: 1,
            ease: "easeOut",
          }}
          className="flex items-center justify-center mt-16"
        >
          <div className="flex items-center gap-4">
            <div className="h-px w-20 bg-gradient-to-r from-transparent to-gray-300"></div>
            <div className="w-2 h-2 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full"></div>
            <div className="h-px w-20 bg-gradient-to-l from-transparent to-gray-300"></div>
          </div>
        </motion.div>
      </div>

      {/* Floating decorative elements */}
      <div className="absolute top-20 left-10 w-4 h-4 bg-blue-200 rounded-full opacity-20 animate-pulse"></div>
      <div className="absolute bottom-20 right-10 w-6 h-6 bg-purple-200 rounded-full opacity-20 animate-pulse delay-1000"></div>
      <div className="absolute top-1/2 left-20 w-3 h-3 bg-pink-200 rounded-full opacity-20 animate-pulse delay-500"></div>
    </div>
  );
}