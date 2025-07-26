"use client";

import React from "react";
import { motion, Variants } from "framer-motion";
import { CheckCircle, ShieldCheck } from "lucide-react";

// --- Data for the feature sections ---
const content = [
	{
		title: "Buyers & Renters",
		description:
			"Find your dream home with ease. Our platform offers personalized recommendations and a seamless search experience.",
		imageSrc:
			"https://d33609liqwio9r.cloudfront.net/2025-07-23T12:39:02.032Z-buyer%20(1).jpg",
		features: [
			"Get personalized property matches based on 50+ lifestyle signals.",
			"Search by voice, chat, or image.",
			"Get smart summaries, availability, and mortgage matches instantly.",
			"Multilingual support for global buyers.",
			"Chat with Hayy.AI like a trusted guide — 24/7.",
		],
	},
	{
		title: "Agents & Brokers",
		description:
			"Elevate your business with our AI-powered tools. Generate leads and streamline your workflow.",
		imageSrc:
			"https://d33609liqwio9r.cloudfront.net/2025-07-23T12:40:53.149Z-agent_broker2.jpg",
		features: [
			"Virtual Staging: AI-transformed property images that wow buyers.",
			"AI Voice Assistant: Answers buyer calls, qualifies leads, books follow-ups.",
			"Smart Match Engine: See which buyers match each property in real time.",
			"Lead Scoring: Focus on serious buyers with behavioral AI insights.",
			"AI Calendar Sync: Automate visit scheduling and reminders.",
			"WhatsApp Lead Bot: Let AI reply instantly and nurture conversations.",
			"Branded Brochures & Social Posts: Created in seconds, ready to share.",
			"Listing Analytics Dashboard: Real-time tracking of views, clicks, and demand.",
			"AI Pricing Suggestions: Smart listing prices based on market signals.",
			"CRM Integration: Keep leads flowing into your existing tools.",
		],
	},
	{
		title: "Developers",
		description:
			"Maximize your project's success with our data-driven insights, identify trends and optimize pricing.",
		imageSrc:
			"https://d33609liqwio9r.cloudfront.net/2025-07-23T12:44:01.943Z-developer%20(1).jpg",
		features: [
			"Upload full project inventories.",
			"Instantly connect with verified agents and high-intent buyers.",
			"Get real-time demand signals and AI trend insights.",
			"Create multilingual brochures with a single click.",
			"Maximize visibility with AI-powered exposure.",
		],
	},
	{
		title: "Mortgage Brokers",
		description:
			"Secure your business with our AI-powered tools. Generate leads and streamline your workflow.",
		imageSrc:
			"https://d33609liqwio9r.cloudfront.net/2025-07-23T12:31:28.209Z-mortgage-brokers%20(1).jpg",
		features: [
			"Receive warm leads when buyers show intent to finance.",
			"Connect at the right moment in the property journey.",
			"Lead summaries & buyer behavior included.",
			"Seamless integration into Hayy.AI conversations.",
			"No spam. No chasing. Only precision-matched connections.",
		],
	},
];

// --- Reusable Feature Section Item ---
const FeatureSectionItem = ({
	title,
	description,
	imageSrc,
	features,
	align,
}: {
	title: string;
	description: string;
	imageSrc: string;
	features: string[];
	align: "left" | "right";
}) => {
	const isLeftAlign = align === "left";

	const variants: Variants = {
		hidden: { opacity: 0, y: 50 },
		visible: {
			opacity: 1,
			y: 0,
			transition: { duration: 0.7, ease: "easeOut" },
		},
	};

	// Determine order for flexbox items based on alignment
	const titleOrder = isLeftAlign ? "order-first" : "order-last";
	const descOrder = isLeftAlign ? "order-last" : "order-first";
	const imageOrder = isLeftAlign ? "order-first" : "order-last";
	const featuresOrder = isLeftAlign ? "order-last" : "order-first";

	return (
		<motion.div
			className="flex flex-col gap-12"
			initial="hidden"
			whileInView="visible"
			viewport={{ once: true, amount: 0.2 }}
			variants={{ visible: { transition: { staggerChildren: 0.3 } } }}
		>
			<div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-2">
				<motion.div className={`w-full ${titleOrder}`} variants={variants}>
					<h3 className="text-3xl font-bold text-gray-800">{title}</h3>
					<div className="mt-4 h-1 w-32 rounded-full bg-teal-400"></div>
				</motion.div>
				<motion.p
					className={`w-full text-lg text-gray-500 ${descOrder}`}
					variants={variants}
				>
					{description}
				</motion.p>
			</div>

			<div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
				<motion.div className={`w-full ${imageOrder}`} variants={variants}>
					<img
						src={imageSrc}
						alt={title}
						className="h-auto w-full rounded-2xl object-cover shadow-2xl shadow-gray-300/60"
						onError={(e) => {
							e.currentTarget.src =
								"https://placehold.co/600x400/e2e8f0/4a5568?text=Image+Not+Found";
							e.currentTarget.onerror = null;
						}}
					/>
				</motion.div>
				<motion.ul
					className={`w-full space-y-4 ${featuresOrder}`}
					variants={variants}
				>
					{features.map((feature, index) => (
						<li key={index} className="flex items-start gap-3">
							<ShieldCheck className="mt-1 h-5 w-5 flex-shrink-0 text-teal-500" />
							<span className="text-gray-600">{feature}</span>
						</li>
					))}
				</motion.ul>
			</div>
		</motion.div>
	);
};

