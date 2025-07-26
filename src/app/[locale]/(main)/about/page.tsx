"use client";

import React from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Image from "next/image";
import {
	Bot,
	Stars,
	PhoneCall,
	FileText,
	BarChart,
	Zap,
	Share2,
	Calendar,
} from "lucide-react";
import { ItemsList } from "@/components/about/ItemsList";

export default function AboutHayyPage() {
	return (
		<div className="bg-white text-gray-800">
			{/* Hero Section */}
			<section
				className="w-full bg-gradient-to-r from-[#22B1B7] to-[#22686B] px-4 text-white sm:px-6 md:px-12"
				style={{ minHeight: "calc(100vh - 85px)" }}
			>
				<div className="mx-auto grid h-full max-w-7xl grid-cols-1 items-center justify-center gap-8 py-12 text-center sm:py-16 md:grid-cols-2 md:text-left">
					{/* Text Section */}
					<div>
						<motion.h1
							className="mb-6 text-4xl font-bold sm:text-6xl"
							initial={{ opacity: 0, y: -50 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ duration: 0.6 }}
						>
							Welcome to Hayy.AI – The Future of Real Estate
						</motion.h1>

						<motion.p
							className="mb-8 max-w-2xl text-lg sm:text-xl md:text-2xl"
							initial={{ opacity: 0 }}
							animate={{ opacity: 1 }}
							transition={{ delay: 0.3, duration: 0.6 }}
						>
							Hayy.AI is revolutionizing property sales with smart, AI-powered
							solutions designed for real estate professionals. Our platform
							empowers agents to attract more leads, respond instantly to
							buyers, and close deals faster and smarter than ever.
						</motion.p>

						<motion.div
							initial={{ opacity: 0, y: 30 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ delay: 0.5, duration: 0.6 }}
						>
							<Button className="rounded-2xl border border-white bg-white/20 px-6 py-3 text-lg text-white backdrop-blur-md hover:bg-white/30 sm:text-xl">
								Book a Demo
							</Button>
						</motion.div>
					</div>

					{/* Image Section */}
					<motion.div
						className="flex justify-center"
						initial={{ opacity: 0, x: 40 }}
						animate={{ opacity: 1, x: 0 }}
						transition={{ delay: 0.6, duration: 0.6 }}
					>
						<Image
							src="/heyyhero.jpeg"
							alt="AI Real Estate Illustration"
							width={600}
							height={400}
							className="w-full max-w-md rounded-xl object-cover shadow-xl"
						/>
					</motion.div>
				</div>
			</section>

			{/* What Makes Hayy.AI Different */}
			<section className="bg-white px-6 py-20 text-gray-900 sm:px-12">
				<div className="mx-auto max-w-7xl">
					<motion.h2
						className="mb-12 text-center text-3xl font-bold md:text-5xl"
						initial={{ opacity: 0 }}
						whileInView={{ opacity: 1 }}
						transition={{ duration: 0.5 }}
					>
						What Makes Hayy.AI Different?
					</motion.h2>

					<div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
						{[
							{
								title: "AI-Powered Agent App",
								text: "24/7 conversational AI, multilingual support, instant lead handling and follow-ups.",
								icon: Bot,
							},
							{
								title: "Effortless Property Listings",
								text: "Upload images and details, and let AI handle staging, summaries, and descriptions through chat flow.",
								icon: Bot,
							},
							{
								title: "Stunning Virtual Staging",
								text: "Transform empty photos into beautifully furnished homes instantly using AI.",
								icon: Stars,
							},
							{
								title: "Smart Lead Handling & Scoring",
								text: "Automated lead capture and scoring from multiple channels including WhatsApp, phone, and email.",
								icon: PhoneCall,
							},
							{
								title: "Developer Project Access",
								text: "Real-time access to exclusive developments, brochures, and pricing for off-plan sales.",
								icon: FileText,
							},
							{
								title: "Market Insights & Pricing",
								text: "Track trends and get real-time pricing suggestions using AI and visual dashboards.",
								icon: BarChart,
							},
							{
								title: "Smart Match Engine",
								text: "AI-based recommendation engine that connects buyers with ideal properties instantly.",
								icon: Zap,
							},
							{
								title: "Brochures & Social Media Integration",
								text: "Generate multilingual brochures and social posts automatically for broader reach.",
								icon: Share2,
							},
							{
								title: "Workflow Integration",
								text: "Sync with your calendar and CRM to streamline lead management and property bookings.",
								icon: Calendar,
							},
						].map((feature, index) => {
							const Icon = feature.icon;
							return (
								<motion.div
									key={index}
									initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
									whileInView={{ opacity: 1, x: 0 }}
									exit={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
									viewport={{ once: false, amount: 0.2 }}
									transition={{ duration: 0.4, delay: index * 0.1 }}
									className="h-full"
								>
									<div className="group h-full rounded-xl bg-gradient-to-r from-[#22B1B7] to-[#22686B] p-[2px] transition-all duration-500 ease-in-out">
										<Card className="h-full w-full rounded-xl bg-white transition-all duration-500 ease-in-out group-hover:bg-gradient-to-r group-hover:from-[#22B1B7] group-hover:to-[#22686B]">
											<CardContent className="flex h-full flex-col justify-between p-6">
												<div className="mb-4 flex items-center gap-4">
													<motion.div className="transition-transform duration-700 ease-in-out group-hover:rotate-[360deg]">
														<Icon className="h-8 w-8 text-[#22B1B7] transition-colors duration-500 group-hover:text-white" />
													</motion.div>
													<h3 className="text-2xl font-semibold text-gray-900 transition-colors duration-500 group-hover:text-white">
														{feature.title}
													</h3>
												</div>
												<p className="text-sm text-gray-700 transition-colors duration-500 group-hover:text-white sm:text-base">
													{feature.text}
												</p>
											</CardContent>
										</Card>
									</div>
								</motion.div>
							);
						})}
					</div>
				</div>
			</section>

			<section className="px-4 py-16 text-black sm:px-6 md:px-10">
				<div className="mx-auto max-w-7xl">
					<h1 className="mb-10 text-3xl text-center font-bold sm:mb-14 sm:text-4xl md:mb-16 md:text-5xl">
						Why Choose Hayy.AI?
					</h1>
				<div className="flex flex-col gap-16 sm:gap-20">
						{/* 1st Value */}
						<div className="flex flex-col items-center gap-8 md:flex-row md:gap-10 lg:gap-16">
							<div className="w-full flex-1">
								<div className="mb-2 flex items-center">
									<span className="mr-2 text-2xl font-bold text-[#22B1B7] sm:text-3xl">
										1 |
									</span>
									<span className="text-xl font-bold sm:text-2xl md:text-3xl">
										Automated Efficiency
									</span>
								</div>
								<p className="max-w-xl text-sm text-gray-900 sm:text-base md:text-lg">
									Streamline your workflow with intelligent automation tools
									that handle repetitive tasks, saving valuable time so you can
									focus on building client relationships and closing deals.
								</p>
							</div>
							<div className="mt-6 flex w-full flex-1 justify-center md:mt-0">
								<Image
									src="/efficiency2.jpeg"
									alt="Outcome Obsessed"
									width={500}
									height={500}
									className="w-108 h-72 rounded-xl bg-white/5 object-cover shadow-lg sm:h-40 sm:w-[32.4rem] md:h-48 md:w-[36rem]"
								/>
							</div>
						</div>
						{/* 2nd Value */}
						<div className="flex flex-col items-center gap-8 md:flex-row-reverse md:gap-10 lg:gap-16">
							<div className="w-full flex-1">
								<div className="mb-2 flex items-center">
									<span className="mr-2 text-2xl font-bold text-[#22B1B7] sm:text-3xl">
										2 |
									</span>
									<span className="text-xl font-bold sm:text-2xl md:text-3xl">
										Global Reach
									</span>
								</div>
								<p className="max-w-xl text-sm text-gray-900 sm:text-base md:text-lg">
									Communicate effortlessly with clients around the world using
									real-time translation and multilingual AI support, ensuring no
									opportunity is lost due to language barriers.
								</p>
							</div>
							<div className="mt-6 flex w-full flex-1 justify-center md:mt-0">
								<Image
									src="/globe.jpeg"
									alt="Integrity & Ethics"
									width={500}
									height={500}
									className="w-108 h-72 rounded-xl bg-white/5 object-cover shadow-lg sm:h-40 sm:w-[32.4rem] md:h-48 md:w-[36rem]"
								/>
							</div>
						</div>
						{/* 3rd Value */}
						<div className="flex flex-col items-center gap-8 md:flex-row md:gap-10 lg:gap-16">
							<div className="w-full flex-1">
								<div className="mb-2 flex items-center">
									<span className="mr-2 text-2xl font-bold text-[#22B1B7] sm:text-3xl">
										3 |
									</span>
									<span className="text-xl font-bold sm:text-2xl md:text-3xl">
										Smarter Sales
									</span>
								</div>
								<p className="max-w-xl text-sm text-gray-900 sm:text-base md:text-lg">
									Make informed sales decisions with access to live market data,
									buyer behavior insights, and AI-powered analytics that keep
									you one step ahead of the competition.
								</p>
							</div>
							<div className="mt-6 flex w-full flex-1 justify-center md:mt-0">
								<Image
									src="/smart.jpeg"
									alt="Elite Expertise"
									width={500}
									height={500}
									className="w-108 h-72 rounded-xl bg-white/5 object-cover shadow-lg sm:h-40 sm:w-[32.4rem] md:h-48 md:w-[36rem]"
								/>
							</div>
						</div>
						{/* 4th Value */}
						<div className="flex flex-col items-center gap-8 md:flex-row-reverse md:gap-10 lg:gap-16">
							<div className="w-full flex-1">
								<div className="mb-2 flex items-center">
									<span className="mr-2 text-2xl font-bold text-[#22B1B7] sm:text-3xl">
										4 |
									</span>
									<span className="text-xl font-bold sm:text-2xl md:text-3xl">
										AI-Driven Advantage
									</span>
								</div>
								<p className="max-w-xl text-sm text-gray-900 sm:text-base md:text-lg">
									Equip your business with cutting-edge technology that adapts,
									learns, and responds intelligently—giving you a distinct edge
									in today’s fast-moving real estate market.
								</p>
							</div>
							<div className="mt-6 flex w-full flex-1 justify-center md:mt-0">
								<Image
									src="/ai-driven.png"
									alt="Transparent Collaboration"
									width={500}
									height={500}
									className="w-108 h-72 rounded-xl bg-white/5 object-cover shadow-lg sm:h-40 sm:w-[32.4rem] md:h-48 md:w-[36rem]"
								/>
							</div>
						</div>
					</div>
				</div>
			</section>

			{/* <section className="bg-gray-100 px-4 py-16 sm:px-6 md:px-12">
				<div className="mx-auto max-w-6xl text-center">
					<h2 className="mb-10 text-2xl font-bold sm:text-3xl">
						Virtual Staging Showcase
					</h2>
					<div className="grid grid-cols-1 gap-8 md:grid-cols-2">
						<div>
							<Image
								src="/images/before.jpg"
								alt="Before Staging"
								width={600}
								height={400}
								className="h-auto w-full rounded-xl object-cover"
							/>
							<p className="mt-4 text-gray-600">Before</p>
						</div>
						<div>
							<Image
								src="/images/after.jpg"
								alt="After Staging"
								width={600}
								height={400}
								className="h-auto w-full rounded-xl object-cover"
							/>
							<p className="mt-4 text-gray-600">After</p>
						</div>
					</div>
				</div>
			</section> */}

			{/* Lead Flow & Smart Match */}
			


            <ItemsList/>

			{/* Analytics & Dashboard */}
			<section className="bg-gray-50 px-4 py-16 sm:px-6 md:px-12">
				<div className="mx-auto max-w-6xl text-center">
					<h2 className="mb-6 text-2xl font-bold sm:text-5xl">
						Market Insights & Analytics
					</h2>
					<p className="mb-8 text-sm text-gray-700 sm:text-base">
						Gain visibility into buyer trends, property views, clicks, and lead
						behavior through intuitive dashboards.
					</p>
					<Image
						src="/heyyhero.jpeg"
						alt="Analytics Dashboard"
						width={1000}
						height={500}
						className="mx-auto h-auto w-full rounded-xl object-cover"
					/>
				</div>
			</section>

			{/* Call to Action */}
			{/* <section className="bg-gradient-to-r from-[#22B1B7] to-[#22686B] px-4 py-16 text-center text-white sm:px-6 md:px-12">
				<h2 className="mb-4 text-2xl font-bold sm:text-4xl">
					Ready to Transform Your Real Estate Game?
				</h2>
				<p className="mb-8 text-base sm:text-lg">
					Join the AI-powered revolution with Hayy.AI. Streamline your process,
					boost engagement, and close deals faster.
				</p>
				<Button className="rounded-2xl bg-white px-6 py-3 text-base text-[#22686B] hover:opacity-90 sm:text-lg">
					Book a Demo Now
				</Button>
			</section> */}
		</div>
	);
}
