"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence } from "framer-motion";
import { CanvasRevealEffect } from "@/components/ui/canvas-reveal-effect";
import { useTranslations } from "next-intl";

interface Capability {
	id: number;
	title: string;
	shortDescription: string;
	fullDescription: string;
	image: string;
	slug: string;
}

export default function CoreCapabilitiesSection() {
	const t = useTranslations();
	const data = t.raw("corecapabilities");

	return (
		<section
			className="bg-[#040711] px-2 py-8 sm:px-6 sm:py-12"
			dir={t("locale") === "ar" ? "rtl" : "ltr"}
			style={{ fontFamily: t("locale") === "ar" ? "Amiri, serif" : "inherit" }}
		>
			<div className="relative mx-auto max-w-7xl">
				{/* Header */}
				<motion.div
					initial={{ opacity: 0, y: 30 }}
					whileInView={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.6 }}
					viewport={{ once: true }}
					className="mb-16"
				>
					<h2 className="mb-4 bg-purple-500 bg-clip-text pb-4 text-4xl font-bold text-transparent md:text-5xl">
						{data.header}
					</h2>
					<p className="max-w-2xl text-lg text-gray-300">{data.subheader}</p>
				</motion.div>

				<div
					className="pointer-events-none absolute left-1/2 top-1/2 z-0 flex h-[300px] w-full max-w-[95vw] items-center justify-center sm:h-[400px] md:h-[520px] md:max-w-3xl lg:max-w-5xl"
					style={{ transform: "translate(-50%, -50%)" }}
				></div>
				{/* Capabilities Grid */}
				<div className="relative z-10">
					<div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
						{data.capabilities.map((capability: any, index: any) => (
							<CapabilityCard
								key={capability.id}
								capability={capability}
								index={index}
								learnMore={data.learnMore} // Pass learnMore as a prop
							/>
						))}
					</div>
					{/* Custom vertical scrollbar overlay (visual only, does not affect cards) */}
					<div className="pointer-events-none absolute right-0 top-0 z-30 h-full w-3">
						<div
							className="absolute right-1 top-10 rounded-full bg-[#8743B6] opacity-70"
							style={{ width: 8, height: 60 }}
						/>
					</div>
				</div>
			</div>
		</section>
	);
}

interface CapabilityCardProps {
	capability: Capability;
	index: number;
	learnMore: string;
}

function CapabilityCard({ capability, index, learnMore }: CapabilityCardProps) {
	const [isHovered, setIsHovered] = useState(false);

	return (
		<motion.div
			initial={{ opacity: 0, y: 50 }}
			whileInView={{ opacity: 1, y: 0 }}
			transition={{ duration: 0.6, delay: index * 0.1 }}
			viewport={{ once: true }}
			className="relative h-72 cursor-pointer overflow-hidden rounded-2xl bg-white shadow-lg sm:h-80"
			onMouseEnter={() => setIsHovered(true)}
			onMouseLeave={() => setIsHovered(false)}
		>
			{/* Image Section */}
			<div className="absolute inset-0 top-0 h-1/2 w-full">
				<Image
					src={capability.image || "/placeholder.svg"}
					alt={capability.title}
					fill
					className="object-cover"
					sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
				/>
			</div>

			{/* Aceternity CanvasRevealEffect as overlay on hover, no color/bg change */}
			<AnimatePresence>
				{isHovered && (
					<motion.div
						initial={{ opacity: 0 }}
						animate={{ opacity: 1 }}
						exit={{ opacity: 0 }}
						className="pointer-events-none absolute inset-0 z-10"
						style={{ mixBlendMode: "soft-light" }}
					>
						<CanvasRevealEffect
							animationSpeed={5.1}
							colors={[
								[168, 85, 247],
								[186, 47, 255],
							]}
							dotSize={7}
						/>
					</motion.div>
				)}
			</AnimatePresence>

			{/* Purple Text Section - Animated */}
			<motion.div
				className="absolute inset-x-0 bottom-0 p-3 text-white sm:p-6"
				style={{ backgroundColor: "#111827" }}
				animate={{
					height: isHovered ? "100%" : "50%",
				}}
				transition={{ duration: 0.4, ease: "easeInOut" }}
			>
				<div className="flex h-full flex-col">
					{/* Title - Always visible */}
					<h3 className="mb-3 text-lg font-semibold leading-tight">
						{capability.title}
					</h3>

					{/* Content Container */}
					<div className="relative z-20 flex-1">
						{/* Short Description - Default state */}
						<motion.div
							className="absolute inset-0"
							animate={{
								opacity: isHovered ? 0 : 1,
							}}
							transition={{ duration: 0.2 }}
						>
							<p className="text-sm leading-relaxed text-white/90">
								{capability.shortDescription}
							</p>
						</motion.div>

						{/* Full Description - Hover state */}
						<motion.div
							className="absolute inset-0"
							animate={{
								opacity: isHovered ? 1 : 0,
							}}
							transition={{ duration: 0.3, delay: isHovered ? 0.2 : 0 }}
						>
							<p className="mb-6 text-sm leading-relaxed text-white/90">
								{capability.fullDescription}
							</p>

							{/* Learn More Button */}
							<Link href={capability.slug}>
								<motion.button
									whileHover={{ y: -6 }}
									whileTap={{ scale: 0.97 }}
									className="rounded-full border border-white/30 px-4 py-2 text-sm font-medium text-white transition-colors duration-200 hover:bg-white/10"
									animate={{
										y: isHovered ? 0 : 20,
									}}
									transition={{ duration: 0.3, delay: isHovered ? 0.3 : 0 }}
								>
									{learnMore}
								</motion.button>
							</Link>
						</motion.div>
					</div>
				</div>
			</motion.div>

			{/* Border */}
			<div className="pointer-events-none absolute inset-0 rounded-2xl border border-gray-200" />
		</motion.div>
	);
}