// --- Main Section Component ---
const WorksForSection = () => {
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
					{content.map((item, index) => (
						<FeatureSectionItem
							key={item.title}
							{...item}
							align={index % 2 === 0 ? "left" : "right"}
						/>
					))}
				</div>
			</div>
		</section>
	);
};

export default WorksForSection;

// "use client"

// import { useState } from "react"
// import Image from "next/image"
// import { motion, AnimatePresence } from "framer-motion"
// import { Meteors } from "../ui/meteors"
// import { cn } from "@/lib/utils"
// import { Button } from "@/components/ui/button"

// const whoItWorksData = [
//   {
//     id: "buyers-renters",
//     number: "01.",
//     title: "Buyers & Renters",
//     image: "https://d33609liqwio9r.cloudfront.net/2025-07-23T12:39:02.032Z-buyer%20(1).jpg",
//     features: [
//       "Get personalized property matches based on 50+ lifestyle signals",
//       "Search by voice, chat, or image",
//       "Get smart summaries, availability, and mortgage matches instantly",
//       "Multilingual support for global buyers",
//       "Chat with Hayy.AI like a trusted guide — 24/7",
//     ],
//     buttonText: "Learn more",
//   },
//   {
//     id: "agents-brokers",
//     number: "02.",
//     title: "Agents & Brokers",
//     image: "https://d33609liqwio9r.cloudfront.net/2025-07-23T12:40:53.149Z-agent_broker2.jpg",
//     features: [
//       "Automate lead qualification and client communication",
//       "Access real-time market insights and property data",
//       "Streamline scheduling and virtual tours",
//       "Enhance client engagement with AI-powered tools",
//       "Close deals faster with intelligent recommendations",
//     ],
//     buttonText: "Explore Agent Tools",
//   },
//   {
//     id: "developers",
//     number: "03.",
//     title: "Developers",
//     image: "https://d33609liqwio9r.cloudfront.net/2025-07-23T12:44:01.943Z-developer%20(1).jpg",
//     features: [
//       "Identify optimal development sites with AI analysis",
//       "Forecast market demand and pricing trends",
//       "Optimize project planning and resource allocation",
//       "Attract investors with data-driven insights",
//       "Showcase properties with immersive virtual experiences",
//     ],
//     buttonText: "Discover Developer Solutions",
//   },
//   {
//     id: "mortgage-brokers",
//     number: "04.",
//     title: "Mortgage Brokers",
//     image: "https://d33609liqwio9r.cloudfront.net/2025-07-23T12:31:28.209Z-mortgage-brokers%20(1).jpg",
//     features: [
//       "Match clients with the best mortgage options instantly",
//       "Automate document collection and application processing",
//       "Provide personalized financial advice with AI",
//       "Stay updated on interest rates and market changes",
//       "Improve client satisfaction with quick approvals",
//     ],
//     buttonText: "Find Mortgage Solutions",
//   },
// ]

// export default function WhoItWorksSection() {
//   const [activeStep, setActiveStep] = useState(whoItWorksData[0].id)
//   const currentStepData = whoItWorksData.find((step) => step.id === activeStep)

