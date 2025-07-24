"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import Image from "next/image";
import { HoverEffect } from "../services/ui/hover-effect";
import { Lens } from "../services/ui/lens-effect";
import { useTranslations } from "next-intl";

type HoverCardProps = {
	title: string;
	description: string;
	image: string;
};

const HoverCard: React.FC<HoverCardProps> = ({ title, description, image }) => (
	<div className="group relative h-[280px] w-full overflow-hidden rounded-xl bg-gray-900">
		{/* Background Image */}
		<Image
			src={image}
			alt={title}
			fill
			className="object-cover transition-opacity duration-500 group-hover:opacity-40"
		/>

		{/* Initial Dim Overlay */}
		<div className="absolute inset-0 z-10 rounded-xl bg-black/30 transition-opacity duration-500 group-hover:bg-black/20" />

		{/* Centered Title */}
		<div className="absolute inset-0 z-20 flex items-center justify-center px-6 text-center transition-opacity duration-500 group-hover:opacity-0">
			<h3 className="text-2xl font-semibold text-white">{title}</h3>
		</div>

		{/* Hidden Description */}
		<div className="absolute inset-0 z-20 flex flex-col justify-center p-6 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
			<h3 className="mb-2 text-xl font-semibold text-white">{title}</h3>
			<p className="text-sm text-gray-300">{description}</p>
		</div>
	</div>
);

export default function IntroductionSection() {
	const containerRef = useRef<HTMLDivElement>(null);
	const t = useTranslations();
	const data = t.raw("heroafer") as {
		mainHeading: string;
		subheading: string;
		description: string;
		leftCardTitle: string;
		leftCardDescription: string;
		rightTopCardTitle: string;
		rightTopCardDescription: string;
		rightBottomCardTitle: string;
		rightBottomCardDescription: string;
		halfImageAlt: string;
	};

	const { scrollYProgress } = useScroll({
		target: containerRef,
		offset: ["start end", "end start"],
	});

	const y = useTransform(scrollYProgress, [0, 1], [0, -50]);

	// Data for the cards
	const leftCardData = [
		{
			title: data.leftCardTitle,
			description: data.leftCardDescription,
			image: "https://d33609liqwio9r.cloudfront.net/2025-07-19T13:55:08.734Z-tools.webp",
		},
	];

	const rightTopCardData = [
		{
			title: data.rightTopCardTitle,
			description: data.rightTopCardDescription,
			image: "https://d33609liqwio9r.cloudfront.net/2025-07-19T13:32:42.746Z-complex%20and%20immersive%20.webp",
		},
	];

	const rightBottomCardData = [
		{
			title: data.rightBottomCardTitle,
			description: data.rightBottomCardDescription,
			image: "https://d33609liqwio9r.cloudfront.net/2025-07-19T13:58:35.494Z-ROI%20Driven%20solutions.webp",
		},
	];

	return (
		<section ref={containerRef} className="relative my-0 overflow-hidden" dir={t("locale") === "ar" ? "rtl" : "ltr"} style={{ fontFamily: t("locale") === "ar" ? "Amiri, serif" : "inherit" }}>
			{/* Removed floating particles animation */}
			<div className="bg-[#040711]">
				<div className="relative z-10 mx-auto max-w-7xl px-6 py-20">
					<div className="grid items-start gap-16 lg:grid-cols-2">
						{/* Left Content */}
						<motion.div
							initial={{ opacity: 0, x: -50 }}
							animate={{ opacity: 1, x: 0 }}
							transition={{ duration: 0.8 }}
							className="space-y-8"
						>
							{/* Main Heading */}
							<motion.div
								initial={{ opacity: 0, y: 20 }}
								animate={{ opacity: 1, y: 0 }}
								transition={{ duration: 0.6, delay: 0.2 }}
							>
								<h1 className="mb-8 bg-purple-500 bg-clip-text text-4xl font-bold leading-tight text-transparent md:text-5xl">
									{data.mainHeading}
								</h1>
							</motion.div>

							{/* Subheading and Description */}
							<motion.div
								initial={{ opacity: 0, y: 20 }}
								animate={{ opacity: 1, y: 0 }}
								transition={{ duration: 0.6, delay: 0.4 }}
								className="space-y-6"
							>
								<h2 className="text-2xl font-semibold leading-relaxed text-gray-200 md:text-3xl">
									{data.subheading}
								</h2>

								<p className="max-w-lg text-base font-normal leading-relaxed text-gray-400">
									{data.description}
								</p>
							</motion.div>

							{/* Bottom Left Card */}
							<motion.div
								initial={{ opacity: 0, y: 30 }}
								animate={{ opacity: 1, y: 0 }}
								transition={{ duration: 0.6, delay: 0.8 }}
								className="mt-12 rounded-xl space-y-9 bg-gray-900"
							>
								<HoverCard
									title={leftCardData[0].title}
									description={leftCardData[0].description}
									image={leftCardData[0].image}
								/>
							</motion.div>
						</motion.div>

						{/* Right Content */}
						<motion.div
							initial={{ opacity: 0, x: 50 }}
							animate={{ opacity: 2, x: 0 }}
							transition={{ duration: 0.8, delay: 0.4 }}
							className="md:mt-12 space-y-9"
						>
							{/* Top Right Card */}
							<motion.div
								initial={{ opacity: 0, y: 30 }}
								animate={{ opacity: 2, y: 0 }}
								transition={{ duration: 0.6, delay: 0.6 }}
							>
								<HoverCard
									title={rightTopCardData[0].title}
									description={rightTopCardData[0].description}
									image={rightTopCardData[0].image}
								/>
							</motion.div>

							{/* AI ROI Card */}
							<motion.div
								initial={{ opacity: 0, y: 30 }}
								animate={{ opacity: 1, y: 0 }}
								transition={{ duration: 0.6, delay: 1.0 }}
								className="mt-8 rounded-xl bg-gray-900"
							>
								<HoverCard
									title={rightBottomCardData[0].title}
									description={rightBottomCardData[0].description}
									image={rightBottomCardData[0].image}
								/>
							</motion.div>
						</motion.div>
					</div>
				</div>
				<div
					className="pointer-events-none absolute right-0 top-0 flex h-full w-96 items-center justify-end"
					style={{ right: "-3rem" }}
				>
					<div className="relative h-full w-96">
						<Image
							src="/assets/home/half-image.png"
							alt={data.halfImageAlt}
							fill
							className="object-cover"
						/>
					</div>
				</div>
			</div>
		</section>
	);
}