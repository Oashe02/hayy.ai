import React from "react";
import { motion, Variants } from "framer-motion";
import { Facebook, Linkedin, Twitter, ArrowRight } from "lucide-react";
import Link from "next/link";

// --- Card Component for the Hero Section ---
const Card = ({
	title,
	description,
	imageSrc,
	className,
}: {
	title: string;
	description: string;
	imageSrc: string;
	className?: string;
}) => (
	<div
		className={`relative z-30 flex w-[300px] items-center justify-center gap-2 rounded-xl border border-white/30 bg-gradient-to-r from-[#5CDDE3] to-[#BDE8EA] p-4 shadow-lg ${className}`}
	>
		<img
			src={imageSrc}
			alt={title}
			className="object-fit mb-2 h-16 w-20 rounded-md"
		/>
		<div>
			<h4 className="text-sm font-bold text-gray-700">{title}</h4>
			<p className="mt-1 text-xs text-gray-600">{description}</p>
		</div>
	</div>
);

// --- Mobile Card Component ---
const MobileCard = ({
	title,
	description,
	imageSrc,
}: {
	title: string;
	description: string;
	imageSrc: string;
}) => (
	<div className="flex w-full max-w-sm items-center gap-3 rounded-xl border border-white/30 bg-gradient-to-r from-[#5CDDE3] to-[#BDE8EA] p-4 shadow-lg">
		<img
			src={imageSrc}
			alt={title}
			className="h-12 w-16 rounded-md object-cover"
		/>
		<div className="flex-1">
			<h4 className="text-sm font-bold text-gray-700">{title}</h4>
			<p className="mt-1 text-xs text-gray-600">{description}</p>
		</div>
	</div>
);

// --- Desktop Hero Section (Unchanged) ---
export const DesktopHeroSection = () => {
	const sectionVariants: Variants = {
		hidden: { opacity: 0 },
		visible: {
			opacity: 1,
			transition: { staggerChildren: 0.2, delayChildren: 0.3 },
		},
	};

	return (
		<section
			className="relative flex min-h-screen w-full items-center justify-center overflow-hidden rounded-b-[60px] px-4 pb-12 pt-24 lg:pb-0 lg:pt-0"
			style={{
				background: "linear-gradient(135deg, #C1FCFE, #E7FCFF, #5EC3C7)",
			}}
		>
			<div className="mx-auto w-full max-w-7xl">
				<motion.div
					className="flex items-center justify-between gap-16"
					initial="hidden"
					animate="visible"
					variants={sectionVariants}
				>
					{/* Left Column */}
					<motion.div variants={sectionVariants}>
						<div className="mt-20 flex flex-col items-start justify-between gap-12">
							<h1 className="text-5xl font-bold leading-tight text-gray-800 lg:text-7xl">
								The Future Of Real Estate <br /> Is Here, Pick From <br />{" "}
								Brochure
							</h1>
							<p className="mt-6 text-2xl font-medium text-gray-600">
								Smart. Seamless. Scalable
							</p>
							<div className="mt-10 flex items-center gap-8">
								<button className="rounded-full bg-[#22B1B7] px-8 py-3 font-semibold text-white shadow-lg transition-colors duration-300 hover:bg-[#21dbe1]">
									Explore
								</button>
								<a
									href="#"
									className="flex items-center gap-2 font-semibold text-[#22B1B7] hover:text-[#21dbe1]"
								>
									Learn More <ArrowRight className="h-5 w-5" />
								</a>
							</div>
						</div>

						<motion.div
							className="absolute right-[350px] top-[250px] z-10"
							variants={{
								hidden: { opacity: 0, scale: 0.5 },
								visible: { opacity: 1, scale: 1 },
							}}
							transition={{ duration: 0.5 }}
						>
							<img
								src="/assets/home/hero-robot.png"
								alt="AI Bot"
								className="h-auto w-60 object-contain drop-shadow-2xl"
							/>
						</motion.div>
					</motion.div>

					{/* Right Column */}
					<motion.div className="relative h-[500px]" variants={sectionVariants}>
						{/* Static Cards */}
						<Card
							title="Buyer / Renter & Investor"
							description="Discover, compare, and invest in real estate with AI assistance."
							imageSrc="/assets/home/herocard-1.png"
							className="absolute -left-[550px] top-[250px] -mt-8"
						/>
						<Card
							title="Real Estate Brokers"
							description="Connect buyers, sellers, and investors with the right properties."
							imageSrc="/assets/home/herocard-2.png"
							className="absolute -left-[450px] top-[350px]"
						/>
						<Card
							title="Mortgage Brokers"
							description="AI-powered tools for loan comparison and borrower insights."
							imageSrc="/assets/home/herocard-3.png"
							className="absolute left-20 top-[200px]"
						/>
						<Card
							title="Services"
							description="Interior Design, Insurance, Packer and Mover Services"
							imageSrc="/assets/home/herocard-4.png"
							className="absolute bottom-1/2 right-0"
						/>

						{/* Social Icons */}
						<motion.div
							className="flex-end absolute -bottom-20 -left-[30px] flex gap-3"
							variants={{ hidden: { opacity: 0 }, visible: { opacity: 1 } }}
							transition={{ delay: 1.2 }}
						>
							<Link
								href="#"
								className="flex h-8 w-8 items-center justify-center rounded-full border border-gray-700 text-gray-700 hover:border-white hover:text-white"
							>
								fb
							</Link>
							<Link
								href="#"
								className="flex h-8 w-8 items-center justify-center rounded-full border border-gray-700 text-gray-700 hover:border-white hover:text-white"
							>
								tw
							</Link>
							<Link
								href="#"
								className="flex h-8 w-8 items-center justify-center rounded-full border border-gray-700 text-gray-700 hover:border-white hover:text-white"
							>
								in
							</Link>
						</motion.div>
					</motion.div>
				</motion.div>
			</div>
		</section>
	);
};