//   return (
//     <div className="relative flex min-h-[800px] w-full flex-col items-center justify-start overflow-hidden bg-neutral-950 py-16 text-white md:min-h-screen">
//       {/* Background Layers */}
//       <div className="absolute inset-0 w-full h-full z-0 pointer-events-none">
//         <div className="absolute inset-0 bg-neutral-950" />
//         <Meteors number={30} />
//       </div>

//       {/* Title */}
//       <div className="relative z-20 w-full">
//         <h2 className="mb-10 text-center text-4xl font-bold text-white md:text-5xl px-4">
//           Who Hayy.AI Works For
//         </h2>

//         {/* Step Navigation - Full Width */}
//         <div className="relative mb-0 flex w-full border-b border-neutral-800 mt-10">
//           {whoItWorksData.map((step, index) => (
//             <div key={step.id} className="relative flex-1">
//               <button
//                 onClick={() => setActiveStep(step.id)}
//                 className={cn(
//                   "relative flex h-28 w-full items-center justify-center text-base font-bold transition-all duration-300 lg:text-xl",
//                   step.id === activeStep
//                     ? "bg-[#27a4d3] text-white z-20 shadow-lg"
//                     : "bg-[#e5e7eb] text-neutral-900 hover:bg-neutral-200 z-10"
//                 )}
//                 style={{
//                   clipPath: index === 0
//                     ? "polygon(0 0, calc(100% - 56px) 0, 100% 50%, calc(100% - 56px) 100%, 0 100%)"
//                     : index === whoItWorksData.length - 1
//                     ? "polygon(0 0, 100% 0, 100% 100%, 0 100%, 56px 50%)"
//                     : "polygon(0 0, calc(100% - 56px) 0, 100% 50%, calc(100% - 56px) 100%, 0 100%, 56px 50%)"
//                 }}
//               >
//                 <span className={cn(
//                   "mr-2 text-2xl font-bold",
//                   step.id === activeStep ? "text-white" : "text-[#27a4d3]"
//                 )}>{step.number}</span>
//                 <span className={cn(
//                   "whitespace-nowrap",
//                   step.id === activeStep ? "text-white" : "text-neutral-900"
//                 )}>{step.title}</span>
//               </button>
//             </div>
//           ))}
//         </div>

//         {/* Content Area - Constrained Width */}
//         <div className="w-full max-w-7xl mx-auto px-4 pt-16">
//           <AnimatePresence mode="wait">
//             {currentStepData && (
//               <motion.div
//                 key={currentStepData.id}
//                 initial={{ opacity: 0, y: 20 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 exit={{ opacity: 0, y: -20 }}
//                 transition={{ duration: 0.3 }}
//                 className="grid w-full grid-cols-1 gap-10 md:grid-cols-2"
//               >
//                 {/* Image - left aligned, larger */}
//                 <div className="flex justify-start">
//                   <div className="relative w-[400px] h-[260px] overflow-hidden rounded-lg md:w-[480px] md:h-[320px]">
//                     <Image
//                       src={currentStepData.image}
//                       alt={currentStepData.title}
//                       fill
//                       className="object-cover"
//                       priority
//                     />
//                   </div>
//                 </div>

//                 {/* Features + Button - right aligned */}
//                 <div className="flex flex-col justify-center space-y-8 text-left pl-8">
//                   <ul className="list-disc space-y-4 pl-5 text-base text-white">
//                     {currentStepData.features.map((feature, idx) => (
//                       <li key={idx}>{feature}</li>
//                     ))}
//                   </ul>
//                   <div>
//                     <Button className="rounded-full bg-[#27a4d3] px-8 py-3 text-base font-semibold text-white hover:bg-[#1e8ac7] shadow-md">
//                       {currentStepData.buttonText}
//                     </Button>
//                   </div>
//                 </div>
//               </motion.div>
//             )}
//           </AnimatePresence>
//         </div>
//       </div>
//     </div>
//   )
// }

// ("use client");

// import React, { useRef } from "react";
// import { useMotionValueEvent, useScroll } from "framer-motion";
// import { motion } from "framer-motion";
// import { Sparkles, Wallet, CheckCircle } from "lucide-react";

