"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useTranslations } from "next-intl";

const hayyAIValues = [
	{
		title: "instantQAGuidance",
		description: "instantQAGuidanceDesc",
		image: "/assets/portfolio/hayyai3.webp",
	},
	{
		title: "humanLikeEngagement",
		description: "humanLikeEngagementDesc",
		image: "/assets/portfolio/hayyai1.webp",
	},
	{
		title: "automatedLeadQualification",
		description: "automatedLeadQualificationDesc",
		image: "/assets/portfolio/hayyai2.webp",
	},
	{
		title: "seamlessMeetingScheduling",
		description: "seamlessMeetingSchedulingDesc",
		image: "/assets/portfolio/hayyai4.webp",
	},
];

export const HayyAIAssistant = () => {
  const t = useTranslations("hayyAIAssistant");

  return (
    <section
      className="px-4 py-16 text-white sm:px-6 md:px-10"
      dir={t("locale") === "ar" ? "rtl" : "ltr"}
    >
      <div className="mx-auto max-w-5xl">
        <h1 className="mb-10 text-3xl font-bold sm:mb-14 sm:text-4xl md:mb-16 md:text-5xl">
          <span className="text-purple-400">{t("hayyAITitleHighlight")}</span> –{" "}
          {t("hayyAITitleMain")}
        </h1>
        <p className="mb-12 max-w-3xl text-base text-gray-300 sm:text-lg">
          {t("introText")}{" "}
          <span className="font-semibold text-purple-300">{t("hayyAIEmphasis")}</span>
          {t("introContinuation")}
        </p>
        <div className="flex flex-col gap-16 sm:gap-20">
          {hayyAIValues.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: idx * 0.15 }}
              className={`flex flex-col items-center gap-8 ${
                idx % 2 === 1
                  ? "md:flex-row-reverse md:gap-10 lg:gap-16"
                  : "md:flex-row md:gap-10 lg:gap-16"
              }`}
            >
              {/* Text */}
              <div className="w-full flex-1">
                <div className="mb-2 flex items-center">
                  <span className="mr-2 text-2xl font-bold text-purple-400 sm:text-3xl">
                    {idx + 1} |
                  </span>
                  <span className="text-xl font-bold sm:text-2xl md:text-3xl">
                    {t(item.title)}
                  </span>
                </div>
                <p className="max-w-xl text-sm text-gray-300 sm:text-base md:text-lg">
                  {t(item.description)}
                </p>
              </div>
              {/* Image */}
              <div className="mt-6 flex w-full flex-1 justify-center md:mt-0">
                <Image
                  src={item.image}
                  alt={t(item.title)}
                  width={500}
                  height={500}
                  className="w-108 h-72 rounded-xl bg-white/5 object-cover shadow-lg sm:h-40 sm:w-[32.4rem] md:h-48 md:w-[36rem]"
                />
              </div>
            </motion.div>
          ))}
        </div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-14 text-center"
        >
          <p className="mx-auto max-w-2xl text-base text-gray-400">
            <span className="font-semibold text-purple-300">{t("commitmentHighlight")}</span>{" "}
            {t("commitmentText")}
          </p>
        </motion.div>
      </div>
    </section>
  );
};
