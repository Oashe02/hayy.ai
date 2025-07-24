"use client";

import React from "react";
import { motion } from "framer-motion";
import { CardBody, CardContainer, CardItem } from "@/components/ui/3d-card";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useTranslations } from "next-intl";

export const PortfolioIntro = () => {
  const t = useTranslations("portfolioIntro");

  return (
    <section
      className="relative flex w-full flex-col items-center justify-center overflow-hidden bg-black px-4 pt-20 sm:px-8 lg:px-20"
      dir={t("locale") === "ar" ? "rtl" : "ltr"}
    >
      {/* Video background with improved fitting */}
      <div className="absolute inset-0 h-full w-full overflow-hidden">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 h-auto min-h-full w-auto min-w-full object-cover opacity-30"
          style={{
            left: "50%",
            top: "50%",
            transform: "translate(-50%, -50%)",
          }}
        >
          <source src="/assets/portfolio/portfolio_vid4.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        <div className="absolute inset-0 bg-black/60" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl shadow-2xl"
          >
            {/* Featured image with perfect fit */}
            <Image
              src="/assets/portfolio/tech_img.jpeg"
              alt={t("imageAlt")}
              fill
              className="object-contain"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 right-6">
              <span className="mb-2 inline-block rounded-full bg-purple-500/80 px-3 py-1 text-xs font-medium text-white">
                {t("featuredProjects")}
              </span>
              <h3 className="text-xl font-bold text-white">{t("imageTitle")}</h3>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h2 className="mb-6 text-3xl font-bold text-white sm:text-4xl">
              {t("seeingIsBelieving")}
              <span className="text-purple-500">{t("believingHighlight")}</span>
            </h2>

            <p className="mb-8 text-lg text-gray-300">{t("description")}</p>

            <CardContainer className="inter-var w-full">
              <CardBody className="group/card relative h-auto w-full rounded-xl border border-purple-500/[0.2] bg-black/50 p-6 backdrop-blur-sm dark:hover:shadow-2xl dark:hover:shadow-purple-500/[0.1]">
                <CardItem translateZ="50" className="w-full">
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-purple-500 to-indigo-600">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-6 w-6 text-white"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M13 10V3L4 14h7v7l9-11h-7z"
                        />
                      </svg>
                    </div>
                    <div>
                      <h4 className="text-xl font-bold text-white">
                        {t("transformativeResults")}
                      </h4>
                      <p className="text-gray-400">{t("explorePortfolio")}</p>
                    </div>
                  </div>
                </CardItem>

                <div className="mt-8 flex justify-end">
                  {/* Updated button with home page style and animation */}
                  <CardItem translateZ={20}>
                    <motion.div whileHover={{ y: -6 }} whileTap={{ scale: 0.97 }}>
                      <Link href={`/${t("locale")}/insights`}>
                        <Button
                          size="lg"
                          className="rounded-full bg-white px-6 py-2 text-sm font-medium text-black hover:bg-gray-100"
                        >
                          {t("viewAllProjects")}
                        </Button>
                      </Link>
                    </motion.div>
                  </CardItem>
                </div>
              </CardBody>
            </CardContainer>
          </motion.div>
        </div>
      </div>
    </section>
  );
};