// const content = [
// 	{
// 		title: "Buyers & Renters",
// 		description: (
// 			<ul className="ml-6 mt-8 space-y-4">
// 				<li className="flex items-start gap-3">
// 					<CheckCircle
// 						className="mt-1 h-5 w-5 flex-shrink-0"
// 						style={{ color: "#22b1b7" }}
// 					/>
// 					<span className="text-gray-600">
// 						Get personalized property matches based on 50+ lifestyle signals.
// 					</span>
// 				</li>
// 				<li className="flex items-start gap-3">
// 					<CheckCircle
// 						className="mt-1 h-5 w-5 flex-shrink-0"
// 						style={{ color: "#22b1b7" }}
// 					/>
// 					<span className="text-gray-600">
// 						Search by voice, chat, or image.
// 					</span>
// 				</li>
// 				<li className="flex items-start gap-3">
// 					<CheckCircle
// 						className="mt-1 h-5 w-5 flex-shrink-0"
// 						style={{ color: "#22b1b7" }}
// 					/>
// 					<span className="text-gray-600">
// 						Get smart summaries, availability, and mortgage matches instantly.
// 					</span>
// 				</li>
// 				<li className="flex items-start gap-3">
// 					<CheckCircle
// 						className="mt-1 h-5 w-5 flex-shrink-0"
// 						style={{ color: "#22b1b7" }}
// 					/>
// 					<span className="text-gray-600">
// 						Multilingual support for global buyers.
// 					</span>
// 				</li>
// 				<li className="flex items-start gap-3">
// 					<CheckCircle
// 						className="mt-1 h-5 w-5 flex-shrink-0"
// 						style={{ color: "#22b1b7" }}
// 					/>
// 					<span className="text-gray-600">
// 						Chat with Hayy.AI like a trusted guide — 24/7.
// 					</span>
// 				</li>
// 			</ul>
// 		),
// 		content: (
// 			<div
// 				className="flex h-full w-full flex-col items-center justify-start p-1"
// 				style={{ backgroundColor: "#f9fafb" }}
// 			>
// 				<img
// 					src="https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?q=80&w=800"
// 					className="h-40 w-full rounded-t-[28px] object-cover"
// 					alt="Apartment"
// 				/>
// 				<div className="w-full p-4">
// 					<h3 className="text-lg font-bold" style={{ color: "#22b1b7" }}>
// 						Marina View Loft
// 					</h3>
// 					<p className="text-md font-semibold text-gray-700">AED 1,500,000</p>
// 					<div
// 						className="mt-4 h-8 w-full rounded-md"
// 						style={{ backgroundColor: "#22b1b7" }}
// 					>
// 						<span className="flex h-full items-center justify-center text-sm text-white">
// 							Request a Viewing
// 						</span>
// 					</div>
// 				</div>
// 			</div>
// 		),
// 	},
// 	{
// 		title: "Agents & Brokers",
// 		description: (
// 			<ul className="ml-6 mt-8 space-y-4">
// 				<li className="flex items-start gap-3">
// 					<CheckCircle
// 						className="mt-1 h-5 w-5 flex-shrink-0"
// 						style={{ color: "#22b1b7" }}
// 					/>
// 					<span className="text-gray-600">
// 						Virtual Staging: AI-transformed property images that wow buyers.
// 					</span>
// 				</li>
// 				<li className="flex items-start gap-3">
// 					<CheckCircle
// 						className="mt-1 h-5 w-5 flex-shrink-0"
// 						style={{ color: "#22b1b7" }}
// 					/>
// 					<span className="text-gray-600">
// 						AI Voice Assistant: Answers buyer calls, qualifies leads, books
// 						follow-ups.
// 					</span>
// 				</li>
// 				<li className="flex items-start gap-3">
// 					<CheckCircle
// 						className="mt-1 h-5 w-5 flex-shrink-0"
// 						style={{ color: "#22b1b7" }}
// 					/>
// 					<span className="text-gray-600">
// 						Smart Match Engine: See which buyers match each property in real
// 						time.
// 					</span>
// 				</li>
// 				<li className="flex items-start gap-3">
// 					<CheckCircle
// 						className="mt-1 h-5 w-5 flex-shrink-0"
// 						style={{ color: "#22b1b7" }}
// 					/>
// 					<span className="text-gray-600">
// 						Lead Scoring: Focus on serious buyers with behavioral AI insights.
// 					</span>
// 				</li>
// 				<li className="flex items-start gap-3">
// 					<CheckCircle
// 						className="mt-1 h-5 w-5 flex-shrink-0"
// 						style={{ color: "#22b1b7" }}
// 					/>
// 					<span className="text-gray-600">
// 						AI Calendar Sync: Automate visit scheduling and reminders.
// 					</span>
// 				</li>
// 				<li className="flex items-start gap-3">
// 					<CheckCircle
// 						className="mt-1 h-5 w-5 flex-shrink-0"
// 						style={{ color: "#22b1b7" }}
// 					/>
// 					<span className="text-gray-600">
// 						WhatsApp Lead Bot: Let AI reply instantly and nurture conversations.
// 					</span>
// 				</li>
// 				<li className="flex items-start gap-3">
// 					<CheckCircle
// 						className="mt-1 h-5 w-5 flex-shrink-0"
// 						style={{ color: "#22b1b7" }}
// 					/>
// 					<span className="text-gray-600">
// 						Branded Brochures & Social Posts: Created in seconds, ready to
// 						share.
// 					</span>
// 				</li>
// 				<li className="flex items-start gap-3">
// 					<CheckCircle
// 						className="mt-1 h-5 w-5 flex-shrink-0"
// 						style={{ color: "#22b1b7" }}
// 					/>
// 					<span className="text-gray-600">
// 						Listing Analytics Dashboard: Real-time tracking of views, clicks,
// 						and demand.
// 					</span>
// 				</li>
// 				<li className="flex items-start gap-3">
// 					<CheckCircle
// 						className="mt-1 h-5 w-5 flex-shrink-0"
// 						style={{ color: "#22b1b7" }}
// 					/>
// 					<span className="text-gray-600">
// 						AI Pricing Suggestions: Smart listing prices based on market
// 						signals.
// 					</span>
// 				</li>
// 				<li className="flex items-start gap-3">
// 					<CheckCircle
// 						className="mt-1 h-5 w-5 flex-shrink-0"
// 						style={{ color: "#22b1b7" }}
// 					/>
// 					<span className="text-gray-600">
// 						CRM Integration: Keep leads flowing into your existing tools.
// 					</span>
// 				</li>
// 			</ul>
// 		),
// 		content: (
// 			<div
// 				className="flex h-full w-full flex-col items-center justify-center p-4 text-white"
// 				style={{ backgroundColor: "#56c1c7" }}
// 			>
// 				<div className="text-center">
// 					<Sparkles className="mx-auto mb-2 h-12 w-12" />
// 					<h3 className="text-xl font-bold">New Smart Match!</h3>
// 					<p className="my-2 text-5xl font-bold">92%</p>
// 					<p className="text-sm" style={{ color: "#caeaf0" }}>
// 						Match for Downtown Penthouse
// 					</p>
// 					<div className="mt-4 h-8 rounded-md bg-white/30 px-4">
// 						<span className="flex h-full items-center justify-center text-sm text-white">
// 							View Buyer Profile
// 						</span>
// 					</div>
// 				</div>
// 			</div>
// 		),
// 	},
// 	{
// 		title: "Developers",
// 		description: (
// 			<ul className="ml-6 mt-8 space-y-4">
// 				<li className="flex items-start gap-3">
// 					<CheckCircle
// 						className="mt-1 h-5 w-5 flex-shrink-0"
// 						style={{ color: "#22b1b7" }}
// 					/>
// 					<span className="text-gray-600">
// 						Upload full project inventories.
// 					</span>
// 				</li>
// 				<li className="flex items-start gap-3">
// 					<CheckCircle
// 						className="mt-1 h-5 w-5 flex-shrink-0"
// 						style={{ color: "#22b1b7" }}
// 					/>
// 					<span className="text-gray-600">
// 						Instantly connect with verified agents and high-intent buyers.
// 					</span>
// 				</li>
// 				<li className="flex items-start gap-3">
// 					<CheckCircle
// 						className="mt-1 h-5 w-5 flex-shrink-0"
// 						style={{ color: "#22b1b7" }}
// 					/>
// 					<span className="text-gray-600">
// 						Get real-time demand signals and AI trend insights.
// 					</span>
// 				</li>
// 				<li className="flex items-start gap-3">
// 					<CheckCircle
// 						className="mt-1 h-5 w-5 flex-shrink-0"
// 						style={{ color: "#22b1b7" }}
// 					/>
// 					<span className="text-gray-600">
// 						Create multilingual brochures with a single click.
// 					</span>
// 				</li>
// 				<li className="flex items-start gap-3">
// 					<CheckCircle
// 						className="mt-1 h-5 w-5 flex-shrink-0"
// 						style={{ color: "#22b1b7" }}
// 					/>
// 					<span className="text-gray-600">
// 						Maximize visibility with AI-powered exposure.
// 					</span>
// 				</li>
// 			</ul>
// 		),
// 		content: (
// 			<div className="flex h-full w-full flex-col items-center justify-start bg-gray-50 p-4">
// 				<h3 className="self-start text-lg font-bold text-gray-800">
// 					Project Demand Insights
// 				</h3>
// 				<div className="mt-4 flex h-48 w-full items-end justify-between gap-2">
// 					<div className="h-[60%] w-full rounded-t-lg bg-gray-200">
// 						<motion.div
// 							className="h-full w-full rounded-t-lg"
// 							style={{ backgroundColor: "#90d6dc" }}
// 							initial={{ height: "0%" }}
// 							whileInView={{ height: "60%" }}
// 						></motion.div>
// 					</div>
// 					<div className="h-[80%] w-full rounded-t-lg bg-gray-200">
// 						<motion.div
// 							className="h-full w-full rounded-t-lg"
// 							style={{ backgroundColor: "#56c1c7" }}
// 							initial={{ height: "0%" }}
// 							whileInView={{ height: "80%" }}
// 						></motion.div>
// 					</div>
// 					<div className="h-[70%] w-full rounded-t-lg bg-gray-200">
// 						<motion.div
// 							className="h-full w-full rounded-t-lg"
// 							style={{ backgroundColor: "#23b0b5" }}
// 							initial={{ height: "0%" }}
// 							whileInView={{ height: "70%" }}
// 						></motion.div>
// 					</div>
// 					<div className="h-[90%] w-full rounded-t-lg bg-gray-200">
// 						<motion.div
// 							className="h-full w-full rounded-t-lg"
// 							style={{ backgroundColor: "#22b1b7" }}
// 							initial={{ height: "0%" }}
// 							whileInView={{ height: "90%" }}
// 						></motion.div>
// 					</div>
// 				</div>
// 				<p className="mt-2 text-sm text-gray-500">Real-time demand signals</p>
// 			</div>
// 		),
// 	},
// 	{
// 		title: "Mortgage Brokers",
// 		description: (
// 			<ul className="ml-6 mt-8 space-y-4">
// 				<li className="flex items-start gap-3">
// 					<CheckCircle
// 						className="mt-1 h-5 w-5 flex-shrink-0"
// 						style={{ color: "#22b1b7" }}
// 					/>
// 					<span className="text-gray-600">
// 						Receive warm leads when buyers show intent to finance.
// 					</span>
// 				</li>
// 				<li className="flex items-start gap-3">
// 					<CheckCircle
// 						className="mt-1 h-5 w-5 flex-shrink-0"
// 						style={{ color: "#22b1b7" }}
// 					/>
// 					<span className="text-gray-600">
// 						Connect at the right moment in the property journey.
// 					</span>
// 				</li>
// 				<li className="flex items-start gap-3">
// 					<CheckCircle
// 						className="mt-1 h-5 w-5 flex-shrink-0"
// 						style={{ color: "#22b1b7" }}
// 					/>
// 					<span className="text-gray-600">
// 						Lead summaries & buyer behavior included.
// 					</span>
// 				</li>
// 				<li className="flex items-start gap-3">
// 					<CheckCircle
// 						className="mt-1 h-5 w-5 flex-shrink-0"
// 						style={{ color: "#22b1b7" }}
// 					/>
// 					<span className="text-gray-600">
// 						Seamless integration into Hayy.AI conversations.
// 					</span>
// 				</li>
// 				<li className="flex items-start gap-3">
// 					<CheckCircle
// 						className="mt-1 h-5 w-5 flex-shrink-0"
// 						style={{ color: "#22b1b7" }}
// 					/>
// 					<span className="text-gray-600">
// 						No spam. No chasing. Only precision-matched connections.
// 					</span>
// 				</li>
// 			</ul>
// 		),
// 		content: (
// 			<div
// 				className="flex h-full w-full flex-col items-center justify-center p-4 text-white"
// 				style={{ backgroundColor: "#23b0b5" }}
// 			>
// 				<div className="rounded-lg border-2 border-white/50 p-4 text-center">
// 					<Wallet className="mx-auto mb-2 h-10 w-10" />
// 					<h3 className="text-xl font-bold">New Finance Lead</h3>
// 					<p className="text-md mt-2" style={{ color: "#caeaf0" }}>
// 						Intent: Pre-approval
// 					</p>
// 					<p className="text-sm" style={{ color: "#caeaf0" }}>
// 						Property Value: AED 2.1M
// 					</p>
// 				</div>
// 			</div>
// 		),
// 	},
// ];

