"use client";

import React from "react";
import { motion, Variants } from "framer-motion";

// A simple Play icon component
const PlayIcon = () => (
	<svg
		className="h-12 w-12 text-white"
		fill="currentColor"
		viewBox="0 0 20 20"
		xmlns="http://www.w3.org/2000/svg"
	>
		<path
			fillRule="evenodd"
			d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z"
			clipRule="evenodd"
		/>
	</svg>
);

// The main component, refactored to match the new screenshot.
const WhatIsSection = () => {
	// Animation variants for Framer Motion
	const sectionVariants: Variants = {
		hidden: { opacity: 0, y: 50 },
		visible: {
			opacity: 1,
			y: 0,
			transition: {
				duration: 0.8,
				ease: "easeOut",
				staggerChildren: 0.3,
			},
		},
	};

	const itemVariants: Variants = {
		hidden: { opacity: 0, y: 20 },
		visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
	};

	return (
		<section className="w-full bg-gray-50 px-4 py-20 sm:py-28">
			<motion.div
				className="relative mx-auto max-w-7xl overflow-hidden rounded-[30px] border-2 border-[#97E1E5] bg-white p-8 shadow-2xl shadow-gray-400/80 md:p-16"
				initial="hidden"
				whileInView="visible"
				viewport={{ once: true, amount: 0.2 }}
				variants={sectionVariants}
			>
				<div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
					<motion.div className="relative" variants={itemVariants}>
						<img
							src="https://i.ibb.co/7vXZzVj/tablet-ui.jpg"
							alt="AI real estate assistant on a tablet"
							className="h-auto w-full rounded-2xl object-cover"
							onError={(e) => {
								e.currentTarget.src =
									"https://placehold.co/600x400/e2e8f0/4a5568?text=Image+Not+Found";
								e.currentTarget.onerror = null;
							}}
						/>
						<div className="absolute inset-0 flex items-center justify-center rounded-2xl bg-black/20">
							<div className="flex h-24 w-24 transform cursor-pointer items-center justify-center rounded-full bg-[#97E1E5] backdrop-blur-sm transition-transform duration-300 hover:scale-110">
								<PlayIcon />
							</div>
						</div>
					</motion.div>

					{/* Right Column: Text Content */}
					<motion.div className="relative" variants={itemVariants}>
						<div className="absolute -left-16 -top-16 h-64 w-64 rounded-full bg-teal-100/50 opacity-80 blur-3xl filter"></div>

						<div className="relative z-10">
							<h2 className="text-4xl font-bold tracking-tight text-gray-700 sm:text-5xl">
								What Is Hayy.AI?
							</h2>
							<div className="mt-8 space-y-5 text-lg text-gray-500">
								<p>
									Hayy.AI is your always-on, intelligent real estate companion —
									built with advanced AI agents. It’s not just smart — it acts.
									It negotiates. It follows up.
								</p>
								<p>
									Whether you’re a first-time buyer, top agent, or developer —
									Hayy.AI helps you move faster, work smarter, and close better.
								</p>
							</div>
						</div>
					</motion.div>
				</div>
			</motion.div>
		</section>
	);
};

export default WhatIsSection;
