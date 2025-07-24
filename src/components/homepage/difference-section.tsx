"use client";
import { motion } from "framer-motion";
import { ArrowUpRightSquare } from "lucide-react";
import { useState } from "react";
import Image from "next/image";
import { GlowingEffect } from "../services/ui/glowing-effect";
import { Meteors } from "../services/ui/meteor";
import { Lens } from "../services/ui/lens-effect";
import ContactSection from "./contact-section";
import { useTranslations } from "next-intl";

const differenceCards = [
	{
		id: 1,
		title: "Focus on Quantifiable Outcomes",
		description:
			"We set success metrics upfront, track progress rigorously, and deliver measurable business impact.",
		size: "medium",
		hasButton: true,
		image:"https://d33609liqwio9r.cloudfront.net/2025-07-19T14:58:10.814Z-ai-image1.webp",
	},
	{
		id: 2,
		title: "Security & Ethics by Design",
		description:
			"Implement comprehensive security measures to protect your digital assets and ensure compliance.",
		size: "medium",
		hasImage: true,
		hasButton: true,
		image: "https://d33609liqwio9r.cloudfront.net/2025-07-19T15:00:57.444Z-ai-img3.jpeg",
	},
	{
		id: 3,
		title: "Elite Expertise",
		description:
			"Our team combines decades of experience across AI, software development, and enterprise architecture.",
		size: "medium",
		hasButton: true,
		image: "https://d33609liqwio9r.cloudfront.net/2025-07-19T15:03:41.775Z-ai-img7.jpeg",
	},
	{
		id: 4,
		title: "Deep Visualization",
		description:
			"We bring complex data to life through advanced visualization techniques and immersive experiences.",
		size: "medium",
		hasButton: true,
		image: "https://d33609liqwio9r.cloudfront.net/2025-07-19T15:06:38.019Z-ai-img4.jpeg",
	},
	{
		id: 5,
		title: "Proven, Transparent Methodologies",
		description:
			"Our battle-tested processes ensure predictable outcomes, clear communication, and seamless project delivery.",
		size: "medium",
		hasButton: true,
		image: "https://d33609liqwio9r.cloudfront.net/2025-07-19T15:10:01.161Z-ai-img5.webp",
	},
	{
		id: 6,
		title: "Holistic Digital Partner",
		description:
			"From strategy to implementation, we're your comprehensive technology partner for end-to-end digital transformation.",
		size: "medium",
		hasButton: true,
		image: "https://d33609liqwio9r.cloudfront.net/2025-07-19T15:12:36.260Z-ai-img6.webp",
	},
];
interface DifferenceCard {
	id: number;
	title: string;
	description: string;
	size: "small" | "medium" | "large";
	hasButton: boolean;
	hasImage?: boolean;
	image: string;
}

export default function KlugsysDifference() {
	const t = useTranslations();
	const data = t.raw("klugsysdifference") as {
		header: string;
		subheader1: string;
		subheader2: string;
		differenceCards: DifferenceCard[];
		learnMore: string;
	};

	return (
		<div className="relative min-h-screen overflow-hidden bg-[#040711]" dir={t("locale") === "ar" ? "rtl" : "ltr"} style={{ fontFamily: t("locale") === "ar" ? "Amiri, serif" : "inherit" }}>
			<section className="relative overflow-hidden px-4 py-5 sm:px-6 sm:py-5 lg:py-5">
				<div className="relative z-10 mx-auto max-w-7xl">
					<motion.div
						initial={{ opacity: 0, y: 30 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.8 }}
						className="mb-16 flex flex-col gap-8 sm:mb-20 lg:mb-28 lg:flex-row lg:justify-center"
					>
						<div className="w-full lg:w-1/2">
							<h2 className="mb-4 bg-purple-500 bg-clip-text text-3xl font-bold text-transparent sm:mb-6 sm:text-4xl md:text-5xl">
								{data.header}
							</h2>
							<div className="grid items-start gap-6 md:grid-cols-2 lg:gap-8">
								<p className="text-lg font-semibold leading-relaxed text-gray-300 sm:text-xl">
									{data.subheader1}
								</p>
							</div>
						</div>
						<div className="w-full lg:w-1/2">
							<p className="text-lg leading-relaxed text-gray-300 sm:text-xl lg:text-2xl">
								{data.subheader2}
							</p>
						</div>
					</motion.div>

					{/* Bento Grid */}
					<div className="z-10 mb-3 grid grid-cols-1 gap-4 sm:mb-5 sm:gap-6 md:grid-cols-2 lg:mb-5 lg:grid-cols-3">
						{data.differenceCards.map((card, index) => (
							<DifferenceCard key={card.id} card={card} index={index} learnMore={data.learnMore} />
						))}
					</div>
				</div>
			</section>
			{/* Glowing Circle Gradient Overlay */}
			<div className="pointer-events-none absolute inset-0 z-0 flex items-center justify-center">
				<div className="relative h-[600px] w-[600px] sm:h-[750px] sm:w-[750px] lg:h-[900px] lg:w-[900px]">
					<Image
						src="/assets/home/circle-gradient.png"
						alt="Circle Gradient"
						fill
						className="object-contain opacity-60 blur-2xl"
						priority
					/>
				</div>
			</div>
			<div>
				<ContactSection />
			</div>
		</div>
	);
}