// export const StickyScrollComponent = ({
// 	content,
// }: {
// 	content: {
// 		title: string;
// 		description: React.ReactNode;
// 		content?: React.ReactNode | any;
// 	}[];
// }) => {
// 	const [activeCard, setActiveCard] = React.useState(0);
// 	const ref = useRef<any>(null);
// 	const { scrollYProgress } = useScroll({
// 		container: ref,
// 		offset: ["start start", "end start"],
// 	});
// 	const cardLength = content.length;

// 	useMotionValueEvent(scrollYProgress, "change", (latest) => {
// 		const cardsBreakpoints = content.map((_, index) => index / cardLength);
// 		const closestBreakpointIndex = cardsBreakpoints.reduce(
// 			(acc, breakpoint, index) => {
// 				const distance = Math.abs(latest - breakpoint);
// 				if (distance < Math.abs(latest - cardsBreakpoints[acc])) {
// 					return index;
// 				}
// 				return acc;
// 			},
// 			0,
// 		);
// 		setActiveCard(closestBreakpointIndex);
// 	});

// 	return (
// 		<motion.div
// 			className="no-scrollbar relative flex h-[50rem] justify-center space-x-32 overflow-y-auto bg-white"
// 			ref={ref}
// 		>
// 			<div className="div relative flex items-start px-4">
// 				<div className="max-w-2xl">
// 					{content.map((item, index) => (
// 						<div key={item.title + index} className="my-32">
// 							<motion.h2
// 								initial={{ opacity: 0 }}
// 								animate={{
// 									opacity: activeCard === index ? 1 : 0.5,
// 									color: activeCard === index ? "#22b1b7" : "#1f2937",
// 								}}
// 								className="text-3xl font-bold"
// 							>
// 								{item.title}
// 							</motion.h2>
// 							<motion.div
// 								initial={{ opacity: 0 }}
// 								animate={{ opacity: activeCard === index ? 1 : 0.5 }}
// 								className="text-kg mt-10 max-w-sm"
// 							>
// 								{item.description}
// 							</motion.div>
// 						</div>
// 					))}
// 					<div className="h-40" />
// 				</div>
// 			</div>
// 			<div className="sticky top-10 hidden h-[550px] w-[280px] lg:block">
// 				<div className="relative h-full w-full rounded-[40px] border-[10px] border-gray-800 bg-gray-800 shadow-2xl">
// 					<div className="absolute left-1/2 top-0 z-20 h-2 w-16 -translate-x-1/2 rounded-b-md bg-gray-800"></div>
// 					<div className="h-full w-full overflow-hidden rounded-[30px] bg-black">
// 						{content[activeCard].content ?? null}
// 					</div>
// 				</div>
// 			</div>
// 		</motion.div>
// 	);
// };