// --- Mobile Hero Section ---
export const MobileHeroSection = () => {
	const sectionVariants: Variants = {
		hidden: { opacity: 0 },
		visible: {
			opacity: 1,
			transition: { staggerChildren: 0.2, delayChildren: 0.3 },
		},
	};

	return (
		<section
			className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden rounded-b-[30px] px-4 pb-12 pt-24"
			style={{
				background: "linear-gradient(135deg, #C1FCFE, #E7FCFF, #5EC3C7)",
			}}
		>
			<div className="mx-auto w-full max-w-lg">
				<motion.div
					className="flex flex-col items-center text-center"
					initial="hidden"
					animate="visible"
					variants={sectionVariants}
				>
					{/* Main Content */}
					<motion.div variants={sectionVariants} className="space-y-6">
						<h1 className="text-3xl font-bold leading-tight text-gray-800 sm:text-4xl">
							The Future Of Real Estate Is Here, Pick From Brochure
						</h1>
						<p className="text-lg font-medium text-gray-600 sm:text-xl">
							Smart. Seamless. Scalable
						</p>

						{/* AI Robot */}
						<motion.div
							className="flex justify-center py-6"
							variants={{
								hidden: { opacity: 0, scale: 0.5 },
								visible: { opacity: 1, scale: 1 },
							}}
							transition={{ duration: 0.5 }}
						>
							<img
								src="/assets/home/hero-robot.png"
								alt="AI Bot"
								className="h-auto w-48 object-contain drop-shadow-2xl sm:w-56"
							/>
						</motion.div>

						{/* Buttons */}
						<div className="flex flex-col gap-4 sm:flex-row sm:justify-center sm:gap-6">
							<button className="rounded-full bg-[#22B1B7] px-6 py-3 font-semibold text-white shadow-lg transition-colors duration-300 hover:bg-[#21dbe1] sm:px-8">
								Explore
							</button>
							<a
								href="#"
								className="flex items-center justify-center gap-2 font-semibold text-[#22B1B7] hover:text-[#21dbe1]"
							>
								Learn More <ArrowRight className="h-5 w-5" />
							</a>
						</div>
					</motion.div>

					{/* Cards Section */}
					<motion.div
						variants={sectionVariants}
						className="mt-12 w-full space-y-4"
					>
						<MobileCard
							title="Buyer / Renter & Investor"
							description="Discover, compare, and invest in real estate with AI assistance."
							imageSrc="/assets/home/herocard-1.png"
						/>
						<MobileCard
							title="Real Estate Brokers"
							description="Connect buyers, sellers, and investors with the right properties."
							imageSrc="/assets/home/herocard-2.png"
						/>
						<MobileCard
							title="Mortgage Brokers"
							description="AI-powered tools for loan comparison and borrower insights."
							imageSrc="/assets/home/herocard-3.png"
						/>
						<MobileCard
							title="Services"
							description="Interior Design, Insurance, Packer and Mover Services"
							imageSrc="/assets/home/herocard-4.png"
						/>
					</motion.div>

					{/* Social Icons */}
					<motion.div
						className="mt-8 flex justify-center gap-3"
						variants={{ hidden: { opacity: 0 }, visible: { opacity: 1 } }}
						transition={{ delay: 1.2 }}
					>
						<Link
							href="#"
							className="flex h-8 w-8 items-center justify-center rounded-full border border-gray-700 text-gray-700 hover:border-white hover:text-white"
						>
							fb
						</Link>
						<Link
							href="#"
							className="flex h-8 w-8 items-center justify-center rounded-full border border-gray-700 text-gray-700 hover:border-white hover:text-white"
						>
							tw
						</Link>
						<Link
							href="#"
							className="flex h-8 w-8 items-center justify-center rounded-full border border-gray-700 text-gray-700 hover:border-white hover:text-white"
						>
							in
						</Link>
					</motion.div>
				</motion.div>
			</div>
		</section>
	);
};