interface DifferenceCardProps {
	card: DifferenceCard;
	index: number;
	learnMore: string;
}

function DifferenceCard({ card, index, learnMore }: DifferenceCardProps) {
	const [isHovering, setIsHovering] = useState(false);

	const sizeClasses = {
		small: "col-span-1 row-span-1 min-h-[180px] sm:min-h-[200px]",
		medium: "col-span-1 row-span-1 min-h-[200px] sm:min-h-[240px]",
		large:
			"col-span-1 md:col-span-2 lg:col-span-1 row-span-1 min-h-[240px] sm:min-h-[280px] lg:row-span-2 lg:min-h-[320px]",
	};

	const negativeMargin = card.id === 2 || card.id === 5 ? "lg:-top-20" : "";

	return (
		<motion.div
			initial={{ opacity: 0, y: 50 }}
			whileInView={{ opacity: 1, y: 0 }}
			transition={{ duration: 0.6, delay: index * 0.1 }}
			viewport={{ once: true }}
			className={`group relative ${sizeClasses[card.size as keyof typeof sizeClasses]} ${negativeMargin}`}
		>
			<motion.div
				whileHover={{ scale: 1.02, y: -5 }}
				className="relative h-full overflow-hidden rounded-2xl border border-gray-700/50 bg-gray-900 p-4 backdrop-blur-sm sm:p-6"
			>
				<GlowingEffect
					proximity={100}
					spread={30}
					blur={2}
					movementDuration={1.5}
					borderWidth={2}
				/>
				<Meteors number={6} />

				{/* Background Image */}
				<Image
					src={card.image || "/placeholder.svg"}
					alt={card.title}
					fill
					className="absolute inset-0 z-0 rounded-2xl object-cover transition-opacity duration-300 group-hover:opacity-30"
				/>
				<div className="absolute inset-0 z-10 rounded-2xl bg-black/40" />

				{/* Centered Title (Visible initially, fades out on hover) */}
				<div className="absolute inset-0 z-10 flex items-center justify-center px-4 text-center transition-opacity duration-300 group-hover:opacity-0">
					<h3 className="text-xl font-semibold text-white sm:text-2xl">
						{card.title}
					</h3>
				</div>

				{/* Details on Hover */}
				<div className="absolute inset-0 z-20 flex flex-col justify-center p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100 sm:p-6">
					<h3 className="mb-2 text-lg font-semibold text-white">
						{card.title}
					</h3>
					<p className="mb-4 text-sm text-gray-300">{card.description}</p>
					<div className="mt-auto flex justify-end">
						<motion.button
							whileHover={{ x: 5 }}
							className="flex gap-2 text-xs font-medium text-white transition-colors duration-300 sm:text-sm"
						>
							<span>{learnMore}</span>
							<Image
								src="/assets/home/arrow-upward.svg"
								alt="Arrow Upward"
								width={14}
								height={14}
								className="sm:h-4 sm:w-4"
							/>
						</motion.button>
					</div>
				</div>

				{/* Optional gradient overlay if you want */}
				{card.hasImage && (
					<div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-purple-500/10 to-blue-500/10" />
				)}
			</motion.div>
		</motion.div>
	);
}