// const WorksForSection: React.FC = () => {
// 	return (
// 		<div className="bg-white py-20 lg:py-32">
// 			<style jsx global>{`
// 				.no-scrollbar::-webkit-scrollbar {
// 					display: none;
// 				}
// 				.no-scrollbar {
// 					-ms-overflow-style: none; /* IE and Edge */
// 					scrollbar-width: none; /* Firefox */
// 				}
// 			`}</style>
// 			<div className="container mx-auto max-w-7xl px-8">
// 				<h2 className="mb-12 text-center text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl">
// 					Who <span style={{ color: "#22b1b7" }}>Hayy.AI</span> Works For
// 				</h2>
// 			</div>
// 			<div className="px-4">
// 				<StickyScrollComponent content={content} />
// 			</div>
// 		</div>
// 	);
// };

// export default WorksForSection;

// https://d33609liqwio9r.cloudfront.net/2025-07-23T12:39:02.032Z-buyer%20(1).jpg
// https://d33609liqwio9r.cloudfront.net/2025-07-23T12:40:53.149Z-agent_broker2.jpg
// https://d33609liqwio9r.cloudfront.net/2025-07-23T12:44:01.943Z-developer%20(1).jpg
// https://d33609liqwio9r.cloudfront.net/2025-07-23T12:31:28.209Z-mortgage-brokers%20(1).jpg
