"use client";

import React, { useState } from "react";
import { cn } from "@/lib/utils";
import { AnimatePresence, motion } from "framer-motion";

type HoverCardItem = {
	customContent: React.ReactNode;
	link?: string; // Make link optional
	icon?: React.ReactNode;
};

export const HoverEffect = ({
	items,
	className,
}: {
	items: HoverCardItem[];
	className?: string;
}) => {
	const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

	return (
		<div
			className={cn(
				"grid grid-cols-1 gap-6 py-10 sm:grid-cols-2 lg:grid-cols-3",
				className,
			)}
		>
			{items.map((item, idx) => (
				<a
					href={item?.link}
					key={idx}
					className="group relative block h-full w-full p-2"
					onMouseEnter={() => setHoveredIndex(idx)}
					onMouseLeave={() => setHoveredIndex(null)}
				>
					<AnimatePresence>
						{hoveredIndex === idx && (
							<motion.span
								className="absolute inset-0 block h-full w-full rounded-2xl bg-[#2c2c3a]"
								layoutId="hoverBackground"
								initial={{ opacity: 0 }}
								animate={{
									opacity: 1,
									transition: { duration: 0.15 },
								}}
								exit={{
									opacity: 0,
									transition: { duration: 0.15, delay: 0.2 },
								}}
							/>
						)}
					</AnimatePresence>
					<Card>{item.customContent}</Card>
				</a>
			))}
		</div>
	);
};

export const Card = ({
	className,
	children,
}: {
	className?: string;
	children: React.ReactNode;
}) => {
	return (
		<div
			className={cn(
				"relative z-20 h-full w-full overflow-hidden rounded-2xl border border-[#2f2f41] bg-[#232336] p-4 transition duration-300 hover:shadow-lg group-hover:border-purple-400",
				className,
			)}
		>
			<div className="relative z-50">
				<div className="p-2">{children}</div>
			</div>
		</div>
	);
};
