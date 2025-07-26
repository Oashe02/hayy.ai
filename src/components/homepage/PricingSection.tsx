import React, { useState } from "react";
import { motion } from "framer-motion";

const CheckIcon = () => (
	<svg
		width="20"
		height="20"
		viewBox="0 0 24 24"
		fill="none"
		xmlns="http://www.w3.org/2000/svg"
		className="text-[#22B1B7]"
	>
		<circle cx="12" cy="12" r="10" fill="currentColor" />
		<path
			d="m9 12 2 2 4-4"
			stroke="white"
			strokeWidth="2"
			strokeLinecap="round"
			strokeLinejoin="round"
		/>
	</svg>
);

const PricingCard = ({
	title,
	subtitle,
	badge,
	features,
	buttonText,
	buttonStyle,
	isCenter = false,
	isLast = false,
	savings,
}: {
	title: string;
	subtitle?: string;
	badge?: string | null;
	features: string[];
	buttonText: string;
	buttonStyle?: "primary" | "secondary" | "outline";
	isCenter?: boolean;
	isLast?: boolean;
	savings?: string;
}) => {
	const subtitleColor = isLast
		? "text-[#34C6CC]"
		: isCenter
			? "text-teal-100"
			: "text-[#A6A6A6]";

	return (
		<motion.div
			className={`relative z-20 flex flex-col items-center justify-center gap-2 overflow-hidden transition-all duration-300 ${
				isCenter
					? "scale-120 m-2 rounded-3xl border border-[#22B1B7] bg-[#22B1B7] p-4 text-white shadow-2xl"
					: "bg-white text-gray-900 hover:shadow-lg"
			}`}
			initial={{ opacity: 0, y: 20 }}
			animate={{ opacity: 1, y: 0 }}
			transition={{ duration: 0.5 }}
		>
			{/* Title */}
			<div className="z-20 mb-6 text-center">
				<h3
					className={`mb-2 text-3xl font-bold ${isCenter ? "text-white" : "text-gray-900"}`}
				>
					{title}
				</h3>
				{subtitle && (
					<p className={`mt-6 w-60 text-lg font-semibold ${subtitleColor}`}>
						{subtitle}
					</p>
				)}
			</div>

			{/* Badge */}
			{badge && (
				<div className="z-20 mb-6 text-center">
					<span
						className={`inline-block rounded-xl p-2 text-xl font-medium ${
							isCenter ? "bg-white text-teal-500" : "bg-gray-100 text-gray-700"
						}`}
					>
						{badge}
					</span>
				</div>
			)}

			{isCenter && (
				<div className="absolute z-0 h-[500px] w-[500px] rounded-full bg-[#37BDC2]"></div>
			)}

			{/* Special center card content */}
			{isCenter && (
				<div className="z-20 mb-6 text-center">
					<div className="mb-2 w-60 text-2xl font-medium">
						Unlock with Early Access Invite
					</div>
					{savings && (
						<div className="mt-2 rounded-xl bg-[#22B1B7] py-2 text-base text-teal-100">
							{savings}
						</div>
					)}
				</div>
			)}

			{/* Features list */}
			<div
				className={`z-20 mb-8 rounded-2xl p-6 ${isCenter ? "bg-white" : "bg-transparent"}`}
			>
				<ul className="space-y-4">
					{features.map((feature, index) => (
						<li key={index} className="flex items-center gap-3">
							<CheckIcon />
							<span
								className={`text-base ${isCenter ? "text-gray-700" : "text-gray-700"}`}
							>
								{feature}
							</span>
						</li>
					))}
				</ul>
				{/* Button */}
				<button
					className={`z-20 mt-10 w-full rounded-xl px-6 py-4 text-lg font-semibold transition-all duration-300 ${
						buttonStyle === "primary"
							? "bg-[#22B1B7] text-white hover:bg-[#2dd6dc]"
							: "text-[#22B1B7] hover:text-[#2ddbe1]"
					}" }`}
				>
					{buttonText}
				</button>
			</div>
		</motion.div>
	);
};

const PricingSection = () => {
	const [billingPeriod, setBillingPeriod] = useState("yearly");

	const plans = [
		{
			title: "Standard",
			subtitle: "Have a go and test your superpowers",
			badge: "Included in Early Access",
			features: [
				"1 Users Included",
				"25 Listings Cap",
				"25/month Smart Match Engine",
				"Multilingual Brochures",
				"Calendar Sync",
				"Listing Analytics",
				"15 min/month AI Voice Assistant",
			],
			buttonText: "Signup for free",
			buttonStyle: "outline",
		},
		{
			title: "Professional",
			subtitle: "Experiment the power of infinite possibilities",
			badge: null,
			features: [
				"1 Users Included",
				"25 Listings Cap",
				"100/month Smart Match Engine",
				"Multilingual Brochures",
				"Calendar Sync",
				"Listing Analytics",
				"30 min/monthAI Voice Assistant",
			],
			buttonText: "Go to pro",
			buttonStyle: "primary",
			isCenter: true,
			savings: "Save AED 50 a year",
		},
		{
			title: "Premium",
			subtitle: "Unveil new superpowers and join the Design League",
			badge: "Included in Early Access",
			features: [
				"1 Users Included",
				"25 Listings Cap",
				"Unlimited Smart Match Engine",
				"Multilingual Brochures",
				"Calendar Sync",
				"Listing Analytics",
				"60 min/month AI Voice Assistant",
			],
			buttonText: "Signup for free",
			buttonStyle: "outline",
			isLast: true,
		},
	];

	return (
		<section className="relative w-full bg-white px-4 py-24 sm:py-32">
			<div className="mx-auto max-w-7xl">
				{/* Header */}
				<div className="mb-16 text-center">
					<h2 className="mb-4 text-4xl font-bold text-gray-900 sm:text-5xl">
						Choose Plan <br /> That's Right For You
					</h2>

					<p className="mb-8 text-[#808080]">
						(Available after launch – free during early access)
					</p>

					{/* Billing Toggle */}
					<div className="inline-flex rounded-xl bg-gray-100 p-1">
						<button
							onClick={() => setBillingPeriod("monthly")}
							className={`rounded-lg px-8 py-3 font-medium transition-all duration-300 ${
								billingPeriod === "monthly"
									? "bg-[#22B1B7] text-white shadow-sm"
									: "text-gray-600 hover:text-gray-900"
							}`}
						>
							Bill Monthly
						</button>
						<button
							onClick={() => setBillingPeriod("yearly")}
							className={`rounded-lg px-8 py-3 font-medium transition-all duration-300 ${
								billingPeriod === "yearly"
									? "bg-[#22B1B7] text-white shadow-sm"
									: "text-gray-600 hover:text-gray-900"
							}`}
						>
							Bill Yearly
						</button>
					</div>
				</div>

				<div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-3">
					{plans.map((plan, index) => (
						<PricingCard
							key={index}
							title={plan.title}
							subtitle={plan.subtitle}
							badge={plan.badge}
							features={plan.features}
							buttonText={plan.buttonText}
							buttonStyle={
								plan.buttonStyle as "primary" | "secondary" | "outline"
							}
							isCenter={plan.isCenter}
							isLast={plan.isLast}
							savings={plan.savings}
						/>
					))}
				</div>
			</div>
		</section>
	);
};

export default PricingSection;
