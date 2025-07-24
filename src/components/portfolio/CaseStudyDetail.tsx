"use client";

import React, { useRef } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { ChevronRight } from "lucide-react";
import { SparklesCore } from "@/components/ui/sparkles";
import Link from "next/link";
import { useTranslations } from "next-intl";

export const CaseStudyDetail = () => {
	const sectionRef = useRef(null);
	const scrollableRef = useRef(null);
	const t = useTranslations("caseStudyDetail");

	return (
		<section
			className="w-full px-4 py-16 text-white sm:px-8"
			dir={t("locale") === "ar" ? "rtl" : "ltr"}
		>
			<div className="mx-auto max-w-7xl lg:flex lg:gap-8">
				{/* Left Column */}
				<div className="sticky top-8 mb-10 h-fit w-full lg:mb-0 lg:w-1/2">
					<motion.h2
						initial={{ opacity: 0, y: 40, letterSpacing: "-0.05em" }}
						whileInView={{ opacity: 1, y: 0, letterSpacing: "0.01em" }}
						viewport={{ once: true }}
						transition={{ duration: 1, ease: "easeOut" }}
						className="mb-6 text-3xl font-extrabold tracking-tight sm:text-5xl"
					>
						{t("titleMain")}{" "}
						<span className="animate-gradient-x bg-purple-500 bg-clip-text text-transparent">
							{t("titleHighlight")}
						</span>
					</motion.h2>
					<motion.p
						initial={{ opacity: 0, y: 20 }}
						whileInView={{ opacity: 1, y: 0 }}
						viewport={{ once: true }}
						transition={{ duration: 1, delay: 0.2 }}
						className="mb-6 max-w-3xl text-lg text-gray-300"
					>
						{t("subtitle")}
					</motion.p>
					<div className="relative h-[176px] w-full sm:h-[240px] md:h-[288px] lg:h-[320px] xl:h-[360px]">
						<Image
							src="/ai3.gif"
							alt={t("imageAlt")}
							fill
							className="object-contain"
							priority
						/>
					</div>
				</div>

				{/* Right Column */}
				<div className="w-full space-y-6 lg:w-1/2">
					<div className="flex flex-1 flex-col">
						<motion.div
							initial={{ opacity: 0, y: 30 }}
							whileInView={{ opacity: 1, y: 0 }}
							viewport={{ once: true }}
							transition={{ duration: 0.8, delay: 0.1 }}
							className="space-y-8"
						>
							<div>
								<h3 className="mb-4 text-2xl font-bold text-white sm:text-3xl">
									{t("sectionTitle")}
								</h3>
								<div className="mb-6 flex flex-wrap gap-3">
									{["Manufacturing", "Supply Chain", "AI Orchestration"].map(
										(tag) => (
											<span
												key={tag}
												className="rounded-full border border-white/10 bg-[#24395766] px-3 py-1 text-xs font-medium text-gray-200 shadow-sm"
											>
												{tag}
											</span>
										),
									)}
								</div>
							</div>

							<div>
								<h4 className="mb-2 text-lg font-semibold text-purple-300">
									{t("clientLabel")}
								</h4>
								<p className="text-gray-300">{t("client")}</p>
							</div>
							<div>
								<h4 className="mb-2 text-lg font-semibold text-purple-300">
									{t("challengeLabel")}
								</h4>
								<p className="text-gray-300">{t("challenge")}</p>
							</div>
							<div>
								<h4 className="mb-2 text-lg font-semibold text-purple-300">
									{t("solutionLabel")}
								</h4>
								<p className="mb-4 text-gray-300">{t("solutionPart1")}</p>
								<p className="text-gray-300">{t("solutionPart2")}</p>
							</div>
							<div>
								<h4 className="mb-2 text-lg font-semibold text-purple-300">
									{t("technologiesLabel")}
								</h4>
								<ul className="list-disc space-y-1 pl-6 text-gray-300">
									<li>{t("tech1")}</li>
									<li>{t("tech2")}</li>
									<li>{t("tech3")}</li>
									<li>{t("tech4")}</li>
									<li>{t("tech5")}</li>
								</ul>
							</div>
							<div>
								<h4 className="mb-4 text-lg font-semibold text-purple-300">
									{t("resultsLabel")}
								</h4>
								<div className="grid grid-cols-2 gap-4">
									<motion.div
										whileHover={{ scale: 1.06, boxShadow: "0 0 24px #a855f7" }}
										className="rounded-xl border bg-[#24395766] p-4 text-center transition-all duration-300"
									>
										<span className="mb-1 block text-3xl font-bold text-white">
											18%
										</span>
										<span className="text-sm text-gray-300">{t("result1")}</span>
									</motion.div>
									<motion.div
										whileHover={{ scale: 1.06, boxShadow: "0 0 24px #6366f1" }}
										className="rounded-xl border bg-[#24395766] p-4 text-center transition-all duration-300"
									>
										<span className="mb-1 block text-3xl font-bold text-white">
											25%
										</span>
										<span className="text-sm text-gray-300">{t("result2")}</span>
									</motion.div>
									<motion.div
										whileHover={{ scale: 1.06, boxShadow: "0 0 24px #ec4899" }}
										className="rounded-xl border bg-[#24395766] p-4 text-center transition-all duration-300"
									>
										<span className="mb-1 block text-3xl font-bold text-white">
											15%
										</span>
										<span className="text-sm text-gray-300">{t("result3")}</span>
									</motion.div>
									<motion.div
										whileHover={{ scale: 1.06, boxShadow: "0 0 24px #6366f1" }}
										className="rounded-xl border bg-[#24395766] p-4 text-center transition-all duration-300"
									>
										<span className="mb-1 block text-3xl font-bold text-white">
											60%
										</span>
										<span className="text-sm text-gray-300">{t("result4")}</span>
									</motion.div>
								</div>
							</div>
							<div className="mt-6 rounded-xl border border-[#24395766] bg-[#00000066] p-6">
								<h4 className="mb-2 text-lg font-semibold text-white">
									{t("takeawayLabel")}
								</h4>
								<p className="text-gray-300">{t("takeaway")}</p>
							</div>
						</motion.div>
						{/* Animated Button */}
						<motion.div
							initial={{ opacity: 0, y: 30 }}
							whileInView={{ opacity: 1, y: 0 }}
							viewport={{ once: true }}
							transition={{ duration: 0.7, delay: 0.5 }}
							className="flex justify-center pt-8"
						>
							<motion.div whileHover={{ y: -6 }} whileTap={{ scale: 0.97 }}>
								<Link href={`/${t("locale")}/case-studies/`}>
									<Button
										size="lg"
										className="rounded-full bg-white px-8 py-3 font-semibold text-black shadow transition-all duration-300 hover:bg-gray-100"
									>
										<span>{t("viewMore")}</span>
										<ChevronRight size={18} className="ml-2" />
									</Button>
								</Link>
							</motion.div>
						</motion.div>
					</div>
				</div>
			</div>
		</section>
	);
};