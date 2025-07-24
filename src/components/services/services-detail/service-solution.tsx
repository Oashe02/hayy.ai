"use client";

import { motion } from "framer-motion";
import { Eye, PlusCircle, Zap } from "lucide-react";
import { GlowingEffect } from "../ui/glowing-effect";
import Image from "next/image";
import { Meteors } from "../ui/meteor";
import { Lens } from "../ui/lens-effect";
import { useState } from "react";
import { ServiceProps } from "../servicesData/services-data";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function ServiceSolution({
	service,
}: {
	service: ServiceProps;
}) {
	const [isHovering, setIsHovering] = useState(false);
	const pathname = usePathname();

	return (
		<div className="min-h-screen bg-[#040711] p-4 sm:p-6 md:p-8">
			<div className="mx-auto max-w-7xl">
				<div className="mb-8 grid grid-cols-1 gap-8 md:mb-12 lg:mb-16 lg:grid-cols-2">
					<div className="space-y-6 md:space-y-8">
						<motion.h1
							initial={{ opacity: 0, y: 20 }}
							animate={{ opacity: 1, y: 0 }}
							className="text-2xl font-bold leading-tight text-white sm:text-3xl md:text-4xl lg:text-5xl"
						>
							{service.headline2}
						</motion.h1>

						<div className="relative z-0 h-auto w-full space-y-6 rounded-2xl border border-gray-700/50 bg-gray-800/40 p-4 backdrop-blur-sm sm:p-6 lg:h-[350px] lg:w-[800px]">
							<div className="flex flex-col items-start justify-start gap-6 rounded-2xl md:gap-8 lg:gap-12">
								<GlowingEffect
									proximity={100}
									spread={30}
									blur={2}
									movementDuration={1.5}
									borderWidth={2}
								/>
								{service.headline2Data.map((item, idx) => (
									<motion.div
										key={idx}
										initial={{ opacity: 0, x: -20 }}
										animate={{ opacity: 1, x: 0 }}
										transition={{ delay: 0.2 + idx * 0.2 }}
									>
										<div className="flex w-full items-start gap-3 sm:gap-4 lg:w-[600px]">
											<div className="mt-1 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-black sm:h-10 sm:w-10">
												<PlusCircle className="h-6 w-6 text-white sm:h-8 sm:w-8 lg:h-10 lg:w-10" />
											</div>
											<div>
												<h3 className="mb-2 text-lg font-semibold text-white sm:text-xl">
													{item.title}
												</h3>
												<p className="text-base leading-relaxed text-gray-300 sm:text-lg">
													{item.description}
												</p>
											</div>
										</div>
									</motion.div>
								))}
							</div>
						</div>
					</div>

					{/* Right Images */}
					<div className="space-y-6 lg:space-y-6">
						{/* Large Image */}
						<motion.div
							initial={{ opacity: 0, scale: 0.95 }}
							animate={{ opacity: 1, scale: 1 }}
							transition={{ delay: 0.3 }}
							className="relative mx-auto h-48 w-full max-w-sm overflow-hidden rounded-2xl sm:h-56 md:h-64 lg:ml-20 lg:h-64 lg:w-96"
						>
							<Image
								src={service.secondaryImage}
								alt="Ai Image"
								fill
								className="object-cover"
							/>
						</motion.div>

						{/* Small Image */}
						<div className="flex justify-center lg:justify-start">
							<Lens
								zoomFactor={2}
								lensSize={180}
								hovering={isHovering}
								setHovering={setIsHovering}
							>
								<motion.div
									initial={{ opacity: 0, scale: 0.95 }}
									animate={{ opacity: 1, scale: 1 }}
									transition={{ delay: 0.5 }}
									className="relative z-10 h-48 w-screen overflow-hidden rounded-2xl sm:h-56 md:h-64 md:w-96 lg:ml-20"
								>
									<Image
										src={service.thirdImg}
										alt="Ai Image"
										fill
										className="object-cover"
									/>
								</motion.div>
							</Lens>
						</div>
					</div>
				</div>

				{/* Bottom Section */}
				<div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2">
					<motion.div
						initial={{ opacity: 0, scale: 0.95 }}
						animate={{ opacity: 1, scale: 1 }}
						transition={{ delay: 0.6 }}
						className="relative z-10 mx-auto h-64 w-full max-w-sm overflow-hidden rounded-2xl sm:h-80 sm:max-w-md md:h-96 md:max-w-lg lg:mx-0 lg:h-[500px] lg:w-[500px] lg:max-w-none"
					>
						<Image
							src={service.fourthImg}
							alt="Ai Image"
							fill
							className="object-contain"
						/>
					</motion.div>

					{/* Content Right */}
					<div className="space-y-4 text-center lg:space-y-6 lg:text-left">
						<motion.h2
							initial={{ opacity: 0, y: 20 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ delay: 0.7 }}
							className="text-2xl font-bold leading-tight text-white sm:text-3xl lg:text-4xl"
						>
							{service.headline3}
						</motion.h2>

						<motion.p
							initial={{ opacity: 0, y: 20 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ delay: 0.8 }}
							className="leading-relaxed text-gray-300"
						>
							{service.shortDescription}
						</motion.p>

						<motion.div
							initial={{ opacity: 0 }}
							animate={{ opacity: 1 }}
							transition={{ delay: 0.9 }}
							className="relative flex items-center justify-center gap-2 pt-4 lg:justify-start"
						>
							<Link href={"/services"}>
								<button
									className="relative flex items-center rounded-full bg-[#23232b] px-4 py-2 pr-2 text-sm font-medium text-white shadow-lg transition-transform duration-200 hover:-translate-y-1 focus:outline-none sm:px-6"
									style={{ boxShadow: "0 2px 16px 0 #6C47FF44" }}
								>
									<span className="mr-3 sm:mr-4">Explore Services</span>
									<motion.span
										className="flex h-7 w-7 items-center justify-center rounded-full bg-[#040711] sm:h-8 sm:w-8"
										animate={{ x: [0, 10, 0] }}
										transition={{
											duration: 2.5, // slower animation
											repeat: Infinity,
											ease: "easeInOut",
										}}
									>
										<svg
											width="16"
											height="16"
											viewBox="0 0 18 18"
											fill="none"
											xmlns="http://www.w3.org/2000/svg"
											className="sm:h-[18px] sm:w-[18px]"
										>
											<path
												d="M6 9H12"
												stroke="white"
												strokeWidth="2"
												strokeLinecap="round"
												strokeLinejoin="round"
											/>
											<path
												d="M9 6L12 9L9 12"
												stroke="white"
												strokeWidth="2"
												strokeLinecap="round"
												strokeLinejoin="round"
											/>
										</svg>
									</motion.span>
								</button>
							</Link>
						</motion.div>
					</div>
				</div>

				<div className="flex items-center justify-center py-12 md:py-16 lg:py-20">
					<div className="relative flex w-full max-w-5xl flex-col items-center overflow-hidden rounded-2xl border border-gray-700/50 bg-gray-800/40 p-6 text-center shadow-xl backdrop-blur-sm sm:p-8 md:p-12 lg:p-16">
						<GlowingEffect
							proximity={100}
							spread={30}
							blur={2}
							movementDuration={1.5}
							borderWidth={2}
						/>
						{/* <Meteors number={5} /> */}
						<h2 className="mb-4 text-2xl font-bold text-white sm:text-3xl md:mb-6 md:text-4xl lg:text-5xl">
							{service.headline4}
						</h2>
						<p className="mb-6 max-w-2xl text-sm text-gray-300 sm:text-base md:mb-8">
							{service.ctadescription}
						</p>
						{pathname === "/en/services/vr-ar-experiences/" ? (
							<button
								className="cursor-not-allowed rounded-full bg-[#d447ff] px-6 py-2.5 text-sm font-semibold text-white shadow-lg transition-transform duration-200 focus:outline-none sm:px-8 sm:py-3 sm:text-base"
								style={{ pointerEvents: "none" }}
								disabled
							>
								Coming Soon
							</button>
						) : (
							<Link href={"/contact-us"}>
								<button className="rounded-full bg-[#d447ff] px-6 py-2.5 text-sm font-semibold text-white shadow-lg transition-transform duration-200 hover:-translate-y-1 focus:outline-none sm:px-8 sm:py-3 sm:text-base">
									Get Started
								</button>
							</Link>
						)}
						{/* Optional: subtle blue border glow */}
						{/* <div
							className="pointer-events-none absolute inset-0 rounded-2xl border-2 border-blue-500/40"
							style={{ boxShadow: "0 0 24px 0 #6C47FF22" }}
						/> */}
					</div>
				</div>
			</div>
		</div>
	);
}
