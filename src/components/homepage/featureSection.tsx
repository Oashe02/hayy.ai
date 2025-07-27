// "use client";

// import React from "react";
// import { motion, Variants } from "framer-motion";
// import {
// 	MessageSquareQuote,
// 	CheckCircle2,
// 	BedDouble,
// 	Bath,
// 	CarFront,
// } from "lucide-react";
// const FeatureSection: React.FC = () => {
// 	const sectionVariants: Variants = {
// 		hidden: { opacity: 0 },
// 		visible: {
// 			opacity: 1,
// 			transition: {
// 				duration: 0.5,
// 				staggerChildren: 0.3,
// 			},
// 		},
// 	};

// 	const imageVariants: Variants = {
// 		hidden: { x: -50, opacity: 0 },
// 		visible: {
// 			x: 0,
// 			opacity: 1,
// 			transition: { duration: 0.7, ease: "easeOut" },
// 		},
// 	};

// 	const textVariants: Variants = {
// 		hidden: { x: 50, opacity: 0 },
// 		visible: {
// 			x: 0,
// 			opacity: 1,
// 			transition: { duration: 0.7, ease: "easeOut" },
// 		},
// 	};

// 	return (
// 		<section className="w-full bg-white py-10 lg:pb-16">
// 			<motion.div
// 				className="container mx-auto grid max-w-7xl grid-cols-1 items-center gap-x-12 gap-y-24 px-8 lg:grid-cols-2 lg:gap-x-16"
// 				initial="hidden"
// 				whileInView="visible"
// 				viewport={{ once: true, amount: 0.3 }}
// 				variants={sectionVariants}
// 			>
// 				<motion.div
// 					className="relative flex justify-center"
// 					variants={imageVariants}
// 				>
// 					<div className="relative -left-8 h-[550px] w-[280px] rounded-[40px] border-[10px] border-gray-800 bg-gray-800 shadow-2xl">
// 						<div className="absolute left-1/2 top-0 h-2 w-16 -translate-x-1/2 rounded-b-md bg-gray-800"></div>
// 						<div className="h-full w-full overflow-hidden rounded-[30px] bg-white">
// 							<img
// 								src="https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?q=80&w=2070&auto=format&fit=crop"
// 								alt="Apartment"
// 								className="h-1/2 w-full object-cover"
// 							/>
// 						</div>
// 					</div>

// 					<div
// 						className="absolute -bottom-16 -right-4 w-full max-w-sm rounded-xl p-6 text-white shadow-2xl lg:-right-10"
// 						style={{ backgroundColor: "#22b1b7" }}
// 					>
// 						<MessageSquareQuote className="mb-3 h-8 w-8 opacity-50" />
// 						<p className="text-md font-semibold italic lg:text-lg">
// 							“Find me a 2-bedroom near Dubai Marina under AED 1.5M.”
// 						</p>
// 						<div
// 							className="mt-4 flex flex-col gap-2 text-sm"
// 							style={{ color: "#caeaf0" }}
// 						>
// 							<div className="flex items-center gap-2.5">
// 								<CheckCircle2 className="h-4 w-4 flex-shrink-0" />
// 								<span>Hayy.AI searches.</span>
// 							</div>
// 							<div className="flex items-center gap-2.5">
// 								<CheckCircle2 className="h-4 w-4 flex-shrink-0" />
// 								<span>It matches.</span>
// 							</div>
// 							<div className="flex items-start gap-2.5">
// 								<CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0" />
// 								<span>
// 									It connects you instantly to agents and brokers — like a real
// 									estate co-pilot.
// 								</span>
// 							</div>
// 						</div>
// 					</div>
// 				</motion.div>

