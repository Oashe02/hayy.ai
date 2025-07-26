"use client";

import React from "react";
import { motion, Variants } from "framer-motion";
import { CheckCircle, ShieldCheck } from "lucide-react";

// --- Main Section Component ---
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
									<h3 className="text-3xl font-bold text-gray-800">
										Buyers & Renters
									</h3>
									<img
										src="/assets/home/robot.png"
										alt="Hayy Ai Robot"
										className="h-20 w-20 object-contain"
									/>
								</div>
								<p className="mt-4 justify-start text-xl font-semibold text-[#5A5F6C]">
									Hayy.AI walks beside you — understanding your intent,
									searching smarter, and connecting instantly.
								</p>
								<div className="mt-4 h-1 w-full rounded-full bg-teal-400"></div>
							</motion.div>
							<motion.p
								className="order-last w-full text-lg text-gray-500"
								variants={variants}
							>
								Find your dream home with ease. Our platform offers personalized
								recommendations and a seamless search experience.
							</motion.p>
						</div>

						<div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
							<motion.div className="order-first w-full" variants={variants}>
								<img
									src="https://d33609liqwio9r.cloudfront.net/2025-07-23T12:39:02.032Z-buyer%20(1).jpg"
									alt="Buyers & Renters"
									className="h-auto w-full rounded-2xl object-cover shadow-2xl shadow-gray-300/60"
									onError={(e) => {
										e.currentTarget.src =
											"https://placehold.co/600x400/e2e8f0/4a5568?text=Image+Not+Found";
										e.currentTarget.onerror = null;
									}}
								/>
							</motion.div>
							<motion.ul
								className="order-last w-full space-y-4"
								variants={variants}
							>
								<li className="flex items-start gap-3">
									<ShieldCheck className="mt-1 h-5 w-5 flex-shrink-0 text-teal-500" />
									<span className="text-gray-600">
										Get personalized property matches based on 50+ lifestyle
										signals.
									</span>
								</li>
								<li className="flex items-start gap-3">
									<ShieldCheck className="mt-1 h-5 w-5 flex-shrink-0 text-teal-500" />
									<span className="text-gray-600">
										Search by voice, chat, or image.
									</span>
								</li>
								<li className="flex items-start gap-3">
									<ShieldCheck className="mt-1 h-5 w-5 flex-shrink-0 text-teal-500" />
									<span className="text-gray-600">
										Get smart summaries, availability, and mortgage matches
										instantly.
									</span>
								</li>
								<li className="flex items-start gap-3">
									<ShieldCheck className="mt-1 h-5 w-5 flex-shrink-0 text-teal-500" />
									<span className="text-gray-600">
										Multilingual support for global buyers.
									</span>
								</li>
								<li className="flex items-start gap-3">
									<ShieldCheck className="mt-1 h-5 w-5 flex-shrink-0 text-teal-500" />
									<span className="text-gray-600">
										Chat with Hayy.AI like a trusted guide — 24/7.
									</span>
								</li>
							</motion.ul>
						</div>
					</motion.div>

					{/* Agents & Brokers - Right Aligned */}
					<motion.div
						className="flex flex-col gap-12"
						initial="hidden"
						whileInView="visible"
						viewport={{ once: true, amount: 0.2 }}
						variants={{ visible: { transition: { staggerChildren: 0.3 } } }}
					>
						<div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-2">
							<motion.div className="order-last w-full" variants={variants}>
								<h3 className="text-3xl font-bold text-gray-800">
									Agents & Brokers
								</h3>
								<div className="mt-4 h-1 w-32 rounded-full bg-teal-400"></div>
							</motion.div>
							<motion.p
								className="order-first w-full text-lg text-gray-500"
								variants={variants}
							>
								Elevate your business with our AI-powered tools. Generate leads
								and streamline your workflow.
							</motion.p>
						</div>

						<div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
							<motion.div className="order-last w-full" variants={variants}>
								<img
									src="https://d33609liqwio9r.cloudfront.net/2025-07-23T12:40:53.149Z-agent_broker2.jpg"
									alt="Agents & Brokers"
									className="h-auto w-full rounded-2xl object-cover shadow-2xl shadow-gray-300/60"
									onError={(e) => {
										e.currentTarget.src =
											"https://placehold.co/600x400/e2e8f0/4a5568?text=Image+Not+Found";
										e.currentTarget.onerror = null;
									}}
								/>
							</motion.div>
							<motion.ul
								className="order-first w-full space-y-4"
								variants={variants}
							>
								<li className="flex items-start gap-3">
									<ShieldCheck className="mt-1 h-5 w-5 flex-shrink-0 text-teal-500" />
									<span className="text-gray-600">
										Virtual Staging: AI-transformed property images that wow
										buyers.
									</span>
								</li>
								<li className="flex items-start gap-3">
									<ShieldCheck className="mt-1 h-5 w-5 flex-shrink-0 text-teal-500" />
									<span className="text-gray-600">
										AI Voice Assistant: Answers buyer calls, qualifies leads,
										books follow-ups.
									</span>
								</li>
								<li className="flex items-start gap-3">
									<ShieldCheck className="mt-1 h-5 w-5 flex-shrink-0 text-teal-500" />
									<span className="text-gray-600">
										Smart Match Engine: See which buyers match each property in
										real time.
									</span>
								</li>
								<li className="flex items-start gap-3">
									<ShieldCheck className="mt-1 h-5 w-5 flex-shrink-0 text-teal-500" />
									<span className="text-gray-600">
										Lead Scoring: Focus on serious buyers with behavioral AI
										insights.
									</span>
								</li>
								<li className="flex items-start gap-3">
									<ShieldCheck className="mt-1 h-5 w-5 flex-shrink-0 text-teal-500" />
									<span className="text-gray-600">
										AI Calendar Sync: Automate visit scheduling and reminders.
									</span>
								</li>
								<li className="flex items-start gap-3">
									<ShieldCheck className="mt-1 h-5 w-5 flex-shrink-0 text-teal-500" />
									<span className="text-gray-600">
										WhatsApp Lead Bot: Let AI reply instantly and nurture
										conversations.
									</span>
								</li>
								<li className="flex items-start gap-3">
									<ShieldCheck className="mt-1 h-5 w-5 flex-shrink-0 text-teal-500" />
									<span className="text-gray-600">
										Branded Brochures & Social Posts: Created in seconds, ready
										to share.
									</span>
								</li>
								<li className="flex items-start gap-3">
									<ShieldCheck className="mt-1 h-5 w-5 flex-shrink-0 text-teal-500" />
									<span className="text-gray-600">
										Listing Analytics Dashboard: Real-time tracking of views,
										clicks, and demand.
									</span>
								</li>
								<li className="flex items-start gap-3">
									<ShieldCheck className="mt-1 h-5 w-5 flex-shrink-0 text-teal-500" />
									<span className="text-gray-600">
										AI Pricing Suggestions: Smart listing prices based on market
										signals.
									</span>
								</li>
								<li className="flex items-start gap-3">
									<ShieldCheck className="mt-1 h-5 w-5 flex-shrink-0 text-teal-500" />
									<span className="text-gray-600">
										CRM Integration: Keep leads flowing into your existing
										tools.
									</span>
								</li>
							</motion.ul>
						</div>
					</motion.div>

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
								<h3 className="text-3xl font-bold text-gray-800">Developers</h3>
								<div className="mt-4 h-1 w-32 rounded-full bg-teal-400"></div>
							</motion.div>
							<motion.p
								className="order-last w-full text-lg text-gray-500"
								variants={variants}
							>
								Maximize your project's success with our data-driven insights,
								identify trends and optimize pricing.
							</motion.p>
						</div>

						<div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
							<motion.div className="order-first w-full" variants={variants}>
								<img
									src="https://d33609liqwio9r.cloudfront.net/2025-07-23T12:44:01.943Z-developer%20(1).jpg"
									alt="Developers"
									className="h-auto w-full rounded-2xl object-cover shadow-2xl shadow-gray-300/60"
									onError={(e) => {
										e.currentTarget.src =
											"https://placehold.co/600x400/e2e8f0/4a5568?text=Image+Not+Found";
										e.currentTarget.onerror = null;
									}}
								/>
							</motion.div>
							<motion.ul
								className="order-last w-full space-y-4"
								variants={variants}
							>
								<li className="flex items-start gap-3">
									<ShieldCheck className="mt-1 h-5 w-5 flex-shrink-0 text-teal-500" />
									<span className="text-gray-600">
										Upload full project inventories.
									</span>
								</li>
								<li className="flex items-start gap-3">
									<ShieldCheck className="mt-1 h-5 w-5 flex-shrink-0 text-teal-500" />
									<span className="text-gray-600">
										Instantly connect with verified agents and high-intent
										buyers.
									</span>
								</li>
								<li className="flex items-start gap-3">
									<ShieldCheck className="mt-1 h-5 w-5 flex-shrink-0 text-teal-500" />
									<span className="text-gray-600">
										Get real-time demand signals and AI trend insights.
									</span>
								</li>
								<li className="flex items-start gap-3">
									<ShieldCheck className="mt-1 h-5 w-5 flex-shrink-0 text-teal-500" />
									<span className="text-gray-600">
										Create multilingual brochures with a single click.
									</span>
								</li>
								<li className="flex items-start gap-3">
									<ShieldCheck className="mt-1 h-5 w-5 flex-shrink-0 text-teal-500" />
									<span className="text-gray-600">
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
								<h3 className="text-3xl font-bold text-gray-800">
									Mortgage Brokers
								</h3>
								<div className="mt-4 h-1 w-32 rounded-full bg-teal-400"></div>
							</motion.div>
							<motion.p
								className="order-first w-full text-lg text-gray-500"
								variants={variants}
							>
								Secure your business with our AI-powered tools. Generate leads
								and streamline your workflow.
							</motion.p>
						</div>

						<div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
							<motion.div className="order-last w-full" variants={variants}>
								<img
									src="https://d33609liqwio9r.cloudfront.net/2025-07-23T12:31:28.209Z-mortgage-brokers%20(1).jpg"
									alt="Mortgage Brokers"
									className="h-auto w-full rounded-2xl object-cover shadow-2xl shadow-gray-300/60"
									onError={(e) => {
										e.currentTarget.src =
											"https://placehold.co/600x400/e2e8f0/4a5568?text=Image+Not+Found";
										e.currentTarget.onerror = null;
									}}
								/>
							</motion.div>
							<motion.ul
								className="order-first w-full space-y-4"
								variants={variants}
							>
								<li className="flex items-start gap-3">
									<ShieldCheck className="mt-1 h-5 w-5 flex-shrink-0 text-teal-500" />
									<span className="text-gray-600">
										Receive warm leads when buyers show intent to finance.
									</span>
								</li>
								<li className="flex items-start gap-3">
									<ShieldCheck className="mt-1 h-5 w-5 flex-shrink-0 text-teal-500" />
									<span className="text-gray-600">
										Connect at the right moment in the property journey.
									</span>
								</li>
								<li className="flex items-start gap-3">
									<ShieldCheck className="mt-1 h-5 w-5 flex-shrink-0 text-teal-500" />
									<span className="text-gray-600">
										Lead summaries & buyer behavior included.
									</span>
								</li>
								<li className="flex items-start gap-3">
									<ShieldCheck className="mt-1 h-5 w-5 flex-shrink-0 text-teal-500" />
									<span className="text-gray-600">
										Seamless integration into Hayy.AI conversations.
									</span>
								</li>
								<li className="flex items-start gap-3">
									<ShieldCheck className="mt-1 h-5 w-5 flex-shrink-0 text-teal-500" />
									<span className="text-gray-600">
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
