"use client";

import React from "react";
import { motion, Variants } from "framer-motion";
import { CheckCircle, ShieldCheck } from "lucide-react";
import { Button } from "../ui/button";

const features = [
	{
		title: "Agents & Brokers",
		description:
			"Elevate your business with our AI-powered tools. Generate leads and streamline your workflow.",
		imageSrc: "/assets/home/service-2.png",
		features: [
			{
				icon: "/assets/home/card-1.png",
				title: "Virtual Staging",
				description: "AI-transformed property images that wow buyers",
			},
			{
				icon: "/assets/home/card-2.png",
				title: "AI Voice Assistant",
				description: "Answers buyer calls, qualifies leads, books follow-ups",
			},
			{
				icon: "/assets/home/card-3.png",
				title: "Smart Match Engine",
				description: "See which buyers match each property in real time",
			},
			{
				icon: "/assets/home/card-4.png",
				title: "Lead Scoring",
				description: "Focus on serious buyers with behavioral AI insights",
			},
			{
				icon: "/assets/home/card-5.png",
				title: "AI Calendar Sync",
				description: "Automate visit scheduling and reminders",
			},
			{
				icon: "/assets/home/card-6.png",
				title: "WhatsApp Lead Bot",
				description: "Let AI reply instantly and nurture conversations",
			},
		],
	},
];

const AgentFeatureCard = ({
	icon,
	title,
	description,
}: {
	icon: string;
	title: string;
	description: string;
}) => (
	<div className="flex items-start gap-4 rounded-2xl border border-[#3BD4DA] bg-gradient-to-r from-[#D5F1F2] to-[#FDFEFF] p-4 shadow-sm transition-all duration-300 hover:border-teal-300 hover:shadow-lg">
		<img
			src={icon}
			alt={title}
			className="h-12 w-12 flex-shrink-0 object-contain"
		/>
		<div>
			<h4 className="font-bold text-gray-800">{title}</h4>
			<p className="text-sm text-gray-500">{description}</p>
		</div>
	</div>
);

// --- Special Component for Agents & Brokers Section ---
const AgentsBrokersSection = ({
	title,
	description,
	imageSrc,
	features,
}: {
	title: string;
	description: string;
	imageSrc: string;
	features: {
		icon: string;
		title: string;
		description: string;
	}[];
}) => {
	const variants: Variants = {
		hidden: { opacity: 0, y: 50 },
		visible: {
			opacity: 1,
			y: 0,
			transition: { duration: 0.7, ease: "easeOut" },
		},
	};

	return (
		<motion.div
			className="flex flex-col gap-12"
			initial="hidden"
			whileInView="visible"
			viewport={{ once: true, amount: 0.2 }}
			variants={{ visible: { transition: { staggerChildren: 0.3 } } }}
		>
			<div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-2">
				<motion.p className="w-full text-lg text-[#6B6B6B]" variants={variants}>
					{description}
				</motion.p>
				<motion.div
					className="flex w-full flex-col lg:items-start"
					variants={variants}
				>
					<h3 className="text-start text-4xl font-bold text-gray-800 lg:text-start">
						{title}
					</h3>
					<div className="mt-4 h-1 w-32 rounded-full bg-[#22B1B7]"></div>
				</motion.div>
			</div>
			<div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
				<motion.div
					className="z-20 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:-mr-20"
					variants={variants}
				>
					{features.map((feature, index) => (
						<AgentFeatureCard key={index} {...feature} />
					))}
				</motion.div>
				<motion.div className="z-2 relative w-full" variants={variants}>
					<img
						src={imageSrc}
						alt={title}
						className="h-auto w-full rounded-2xl object-cover shadow-2xl shadow-gray-300/60"
					/>
					<button className="absolute left-1/2 mt-4 w-[360px] -translate-x-1/2 rounded-lg bg-gradient-to-r from-[#22B1B7] to-[#85D6DD] px-2 py-3 font-semibold text-white shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl">
						Subscribe to our early bird program
					</button>
				</motion.div>
			</div>
		</motion.div>
	);
};

