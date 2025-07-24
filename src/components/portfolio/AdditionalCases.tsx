"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { BackgroundBeams } from "@/components/ui/background-beams";
import { Button } from "@/components/ui/button";
import { CardContainer, CardBody, CardItem } from "@/components/ui/3d-card";
import Link from "next/link";
import { useTranslations } from "next-intl";

const caseStudies = [
	{
		title: "healthcareAIAssistant",
		industry: "Healthcare",
		description: "healthcareAIAssistantDesc",
		results: "healthcareAIAssistantResults",
		media: {
			type: "image",
			src: "/assets/portfolio/additional_case2.jpeg",
		},
	},
	{
		title: "retailCustomerExperience",
		industry: "Retail",
		description: "retailCustomerExperienceDesc",
		results: "retailCustomerExperienceResults",
		media: {
			type: "image",
			src: "/assets/portfolio/additional_case1.jpeg",
		},
	},
	{
		title: "financialRiskAssessment",
		industry: "Finance",
		description: "financialRiskAssessmentDesc",
		results: "financialRiskAssessmentResults",
		media: {
			type: "image",
			src: "/assets/portfolio/additional_case3.jpeg",
		},
	},
];

export const AdditionalCases = () => {
	const sectionRef = useRef(null);
	const isInView = useInView(sectionRef, { once: false, margin: "-100px" });
	const t = useTranslations("additionalCases");

	return (
		<section
			ref={sectionRef}
			className="relative w-full overflow-hidden bg-black px-4 py-8 text-white sm:px-8 lg:px-20"
			dir={t("locale") === "ar" ? "rtl" : "ltr"}
		>
			<BackgroundBeams className="z-0" />

			<div className="relative z-10 mx-auto max-w-7xl">
				<motion.div
					initial={{ opacity: 0, y: 20 }}
					animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
					transition={{ duration: 0.6 }}
					className="mb-6 text-center"
				>
					<h2 className="mb-2 text-3xl font-bold sm:text-4xl">
						{t("solutionsTitle")}{" "}
						<span className="text-purple-500">{t("solutionsHighlight")}</span>
					</h2>
					<p className="mx-auto max-w-2xl text-lg text-gray-400">
						{t("solutionsDescription")}
					</p>
				</motion.div>

				<div className="grid grid-cols-1 gap-8 md:grid-cols-3">
					{caseStudies.map((study, index) => (
						<CardContainer key={index} className="inter-var h-full w-full">
							<CardBody className="group/card relative flex h-full flex-col overflow-hidden rounded-2xl border bg-[#1e244478] p-0 transition-all duration-300 hover:border-purple-500/50">
								<CardItem translateZ={40} className="relative h-56 w-full">
									<Image
										src={study.media.src}
										alt={t(study.title)}
										fill
										className="rounded-t-2xl object-cover"
										priority={index === 0}
									/>
									<div className="absolute inset-0 rounded-t-2xl bg-gradient-to-t from-black/90 via-black/50 to-transparent" />
									<div className="absolute bottom-4 left-4 rounded-full border-[#24395766] px-3 py-1 text-xs font-medium text-white shadow">
										{study.industry}
									</div>
								</CardItem>
								<div className="flex flex-1 flex-col p-6">
									<CardItem translateZ={20}>
										<h3 className="mb-3 text-xl font-bold text-white transition-colors duration-300 group-hover:text-purple-300">
											{t(study.title)}
										</h3>
									</CardItem>
									<CardItem translateZ={10}>
										<p className="mb-4 text-sm text-gray-400">
											{t(study.description)}
										</p>
									</CardItem>
									<CardItem translateZ={8}>
										<div className="mb-4 rounded-lg border border-purple-500/20 bg-[#24395766] p-4">
											<h4 className="mb-1 text-sm font-medium text-white">
												{t("keyResults")}
											</h4>
											<p className="text-sm text-gray-100">{t(study.results)}</p>
										</div>
									</CardItem>
									{/* <div className="mt-auto">
										<CardItem translateZ={12}>
											<motion.button
												whileHover={{ y: -6 }}
												whileTap={{ scale: 0.97 }}
												className="flex items-center text-white hover:text-purple-300 text-sm font-medium group/btn transition-all"
											>
												<span>Read full case study</span>
												<ArrowRight
													size={16}
													className="ml-2 transform group-hover/btn:translate-x-1 transition-transform"
												/>
											</motion.button>
										</CardItem>
									</div> */}
								</div>
							</CardBody>
						</CardContainer>
					))}
				</div>

				<div className="mt-10 text-center">
					<motion.div
						initial={{ opacity: 0, y: 10 }}
						animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
						transition={{ duration: 0.4, delay: 0.6 }}
					>
						<motion.div whileHover={{ y: -6 }} whileTap={{ scale: 0.97 }}>
							<Link href={`/${t("locale")}/case-studies/`}>
								<Button className="rounded-full bg-white px-8 py-3 font-semibold text-black shadow transition-all duration-300 hover:bg-gray-100">
									{t("viewAll")}
								</Button>
							</Link>
						</motion.div>
					</motion.div>
				</div>
			</div>
		</section>
	);
};
