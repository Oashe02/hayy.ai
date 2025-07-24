"use client";

import React, { useState } from "react";
import BlogHeroSection from "./BlogHeroSection";
import BlogIntroSection from "./BlogIntroSection";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { blogData } from "./blogdata/blogdata";
import ContactSection from "../homepage/contact-section";

const Blogs = () => {
	return (
		<div>
			<BlogHeroSection />
			<BlogIntroSection />

			<section className="relative z-10 mx-auto max-w-7xl px-4 py-16">
				<h2 className="mb-10 text-center text-3xl font-bold text-white sm:text-4xl">
					Featured Blog Topics
				</h2>
				<div
					className="pointer-events-none absolute left-1/2 top-1/2 z-0 flex h-[520px] w-[1200px] items-center justify-center"
					style={{ transform: "translate(-50%, -50%)" }}
				>
					<div className="relative h-full w-full">
						<div className="absolute left-1/2 top-1/2 h-60 w-60 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#8743B6] opacity-40 blur-3xl" />
					</div>
				</div>
				<div className="relative z-10 grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-3">
					{blogData.slice(0, 3).map((card, idx) => (
						<div
							key={idx}
							className="group relative flex h-[450px] w-full flex-col justify-end overflow-hidden rounded-2xl border border-[#2f2f41] bg-[#232336] shadow-lg transition-transform duration-300 hover:scale-105"
							style={{ willChange: "transform" }}
						>
							<div className="absolute inset-0 top-0 h-1/2 w-full">
								<Image
									src={card.image || "/placeholder.svg"}
									alt={card.title}
									fill
									className="rounded-t-2xl object-cover"
									sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
								/>
								<div className="absolute inset-0 rounded-t-2xl bg-gradient-to-t from-black/70 via-transparent to-transparent" />
							</div>
							<div className="relative z-10 flex h-full flex-col justify-end p-4">
								<h3 className="mb-2 text-lg font-semibold leading-tight text-white">
									{card.title}
								</h3>
								<p className="mb-2 line-clamp-3 text-sm text-gray-300">
									{card.shortDescription}
								</p>
								<a
									href={card.link}
									className="group mt-2 inline-block"
									tabIndex={-1}
								>
									<span className="relative inline-flex items-center justify-center overflow-hidden rounded-full bg-[#A855F7] px-6 py-2 text-sm font-semibold text-white shadow-lg transition-transform duration-200 group-hover:scale-105 group-hover:shadow-xl">
										<span className="relative z-10">Learn More</span>
										<span
											className="absolute left-0 top-0 h-full w-full bg-gradient-to-r from-white/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
											style={{ pointerEvents: "none" }}
										/>
									</span>
								</a>
							</div>
						</div>
					))}
				</div>
			</section>
			{/* <ContactSection /> */}
		</div>
	);
};

export default Blogs;
