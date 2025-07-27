"use client";

import React, { useState } from "react";
import { motion, AnimatePresence, Variants } from "framer-motion";

const faqData = [
	{
		question: "What is Hayy.AI and how is it different from a chatbot?",
		answer:
			"Hayy.AI is a full-fledged AI companion, not just a chatbot. While a chatbot follows a script, Hayy.AI understands intent, asks clarifying questions, performs tasks, and learns from your interactions to provide a truly personalized real estate experience.",
	},
	{
		question: "Who can use Hayy.AI — buyers, agents, or developers?",
		answer:
			"Hayy.AI is designed for everyone in the real estate ecosystem! Buyers and renters get a personalized search assistant, agents get powerful tools for lead generation and management, and developers get data-driven insights to optimize their projects.",
	},
	{
		question: "How does the Smart Match Engine work?",
		answer:
			"Our Smart Match Engine goes beyond simple filters. It analyzes over 50 lifestyle signals, market trends, and user behavior to connect buyers with properties that perfectly fit their needs, often before they even know what to search for.",
	},
	{
		question: "What are the benefits of joining the Early Access Program?",
		answer:
			"Early Access members get free access to our Professional Plan, the ability to use exclusive tools before the public, priority support, and a unique opportunity to influence the future features and direction of Hayy.AI.",
	},
	{
		question: "Is Hayy.AI available in multiple languages?",
		answer:
			"Yes! Hayy.AI is built with global users in mind and supports multiple languages for both property searches and interactions, making it the perfect tool for international real estate markets.",
	},
];

const AccordionItem = ({
	item,
}: {
	item: {
		question: string;
		answer: string;
	};
}) => {
	const [isOpen, setIsOpen] = useState(false);

	const iconVariants: Variants = {
		open: { rotate: 45 },
		closed: { rotate: 0 },
	};

	const answerVariants: Variants = {
		open: { opacity: 1, height: "auto", marginTop: "16px" },
		closed: { opacity: 0, height: 0, marginTop: "0px" },
	};

	return (
		<div className="border-b border-white/20 py-6">
			<motion.header
				className="flex cursor-pointer items-center justify-between"
				onClick={() => setIsOpen(!isOpen)}
				initial={false}
			>
				<div className="flex items-center gap-4">
					<div className="h-2 w-2 rounded-full bg-white" />
					<h3 className="text-lg font-medium">{item.question}</h3>
				</div>
				<motion.div
					variants={iconVariants}
					animate={isOpen ? "open" : "closed"}
					transition={{ duration: 0.2 }}
				>
					<svg
						width="24"
						height="24"
						viewBox="0 0 24 24"
						fill="none"
						xmlns="http://www.w3.org/2000/svg"
					>
						<path
							d="M12 5V19M5 12H19"
							stroke="white"
							strokeWidth="2"
							strokeLinecap="round"
							strokeLinejoin="round"
						/>
					</svg>
				</motion.div>
			</motion.header>
			<AnimatePresence initial={false}>
				{isOpen && (
					<motion.div
						key="content"
						initial="closed"
						animate="open"
						exit="closed"
						variants={answerVariants}
						transition={{ duration: 0.3, ease: "easeInOut" }}
						className="overflow-hidden"
					>
						<p className="text-white/80">{item.answer}</p>
					</motion.div>
				)}
			</AnimatePresence>
		</div>
	);
};

const FaqSection = () => {
	return (
		<section
			className="relative z-20 w-full rounded-t-[60px] px-4 pb-20 pt-24 text-white sm:pt-32"
			style={{
				background: "linear-gradient(135deg, #22686B, #a8e3e6, #22B1B7)",
			}}
		>
			{/* bg-gradient-to-br from-[#22686B] to-[#22B1B7] */}
			<div
				className="absolute right-0 top-0 h-96 w-96 opacity-20"
				style={{
					backgroundImage: "radial-gradient(white 1px, transparent 1px)",
					backgroundSize: "16px 16px",
					maskImage:
						"radial-gradient(circle at center, white 50%, transparent 100%)",
				}}
			></div>

			<div className="relative z-10 mx-auto max-w-4xl">
				{/* Header */}
				<motion.div
					className="mb-16 text-center"
					initial={{ opacity: 0, y: -30 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true }}
					transition={{ duration: 0.7 }}
				>
					<h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
						Frequently asked questions
					</h1>
				</motion.div>

				{/* Accordion */}
				<div className="mb-20">
					{faqData.map((item, index) => (
						<AccordionItem key={index} item={item} />
					))}
				</div>

				<div className="absolute -bottom-40 left-4 right-4 z-50 mx-auto max-w-6xl translate-y-1/2 transform">
					<motion.div
						className="relative mx-auto max-w-6xl overflow-hidden rounded-2xl bg-white p-8 text-gray-800 shadow-2xl"
						style={{ zIndex: 50 }}
						initial={{ opacity: 0, scale: 0.9 }}
						whileInView={{ opacity: 1, scale: 1 }}
						viewport={{ once: true }}
						transition={{ duration: 0.7, delay: 0.3 }}
					>
						<div className="absolute -right-20 -top-20 h-48 w-48 rounded-full bg-teal-100/50 blur-2xl filter"></div>
						<div className="relative z-10 grid grid-cols-1 items-center gap-6 md:grid-cols-3">
							<div className="md:col-span-2">
								<h2 className="text-2xl font-bold">
									Looking to transform your real estate journey?
								</h2>
								<p className="mt-2 text-gray-600">
									Let Hayy.AI simplify how you search, connect, and close —
									smarter and faster.
								</p>
							</div>
							<div className="text-center">
								<button className="rounded-lg bg-teal-400 px-8 py-3 font-semibold text-white shadow-lg shadow-teal-400/30 transition-colors hover:bg-teal-500">
									Join Now
								</button>
							</div>
						</div>
					</motion.div>
				</div>
			</div>
		</section>
	);
};

export default FaqSection;
