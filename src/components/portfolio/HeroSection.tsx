"use client";

import React from "react";
import { motion } from "framer-motion";
import { Boxes } from "@/components/ui/background-boxes";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useTranslations } from "next-intl";

export const PortfolioHero = () => {
  const t = useTranslations("portfolio");

  return (
    <div
      className="relative flex min-h-[calc(90vh-85px)] items-center justify-center overflow-hidden bg-black py-8 sm:overflow-clip"
      dir={t("locale") === "ar" ? "rtl" : "ltr"}
    >
      {/* Animated Boxes Background */}
      <Boxes />
      {/* Hero Content */}
      <div className="relative z-10 grid w-full max-w-7xl grid-cols-1 items-center gap-8 px-4 sm:px-6 md:grid-cols-12 md:px-8">
        {/* Left Text Content */}
        <div className="space-y-6 text-center md:col-span-7 md:text-left">
          <motion.h1
            className="text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="block text-purple-200">{t("title1")}</span>
            <span className="block text-white">{t("title2")}</span>
          </motion.h1>
          <motion.p
            className="max-w-xl text-base text-gray-300 sm:text-lg"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {t("description")}
          </motion.p>
          <motion.div
            className="flex flex-col items-center justify-center gap-4 sm:flex-row md:justify-start"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <motion.div whileHover={{ y: -6 }} whileTap={{ scale: 0.97 }}>
              <Link href={`/${t("locale")}/case-studies/`}>
                <Button className="rounded-full bg-white px-6 py-3 text-sm font-medium text-black hover:bg-gray-100 sm:px-8 sm:text-base">
                  {t("exploreCaseStudies")}
                </Button>
              </Link>
            </motion.div>
            <motion.div whileHover={{ y: -6 }} whileTap={{ scale: 0.97 }}>
              <Link href={`/${t("locale")}/contact-us/`}>
                <Button
                  variant="outline"
                  className="rounded-full border-purple-500 bg-transparent px-6 py-3 text-sm font-medium text-purple-400 hover:bg-purple-500 hover:text-white sm:px-8 sm:text-base"
                >
                  {t("contactUs")}
                </Button>
              </Link>
            </motion.div>
          </motion.div>
        </div>
        {/* Right Video Content */}
        <motion.div
          className="relative h-[240px] w-full sm:h-[320px] md:col-span-5 lg:h-[380px]"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <motion.div
            initial={{ y: 0 }}
            animate={{ y: [0, -10, 0] }}
            transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
            className="absolute inset-0 overflow-hidden rounded-xl shadow-lg"
          >
            <video
              autoPlay
              loop
              muted
              playsInline
              className="h-full w-full object-cover"
            >
              <source src="/assets/portfolio/herovid.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};