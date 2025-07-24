"use client";
import React from "react";
import { motion } from "framer-motion";
import { BackgroundBeams } from "@/components/ui/background-beams";
import Image from "next/image";

const containerVariants = {
	hidden: { opacity: 0, y: 40 },
	visible: {
		opacity: 1,
		y: 0,
		transition: {
			duration: 0.8,
			type: "spring" as const,
			bounce: 0.4,
		},
	},
};

export default function OurCultureSection() {
	return (
		<div className="relative flex min-h-[calc(100vh-85px)] items-center justify-center overflow-hidden bg-black py-8 sm:overflow-clip">
			{/* Animated Beams Background */}
			<BackgroundBeams className="pointer-events-none absolute inset-0 opacity-30" />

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
						<span className="block text-white">Learn About Our Culture</span>
						<span className="mt-2 block text-lg font-normal text-white sm:text-xl lg:text-2xl">
							<span className="text-xl text-purple-500 sm:text-2xl lg:text-3xl">
								We Build Together
							</span>{" "}
							Fueling Creativity, Growth & Connection.
						</span>
					</motion.h1>
					<motion.p
						className="max-w-xl text-base text-gray-300 sm:text-lg"
						initial={{ opacity: 0, y: 20 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.8, delay: 0.2 }}
					>
						At KLUGSYS, we&apos;re more than a team—we&apos;re a creative
						collective built on trust, curiosity, and breakthrough thinking. We
						welcome fresh perspectives—from interns to seasoned pros—who want to
						bring bold ideas to life. Whether you&apos;re reshaping PropTech or
						pioneering AI for real-world impact, your voice matters here.
					</motion.p>
				</div>
				{/* Right GIF Content */}
				<motion.div
					className="relative flex h-[240px] w-full items-center justify-center sm:h-[320px] md:col-span-5 lg:h-[380px]"
					initial={{ opacity: 0, scale: 0.95 }}
					animate={{ opacity: 1, scale: 1 }}
					transition={{ duration: 0.8, delay: 0.4 }}
				>
					<motion.div
						initial={{ y: 0 }}
						animate={{ y: [0, -10, 0] }}
						transition={{
							repeat: Infinity,
							duration: 5,
							ease: "easeInOut",
						}}
						className="absolute inset-0 overflow-hidden rounded-xl shadow-lg"
					>
						<Image
							src="https://d33609liqwio9r.cloudfront.net/2025-07-19T11:50:09.028Z-your-personal-ai-assistant-making-the-future-of-t-2024-12-07-01-17-02-utc%20(1).webp"
							alt="KLUGSYS Team Brainstorming"
							width={600}
							height={380}
							className="h-full w-full rounded-xl object-cover"
							priority
						/>
						<div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
					</motion.div>
				</motion.div>
			</div>
		</div>
	);
}