const WorksForSection = () => {
	const variants: Variants = {
		hidden: { opacity: 0, y: 50 },
		visible: {
			opacity: 1,
			y: 0,
			transition: { duration: 0.7, ease: "easeOut" },
		},
	};

	return (
		<section className="w-full bg-white py-24 sm:py-32">
			<div className="mx-auto max-w-7xl px-6 lg:px-8">
				{/* Section Header */}
				<div className="mx-auto mb-20 max-w-3xl text-center">
					<h2 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
						Who Hayy.AI Works For
					</h2>
				</div>

				{/* Features Container */}
				<div className="space-y-24">
					{/* Buyers & Renters - Left Aligned */}
					<motion.div
						className="flex flex-col gap-12"
						initial="hidden"
						whileInView="visible"
						viewport={{ once: true, amount: 0.2 }}
						variants={{ visible: { transition: { staggerChildren: 0.3 } } }}
					>
						<div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-2">
							<motion.div
								className="order-first flex w-full flex-col items-start justify-start gap-4"
								variants={variants}
							>
								<div className="flex items-center justify-between gap-8">
									<h3 className="text-4xl font-bold text-gray-800">
										Buyers & Renters
									</h3>
									<img
										src="/assets/home/robot.png"
										alt="Hayy Ai Robot"
										className="ml-auto h-20 w-20 object-contain"
									/>
								</div>
								<p className="mt-4 justify-start text-xl font-semibold text-[#5A5F6C]">
									Hayy.AI walks beside you — understanding your intent,
									searching smarter, and connecting instantly.
								</p>
								<div className="mt-4 h-1 w-32 rounded-full bg-[#22B1B7]"></div>
							</motion.div>
							<div className="order-last -mt-10 flex w-full flex-col items-start justify-start gap-8 text-lg text-gray-500">
								<motion.p
									className="w-full text-xl text-gray-500"
									variants={variants}
								>
									Find your dream home with ease. Our platform offers
									personalized recommendations and a seamless search experience.
								</motion.p>
								<Button className="bg-gradient-to-l from-[#85D6DD] to-[#22B1B7] px-4 py-2 text-lg text-white">
									Click to get updates
								</Button>
							</div>
						</div>

						<div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
							<motion.div className="order-first w-full" variants={variants}>
								<img
									src="/assets/home/service-1.png"
									alt="Buyers & Renters"
									className="h-auto w-full rounded-2xl object-cover shadow-2xl shadow-gray-300/60"
									onError={(e) => {
										e.currentTarget.src =
											"https://d33609liqwio9r.cloudfront.net/2025-07-23T12:39:02.032Z-buyer%20(1).jpg";
										e.currentTarget.onerror = null;
									}}
								/>
							</motion.div>
							<motion.ul
								className="order-last w-full space-y-4 text-lg font-normal"
								variants={variants}
							>
								<li className="flex items-start gap-3">
									<ShieldCheck className="mt-1 h-5 w-5 flex-shrink-0 text-[#18181B]" />
									<span className="text-[#18181B]">
										Get personalized property matches based on 50+ lifestyle
										signals.
									</span>
								</li>
								<li className="flex items-start gap-3">
									<ShieldCheck className="mt-1 h-5 w-5 flex-shrink-0 text-[#18181B]" />
									<span className="text-[#18181B]">
										Search by voice, chat, or image.
									</span>
								</li>
								<li className="flex items-start gap-3">
									<ShieldCheck className="mt-1 h-5 w-5 flex-shrink-0 text-[#18181B]" />
									<span className="text-[#18181B]">
										Get smart summaries, availability, and mortgage matches
										instantly.
									</span>
								</li>
								<li className="flex items-start gap-3">
									<ShieldCheck className="mt-1 h-5 w-5 flex-shrink-0 text-[#18181B]" />
									<span className="text-[#18181B]">
										Multilingual support for global buyers.
									</span>
								</li>
								<li className="flex items-start gap-3">
									<ShieldCheck className="mt-1 h-5 w-5 flex-shrink-0 text-[#18181B]" />
									<span className="text-[#18181B]">
										Chat with Hayy.AI like a trusted guide — 24/7.
									</span>
								</li>
							</motion.ul>
						</div>
					</motion.div>

					{/* Agents & Brokers - Right Aligned */}

					<AgentsBrokersSection {...features[0]} />

					{/* Developers - Left Aligned */}
					<motion.div
						className="flex flex-col gap-12"
						initial="hidden"
						whileInView="visible"
						viewport={{ once: true, amount: 0.2 }}
						variants={{ visible: { transition: { staggerChildren: 0.3 } } }}
					>
						<div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-2">
							<motion.div className="order-first w-full" variants={variants}>
								<h3 className="text-4xl font-bold text-gray-800">
									Connecting Developers with Agents{" "}
								</h3>
								<div className="mt-4 h-1 w-32 rounded-full bg-[#22B1B7]"></div>
							</motion.div>
							<motion.p
								className="order-last w-full text-lg text-[#6B6B6B]"
								variants={variants}
							>
								Maximize your project’s reach by instantly connecting with
								verified agents and high-intent buyers. Hayy.AI helps developers
								distribute listings smarter, track demand trends, and automate
								visibility — all in one place.
							</motion.p>
						</div>

						<div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
							<motion.div className="order-first w-full" variants={variants}>
								<img
									src="/assets/home/service-3.png"
									alt="Developers"
									className="h-auto w-full rounded-2xl object-cover shadow-2xl shadow-gray-300/60"
									onError={(e) => {
										e.currentTarget.src =
											"https://d33609liqwio9r.cloudfront.net/2025-07-23T12:44:01.943Z-developer%20(1).jpg";
										e.currentTarget.onerror = null;
									}}
								/>

								<Button className="ml-8 bg-gradient-to-l from-[#85D6DD] to-[#22B1B7] px-4 py-2 text-lg text-white">
									Contact Us
								</Button>
							</motion.div>
							<motion.ul
								className="order-last w-full space-y-4 text-lg font-normal"
								variants={variants}
							>
								<li className="flex items-start gap-3">
									<ShieldCheck className="mt-1 h-5 w-5 flex-shrink-0 text-[#18181B]" />
									<span className="text-[#18181B]">
										Upload full project inventories.
									</span>
								</li>
								<li className="flex items-start gap-3">
									<ShieldCheck className="mt-1 h-5 w-5 flex-shrink-0 text-[#18181B]" />
									<span className="text-[#18181B]">
										Instantly connect with verified agents and high-intent
										buyers.
									</span>
								</li>
								<li className="flex items-start gap-3">
									<ShieldCheck className="mt-1 h-5 w-5 flex-shrink-0 text-[#18181B]" />
									<span className="text-[#18181B]">
										Get real-time demand signals and AI trend insights.
									</span>
								</li>
								<li className="flex items-start gap-3">
									<ShieldCheck className="mt-1 h-5 w-5 flex-shrink-0 text-[#18181B]" />
									<span className="text-[#18181B]">
										Create multilingual brochures with a single click.
									</span>
								</li>
								<li className="flex items-start gap-3">
									<ShieldCheck className="mt-1 h-5 w-5 flex-shrink-0 text-[#18181B]" />
									<span className="text-[#18181B]">
										Maximize visibility with AI-powered exposure.
									</span>
								</li>
							</motion.ul>
						</div>
					</motion.div>

					{/* Mortgage Brokers - Right Aligned */}
					<motion.div
						className="flex flex-col gap-12"
						initial="hidden"
						whileInView="visible"
						viewport={{ once: true, amount: 0.2 }}
						variants={{ visible: { transition: { staggerChildren: 0.3 } } }}
					>
						<div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-2">
							<motion.div className="order-last w-full" variants={variants}>
								<h3 className="text-4xl font-bold text-[#18181B]">
									Mortgage Brokers
								</h3>
								<div className="mt-4 h-1 w-32 rounded-full bg-[#22B1B7]"></div>
							</motion.div>
							<motion.p
								className="order-first w-full text-lg text-[#6B6B6B]"
								variants={variants}
							>
								Secure your business with our AI-powered tools. Generate leads
								and streamline your workflow.
							</motion.p>
						</div>

						<div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
							<motion.div className="order-last w-full" variants={variants}>
								<img
									src="/assets/home/service-4.png"
									alt="Mortgage Brokers"
									className="h-auto w-full rounded-2xl object-cover shadow-2xl shadow-gray-300/60"
									onError={(e) => {
										e.currentTarget.src =
											"https://d33609liqwio9r.cloudfront.net/2025-07-23T12:31:28.209Z-mortgage-brokers%20(1).jpg";
										e.currentTarget.onerror = null;
									}}
								/>

								<Button className="ml-8 mt-8 bg-gradient-to-l from-[#85D6DD] to-[#22B1B7] px-4 py-2 text-lg text-white">
									Connect Us
								</Button>
							</motion.div>
							<motion.ul
								className="order-first w-full space-y-4"
								variants={variants}
							>
								<li className="flex items-start gap-3 text-lg font-normal">
									<ShieldCheck className="mt-1 h-5 w-5 flex-shrink-0 text-[#18181B]" />
									<span className="text-[#18181B]">
										Receive warm leads when buyers show intent to finance.
									</span>
								</li>
								<li className="flex items-start gap-3">
									<ShieldCheck className="mt-1 h-5 w-5 flex-shrink-0 text-[#18181B]" />
									<span className="text-[#18181B]">
										Connect at the right moment in the property journey.
									</span>
								</li>
								<li className="flex items-start gap-3">
									<ShieldCheck className="mt-1 h-5 w-5 flex-shrink-0 text-[#18181B]" />
									<span className="text-[#18181B]">
										Lead summaries & buyer behavior included.
									</span>
								</li>
								<li className="flex items-start gap-3">
									<ShieldCheck className="mt-1 h-5 w-5 flex-shrink-0 text-[#18181B]" />
									<span className="text-[#18181B]">
										Seamless integration into Hayy.AI conversations.
									</span>
								</li>
								<li className="flex items-start gap-3">
									<ShieldCheck className="mt-1 h-5 w-5 flex-shrink-0 text-[#18181B]" />
									<span className="text-[#18181B]">
										No spam. No chasing. Only precision-matched connections.
									</span>
								</li>
							</motion.ul>
						</div>
					</motion.div>
				</div>
			</div>
		</section>
	);
};

export default WorksForSection;
