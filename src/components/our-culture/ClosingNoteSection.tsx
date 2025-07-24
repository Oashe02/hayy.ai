"use client";
import React from "react";
import { motion } from "motion/react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function ClosingNoteSection() {
	return (
		<section className="bg-black pb-8">
			<motion.div
				initial={{ opacity: 0, y: 20 }}
				whileInView={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.7 }}
				className="mx-auto max-w-2xl text-center"
			>
				<h2 className="mb-4 text-2xl font-bold text-purple-400">
					Ready to shape the future?
				</h2>
				<p className="mb-6 text-base text-gray-300">
					If you&apos;re driven by innovation, teamwork, and purpose, KLUGSYS is
					the place to build your career. Explore opportunities and learn how we
					work.
				</p>
				<motion.button whileHover={{ y: -6 }} whileTap={{ scale: 0.97 }}>
					<Link href="/careers">
						<span className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-medium text-black shadow-md transition hover:bg-gray-100">
							Explore Opportunities
							<ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
						</span>
					</Link>
				</motion.button>
			</motion.div>
		</section>
	);
}