// 				<motion.div className="flex flex-col gap-6" variants={textVariants}>
// 					<h2 className="text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl">
// 						The Future of Real Estate Has Arrived
// 					</h2>
// 					<p className="text-lg text-gray-600">
// 						Hayy.AI is not a search bar or a chatbot. It’s your AI companion —
// 						thinking, listening, guiding, and delivering across your entire real
// 						estate journey.
// 					</p>
// 					<p className="text-lg text-gray-600">
// 						Whether you're searching, listing, buying, selling, or financing,
// 						Hayy.AI is by your side, understanding your intent, asking follow-up
// 						questions, and taking smart actions like a real estate co-pilot.
// 					</p>
// 				</motion.div>
// 			</motion.div>
// 		</section>
// 	);
// };

// export default FeatureSection;

"use client";

import React from "react";
import { Star } from "lucide-react";

const FeatureItem = ({
	number,
	title,
	description,
	isLast = false,
}: {
	number: string;
	title: string;
	description: string;
	isLast?: boolean;
}) => (
	<div className="relative flex items-start pl-16">
		{!isLast && (
			<div className="absolute left-[29px] top-14 h-full w-[3px] bg-[repeating-linear-gradient(0deg,_#1ee0eb,_#1ee0eb_4px,_transparent_4px,_transparent_10px)]"></div>
		)}
		<div className="absolute left-0 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-r from-[#93F3F7] to-[#22B1B7] text-2xl font-bold text-white shadow-md">
			{number}
		</div>
		<div className="ml-4">
			<h3 className="text-2xl font-bold text-gray-700">{title}</h3>
			<p className="mt-2 text-lg text-gray-500">{description}</p>
		</div>
	</div>
);

const FeatureSection = () => {
	return (
		<section className="bg-white py-16 sm:py-24">
			<div className="mx-auto max-w-7xl px-6 lg:px-8">
				<div className="mx-auto max-w-3xl text-center">
					<p className="py-10 text-xl text-[#22B1B7]">Hayy.AI Ecosystem</p>
					<h2 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl">
						How the Hayy.Ai work
					</h2>
					<p className="mt-6 text-xl leading-8 text-gray-600">
						Hayy.AI is not a search bar. Not a chatbot. It’s your AI companion —
						thinking, listening, guiding, and delivering across your entire real
						estate journey.
					</p>
				</div>

				<div className="mt-12 flex justify-center md:ml-8 md:justify-start lg:w-[800px]">
					<div className="flex items-center gap-4">
						<Star className="h-10 w-10 fill-[#22B1B7] text-[#22B1B7]" />
						<p className="text-base font-semibold text-[#22B1B7]">
							Find me a 2-bedroom apartment near Dubai Marina under AED 1.5M . I
							am moving to Dubai from US. This is my first time visit. My family
							will move with me. My kids would like to continue education in
							English. I prefer quite location at Night with nature nearby.
						</p>
					</div>
				</div>

				<div className="mt-24 grid grid-cols-1 items-center gap-y-20 lg:grid-cols-2 lg:gap-x-16">
					<div className="space-y-16">
						<FeatureItem
							number="1"
							title="Talk to Hayy.AI"
							description="It instantly scans thousands of listings and filters based on your exact needs — location, price, preferences, and more."
						/>
						<FeatureItem
							number="2"
							title="Companinion"
							description="“Welcome to Dubai! Based on your preferences, I’ve found peaceful apartments near Dubai Marina with English-speaking schools and nature access for your family.”"
						/>
						<FeatureItem
							number="3"
							title="It Connects You"
							description="Get connected instantly to agents and brokers who are already ready to assist — no delays, no spam."
							isLast={true}
						/>
					</div>

					<div className="flex items-center justify-center">
						<img
							src="/assets/home/smartphone-rotate.png"
							alt="Three phones showing the Hayy.AI app interface"
							className="h-full w-full max-w-lg drop-shadow-2xl"
							onError={(e) => {
								e.currentTarget.src =
									"https://placehold.co/600x600/e2e8f0/4a5568?text=Image+Not+Found";
								e.currentTarget.onerror = null;
							}}
						/>
					</div>
				</div>
			</div>
		</section>
	);
};

export default FeatureSection;
