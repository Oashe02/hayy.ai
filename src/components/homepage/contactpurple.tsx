import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";

export default function ContactPurple() {
    const t = useTranslations("contactPurple");

    return (
        <section
            className="relative min-h-[400px] w-full overflow-hidden bg-gradient-to-br from-[#2a1857] via-[#2dd4bf] to-[#b721ff] px-4 py-4 pb-0 sm:min-h-[480px] sm:px-6 sm:pb-0 sm:pt-8 lg:min-h-[600px] lg:px-8 lg:pt-8"
            dir={t("locale") === "ar" ? "rtl" : "ltr"}
        >
            {/* Wavy Top Shape */}
            <div className="absolute left-0 top-0 w-full" style={{ zIndex: 2 }}>
                <svg
                    viewBox="0 0 1440 180"
                    className="h-auto w-full"
                    preserveAspectRatio="none"
                >
                    <path
                        d="M0,0 L580,0 Q600,0 600,20 L600,25 Q600,45 620,45 L880,45 Q900,45 900,65 L900,70 Q900,90 920,90 L1180,90 Q1200,90 1200,110 L1200,115 Q1200,135 1220,135 L1440,135 L1440,0 Z"
                        fill="#000"
                    />
                </svg>
            </div>

            <div className="relative z-10 mx-auto max-w-7xl pb-0 pt-4 sm:pt-6 lg:pt-8">
                <div className="grid min-h-[320px] items-end gap-6 sm:min-h-[480px] lg:min-h-[600px] lg:grid-cols-2 lg:gap-12">
                    {/* Left: Text Content */}
                    <div className="relative z-10 space-y-4 pb-8 sm:space-y-6 sm:pb-10 lg:pb-12">
                        <div className="flex items-center gap-3">
                            <div className="h-0.5 w-8 bg-[#1B1D26] sm:w-12"></div>
                            <span className="text-xs font-medium uppercase tracking-wider text-white/80 sm:text-sm">
                                {t("getStartedLabel")}
                            </span>
                        </div>

                        <h2 className="text-2xl font-bold leading-tight text-white sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl">
                            {t("letsCreatePart1")}<br />
                            {t("letsCreatePart2")}
                        </h2>

                        <p className="max-w-xl text-justify text-sm leading-relaxed text-white/80 sm:text-base lg:text-lg">
                            {t("descriptionPart1")}{" "}
                            <strong>{t("descriptionEmphasis")}</strong>
                            {t("descriptionPart2")}
                        </p>
                        {/* <Link href={`/${t("locale")}/contact-us`}></Link> */}
                        <Link href={`/${t("locale")}/`}>
                            <motion.button
                                whileHover={{ y: -6, scale: 1.04 }}
                                transition={{ type: "spring", stiffness: 300, damping: 15 }}
                                className="mt-6 flex items-center gap-2 rounded-full bg-gray-200 px-6 py-2 text-sm font-semibold text-black shadow-lg hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-400 sm:mt-8 sm:px-8 sm:py-3 sm:text-base"
                            >
                                {t("contactUs")}
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    strokeWidth={2}
                                    stroke="currentColor"
                                    className="h-4 w-4 sm:h-5 sm:w-5"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        d="M17.25 6.75L21 12m0 0l-3.75 5.25M21 12H3"
                                    />
                                </svg>
                            </motion.button>
                        </Link>
                    </div>

                    {/* Right: Robot Image */}
                    <div className="relative flex items-end justify-center sm:-mt-24 lg:-mt-36 lg:justify-end">
                        <div className="relative z-10 flex h-full items-end">
                            <Image
                                src="https://d33609liqwio9r.cloudfront.net/2025-07-23T15:43:11.770Z-salehome__1_-removebg-preview.png"
                                alt={t("imageAlt")}
                                width={400}
                                height={500}
                                className="h-48 w-full max-w-xs object-contain sm:h-72 sm:max-w-sm md:max-w-md lg:-mt-60 lg:h-[85vh] lg:max-w-lg xl:max-w-2xl"
                                priority
                            />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}