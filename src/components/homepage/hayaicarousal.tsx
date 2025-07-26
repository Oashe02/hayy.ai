"use client";

import React from "react";
import { motion, Variants } from "framer-motion";
import { Button } from "../ui/button";

const ActivityIcon = () => (
	<svg
		width="28"
		height="28"
		viewBox="0 0 24 24"
		fill="none"
		xmlns="http://www.w3.org/2000/svg"
		stroke="#213D39"
		strokeWidth="2"
		strokeLinecap="round"
		strokeLinejoin="round"
	>
		<polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline>
	</svg>
);

const ShuffleIcon = () => (
	<svg
		width="28"
		height="28"
		viewBox="0 0 24 24"
		fill="none"
		xmlns="http://www.w3.org/2000/svg"
		stroke="#213D39"
		strokeWidth="2"
		strokeLinecap="round"
		strokeLinejoin="round"
	>
		<polyline points="16 3 21 3 21 8"></polyline>
		<line x1="4" y1="20" x2="21" y2="3"></line>
		<polyline points="21 16 21 21 16 21"></polyline>
		<line x1="15" y1="15" x2="21" y2="21"></line>
		<line x1="4" y1="4" x2="9" y2="9"></line>
	</svg>
);

const TrendingUpIcon = () => (
	<svg
		width="28"
		height="28"
		viewBox="0 0 24 24"
		fill="none"
		xmlns="http://www.w3.org/2000/svg"
		stroke="#213D39"
		strokeWidth="2"
		strokeLinecap="round"
		strokeLinejoin="round"
	>
		<polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline>
		<polyline points="17 6 23 6 23 12"></polyline>
	</svg>
);

const SendIcon = () => (
	<svg
		width="28"
		height="28"
		viewBox="0 0 24 24"
		fill="none"
		xmlns="http://www.w3.org/2000/svg"
		stroke="#213D39"
		strokeWidth="2"
		strokeLinecap="round"
		strokeLinejoin="round"
	>
		<line x1="22" y1="2" x2="11" y2="13"></line>
		<polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
	</svg>
);

const features = [
	{
		icon: <ActivityIcon />,
		title: "3 Months Free Access",
		description:
			"Get full access to the Professional Plan at no cost during the early access phase.",
	},
	{
		icon: <ShuffleIcon />,
		title: "Early Launch Entry",
		description:
			"Use Hayy.AI before the public — get ahead of the market with exclusive tools.",
	},
	{
		icon: <TrendingUpIcon />,
		title: "Priority Support & Onboarding",
		description:
			"Enjoy faster setup and expert assistance to make the most of every feature.",
	},
	{
		icon: <SendIcon />,
		title: "Influence Future Features",
		description:
			"Your input helps shape how Hayy.AI evolves — be part of building the future.",
	},
];

const FeatureCard = ({
	icon,
	title,
	description,
}: {
	icon: React.ReactNode;
	title: string;
	description: string;
}) => (
	<motion.div
		className="h-full bg-white p-6"
		variants={{
			hidden: { opacity: 0, y: 30 },
			visible: { opacity: 1, y: 0 },
		}}
	>
		<div className="mb-5 flex h-14 w-14 items-center justify-center rounded-lg border border-[#22B1B7] bg-gray-100/80">
			{icon}
		</div>
		<h3 className="text-lg font-bold text-[#213D39]">{title}</h3>
		<p className="mt-2 text-sm font-light text-[#213D39]">{description}</p>
	</motion.div>
);

// --- Main Section Component ---
const EarlyBirdSection = () => {
	const sectionVariants: Variants = {
		hidden: { opacity: 0, y: 50 },
		visible: {
			opacity: 1,
			y: 0,
			transition: {
				duration: 0.8,
				ease: "easeOut",
				staggerChildren: 0.2,
			},
		},
	};

	return (
		<section className="w-full bg-gray-100/70 px-4 py-24 sm:py-32">
			<motion.div
				className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl border-2 border-[#44DDE480] bg-white p-8 shadow-2xl shadow-gray-200/70 md:p-12 lg:p-16"
				initial="hidden"
				whileInView="visible"
				viewport={{ once: true, amount: 0.2 }}
				variants={sectionVariants}
			>
				{/* Top Section */}
				<div className="mx-auto grid max-w-5xl grid-cols-1 items-center justify-center gap-12 lg:grid-cols-2 lg:gap-4">
					{/* Left Column */}
					<motion.div variants={sectionVariants}>
						<h1 className="text-4xl font-bold tracking-tight text-gray-900 lg:text-5xl">
							Join The Hayy.AI Early Bird Program
						</h1>
						<div className="mt-6 inline-block text-xl font-semibold text-[#4A4D54]">
							The AI Companion Real Estate Agents Have Been Waiting For
						</div>
						<p className="mt-6 text-lg text-[#5A5F6C]">
							Hayy.AI is launching soon — and you’re invited to be one of the
							first to experience the future of real estate.
						</p>

						<Button className="mt-6 bg-gradient-to-r from-[#22B1B7] to-[#85D6DD] text-white transition-all duration-300 hover:bg-gradient-to-r hover:from-[#1c8b8f] hover:to-[#57b2ba]">
							Subscribe to early bird
						</Button>
					</motion.div>

					{/* Right Column */}
					<motion.div className="h-80 w-full" variants={sectionVariants}>
						<img
							src="/assets/home/early-bird-offer.png"
							alt="A perfect home for your family"
							className="h-full w-full rounded-2xl object-cover shadow-xl"
							onError={(e) => {
								e.currentTarget.src =
									"https://images.unsplash.com/photo-1588880331179-bc9b93a8cb5e?q=80&w=1470&auto=format&fit=crop";
								e.currentTarget.onerror = null;
							}}
						/>
					</motion.div>
				</div>

				{/* Bottom Section */}
				<div className="mt-24">
					<h2 className="text-center text-4xl font-bold text-gray-800">
						What Early Birds Get
					</h2>
					<div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
						{features.map((feature, index) => (
							<FeatureCard key={index} {...feature} />
						))}
					</div>
				</div>
			</motion.div>
		</section>
	);
};

export default EarlyBirdSection;
