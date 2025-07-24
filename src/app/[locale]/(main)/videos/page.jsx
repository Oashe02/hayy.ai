"use client";

import React from "react";
import { motion } from "framer-motion";
import { Play, ArrowRight, Zap, Sparkles, Brain } from "lucide-react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { Boxes } from "@/components/ui/background-boxes";

// High-quality AI/tech related images from Unsplash
const videoThumbnails = [
	"https://d33609liqwio9r.cloudfront.net/2025-07-12T19:00:24.513Z-pexels-tara-winstead-8386440.jpg",
	"https://d33609liqwio9r.cloudfront.net/2025-07-12T19:02:07.990Z-pexels-shvets-production-7562130.jpg",
	"https://d33609liqwio9r.cloudfront.net/2025-07-12T19:03:48.872Z-pexels-thisisengineering-3861969.jpg",
	"https://d33609liqwio9r.cloudfront.net/2025-07-13T07:11:45.511Z-photo-1620712943543-bcc4688e7485.jpg",
	"https://d33609liqwio9r.cloudfront.net/2025-07-13T07:14:04.344Z-photo-1661956602139-ec64991b8b16.jpg",
	"https://d33609liqwio9r.cloudfront.net/2025-07-12T19:05:07.761Z-pexels-pavel-danilyuk-8439076.jpg",
];

export default function SuperAIVideoPage() {
	const t = useTranslations();
	const data = t.raw("AIVideos");

	const openVideo = (videoId) => {
		window.open(`https://www.youtube.com/watch?v=${videoId}`, "_blank");
	};

	return (
		<div
			className="min-h-screen bg-gradient-to-br from-[#040711] via-[#0a0a1a] to-[#1a0a2e] text-white"
			dir={t("locale") === "ar" ? "rtl" : "ltr"}
		>
			{/* Animated Background */}
			{/* <div className="fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-0 bg-[url('/images/grid.svg')] opacity-20"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#040711]/80"></div>
      </div> */}

			{/* Hero Section */}
			<div className="relative flex min-h-[calc(100vh-85px)] w-full items-center justify-center overflow-hidden bg-[#040711]">
				{/* Animated Background Boxes */}
				<div className="absolute inset-0 z-0">
					<Boxes />
				</div>

				{/* Hero Content with Image */}
				<div className="relative z-10 flex flex-col items-center justify-center gap-10 px-4 py-12 md:flex-row md:gap-20 md:px-12 md:py-24 w-full max-w-7xl">
					{/* Left: Text */}
					<div className="flex flex-col items-center md:items-start text-center md:text-left justify-center w-full">
						<div className="mb-4 flex items-center gap-2 rounded-full border border-[#c456f3]/30 bg-[#0d0d1d] px-5 py-2">
							<Brain className="h-5 w-5 text-purple-500" />
							<span className="text-sm font-semibold text-purple-500">
								{data.hero.badge}
							</span>
							<Sparkles className="h-5 w-5 text-purple-500" />
						</div>
						<h1 className="mb-4 text-4xl font-bold text-purple-400 sm:text-5xl md:text-6xl">
							{data.hero.title}
						</h1>
						<p className="max-w-3xl text-base text-gray-300 sm:text-lg">
							{data.hero.description}
						</p>
					</div>
					{/* Right: Image */}
					<div className="w-full max-w-md flex-shrink-0 flex items-center justify-center">
						<Image
							src="/Agentic Ai Robotic Process Automation.png"
							alt="AI Hero"
							width={400}
							height={400}
							className="rounded-2xl object-contain w-full h-auto"
							priority
						/>
					</div>
				</div>
			</div>

			{/* Video Grid */}
			<section className="px-4 py-12 sm:px-6 lg:px-8">
				<div className="mx-auto max-w-7xl">
					<div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
						{data.videos.map((video, index) => (
							<motion.div
								key={video.id}
								className="group relative cursor-pointer overflow-hidden rounded-2xl border border-gray-800/50 bg-gray-900 transition-all duration-500 hover:border-[#c456f3]/50"
								initial={{ opacity: 0, y: 30 }}
								animate={{ opacity: 1, y: 0 }}
								transition={{ duration: 0.5, delay: 0.1 + index * 0.1 }}
								whileHover={{
									y: -5,
									boxShadow:
										"0 20px 25px -5px rgba(196, 86, 243, 0.1), 0 10px 10px -5px rgba(196, 86, 243, 0.04)",
								}}
								onClick={() => openVideo(video.id)}
							>
								<div className="relative aspect-video">
									<Image
										src={video.thumbnail}
										alt={video.title}
										fill
										className="object-cover transition-transform duration-500 group-hover:scale-105"
									/>
									<div className="absolute inset-0 flex items-center justify-center bg-gradient-to-t from-black/80 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100">
										<div className="flex h-16 w-16 transform items-center justify-center rounded-full bg-gradient-to-r from-[#c456f3] to-[#8b5cf6] transition-transform duration-300 group-hover:scale-110">
											<Play className="ml-1 h-6 w-6 text-white" />
										</div>
									</div>
									<div className="absolute bottom-4 right-4 rounded-md bg-black/70 px-2 py-1 text-xs font-medium">
										{video.duration}
									</div>
								</div>
								<div className="p-6">
									<h3 className="mb-2 text-xl font-bold transition-colors duration-300 group-hover:text-[#c456f3]">
										{video.title}
									</h3>
									<p className="mb-4 line-clamp-2 text-sm text-gray-400">
										{video.description}
									</p>
									<div className="flex items-center text-sm text-gray-400 transition-colors duration-300 group-hover:text-white">
										{data.watchNow}
										<ArrowRight className="ml-2 h-4 w-4 transform transition-transform duration-300 group-hover:translate-x-1" />
									</div>
								</div>
							</motion.div>
						))}
					</div>
				</div>
			</section>

			{/* CTA Section */}
			<section className="px-4 py-20 sm:px-6 lg:px-8">
				<div className="mx-auto max-w-4xl text-center">
					<motion.div
						className="rounded-3xl border border-gray-800/50 bg-gray-900 p-8 shadow-2xl shadow-[#c456f3]/5 md:p-12"
						initial={{ opacity: 0, y: 30 }}
						whileInView={{ opacity: 1, y: 0 }}
						viewport={{ once: true }}
						transition={{ duration: 0.5 }}
					>
						<h2 className="mb-4 text-3xl font-bold sm:text-4xl">
							{data.cta.title}
						</h2>
						<p className="mx-auto mb-8 max-w-2xl text-lg text-gray-300">
							{data.cta.description}
						</p>
						<motion.button
							whileHover={{ scale: 1.05 }}
							whileTap={{ scale: 0.95 }}
							className="group relative transform overflow-hidden rounded-xl bg-purple-500 px-8 py-4 text-lg font-medium text-white transition-all duration-300 hover:from-[#c456f3] hover:to-[#b5a4b5]"
							onClick={() => window.open("https://youtube.com", "_blank")}
						>
							<span className="relative z-10 flex items-center justify-center">
								<Play className="mr-2 h-5 w-5" />
								{data.cta.button}
							</span>
							<span className="absolute inset-0 bg-gradient-to-r from-[#c456f3] to-[#8b5cf6] opacity-0 transition-opacity duration-300 group-hover:opacity-100"></span>
						</motion.button>
					</motion.div>
				</div>
			</section>
		</div>
	);
}
