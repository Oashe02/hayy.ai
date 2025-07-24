"use client";

import React from "react";
import { motion } from "framer-motion";
import { Spotlight } from "../ui/Spotlight";
import { Button } from "../ui/button";
import Link from "next/link";
import { Boxes } from "../ui/background-boxes";
import { Zap } from "lucide-react";

const BlogHeroSection = () => {
	return (
		<div className="relative flex h-[calc(90vh-85px)] w-full items-center justify-center overflow-hidden bg-[#040711]">
			{/* Animated Background */}
			<div className="absolute inset-0 z-0">
				<Boxes />
			</div>

			{/* Content Grid */}
			<div className="relative z-10 grid w-full max-w-7xl grid-cols-1 items-center gap-6 px-4 sm:px-8 md:grid-cols-12 lg:px-10">
				{/* Left Content */}
				<div className="text-center md:col-span-7 md:text-left">
					<motion.h1
						className="mb-4 text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl"
						initial={{ opacity: 0, y: 20 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.8 }}
					>
						<span className="bg-gradient-to-r from-white to-purple-300 bg-clip-text text-transparent">
							Insights & Stories
						</span>
						<span className="block text-white">From the Klugsys Blog</span>
					</motion.h1>

					<motion.p
						className="mb-6 max-w-xl text-base text-gray-300 sm:text-lg"
						initial={{ opacity: 0, y: 20 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.8, delay: 0.2 }}
					>
						Explore expert articles, company news, and thought leadership on AI,
						technology, and innovation. Stay inspired and informed with our
						latest blog posts.
					</motion.p>

					<motion.div
						className="flex flex-col items-center justify-center gap-4 sm:flex-row md:justify-start"
						initial={{ opacity: 0, y: 20 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.8, delay: 0.3 }}
					>
						<motion.div whileHover={{ y: -6 }} whileTap={{ scale: 0.97 }}>
							<Link href="/blog/autonomous-ai-agents">
								<Button className="rounded-full bg-white px-6 py-3 text-sm text-black hover:bg-gray-100 sm:text-base">
									Read Latest Posts
								</Button>
							</Link>
						</motion.div>
						<motion.div whileHover={{ y: -6 }} whileTap={{ scale: 0.97 }}>
							<Link href="/contact-us">
								<Button
									variant="outline"
									className="rounded-full border-purple-500 px-6 py-3 text-sm text-purple-400 hover:bg-purple-500 hover:text-white sm:text-base"
								>
									Get A Quote
								</Button>
							</Link>
						</motion.div>
					</motion.div>
				</div>

				{/* Right Video */}
				<motion.div
					className="relative h-[300px] sm:h-[400px] md:col-span-5"
					initial={{ opacity: 0, scale: 0.95 }}
					animate={{ opacity: 1, scale: 1 }}
					transition={{ duration: 0.8, delay: 0.4 }}
				>
					<motion.div
						initial={{ y: 0 }}
						animate={{ y: [0, -10, 0] }}
						transition={{
							repeat: Infinity,
							duration: 5,
							ease: "easeInOut",
						}}
						className="relative h-full w-full overflow-hidden rounded-xl shadow-[0_0_35px_8px_rgba(147,51,234,0.3)]"
					>
						<video
							autoPlay
							loop
							muted
							playsInline
							className="absolute inset-0 h-full w-full object-cover"
						>
							<source
								src="/assets/portfolio/portfolio_vid1.mp4"
								type="video/mp4"
							/>
							Your browser does not support the video tag.
						</video>
						<div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
					</motion.div>
				</motion.div>
			</div>
		</div>
	);
};

export default BlogHeroSection;
