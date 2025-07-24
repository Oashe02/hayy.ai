import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { Button } from "../ui/button";
import Link from "next/link";

const BlogIntroSection = () => {
	return (
		<section className="relative flex w-full flex-col items-center justify-center overflow-hidden bg-[#040711] px-4 pt-20 sm:px-8 lg:px-20">
			<div className="absolute inset-0 h-full w-full overflow-hidden">
				<video
					autoPlay
					loop
					muted
					playsInline
					className="absolute inset-0 h-auto min-h-full w-auto min-w-full object-cover opacity-30"
					style={{
						left: "50%",
						top: "50%",
						transform: "translate(-50%, -50%)",
					}}
				>
					<source src="/assets/portfolio/portfolio_vid4.mp4" type="video/mp4" />
					Your browser does not support the video tag.
				</video>
				<div className="absolute inset-0 bg-black/60" />
			</div>

			<div className="relative z-10 mx-auto max-w-7xl">
				<div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
					<motion.div
						initial={{ opacity: 0, x: -20 }}
						animate={{ opacity: 1, x: 0 }}
						transition={{ duration: 0.8 }}
						className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl shadow-2xl"
					>
						<Image
							src="https://d33609liqwio9r.cloudfront.net/2025-07-19T11:36:08.798Z-college-students-reviewing-programing-code-2025-01-29-08-36-04-utc%20(1).webp"
							alt="Featured blog post"
							fill
							className="object-contain"
							priority
						/>
						<div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
						<div className="absolute bottom-20 left-6 right-6">
							<span className="mb-2 inline-block rounded-full bg-pink-500/80 px-3 py-1 text-xs font-medium text-white">
								Featured Article
							</span>
							<h3 className="text-xl font-bold text-white">
								The Future of AI in Everyday Life
							</h3>
						</div>
					</motion.div>

					<motion.div
						initial={{ opacity: 0, x: 20 }}
						animate={{ opacity: 1, x: 0 }}
						transition={{ duration: 0.8, delay: 0.2 }}
					>
						<h2 className="mb-6 text-3xl font-bold text-white sm:text-4xl">
							<span className="text-pink-500">Beyond Automation</span>: Why
							Autonomous AI Agents Are the Future of Enterprise Efficiency
						</h2>
						<p className="mb-8 text-lg text-gray-300">
							Autonomous AI agents are revolutionizing the way enterprises
							operate—moving beyond simple automation to deliver intelligent,
							adaptive solutions that boost productivity, streamline workflows,
							and unlock new opportunities for innovation and growth.
						</p>

						<div className="mt-8 flex justify-end">
							<motion.div whileHover={{ y: -6 }} whileTap={{ scale: 0.97 }}>
								<Link href={"/blog/autonomous-ai-agents"}>
									<Button
										size="lg"
										className="rounded-full bg-white px-6 py-2 text-sm font-medium text-black hover:bg-gray-100"
									>
										View In Detail
									</Button>
								</Link>
							</motion.div>
						</div>
					</motion.div>
				</div>
			</div>
		</section>
	);
};

export default BlogIntroSection;
