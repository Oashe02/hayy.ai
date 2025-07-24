"use client";

import { motion } from "framer-motion";
import { TrendingUp, Users, Award } from "lucide-react";

interface BenefitStatsProps {
	benefitCount: number;
}

export function BenefitStats({ benefitCount }: BenefitStatsProps) {
	return (
		<motion.div
			initial={{ opacity: 0, y: 30 }}
			whileInView={{ opacity: 1, y: 0 }}
			transition={{ duration: 0.8, delay: 0.5 }}
			viewport={{ once: true }}
			className="mt-20 grid grid-cols-1 gap-8 md:grid-cols-3"
		>
			<div className="rounded-3xl border border-[#353545] bg-[#172036] p-8 text-center shadow-lg">
				<motion.div
					className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#040711]"
					whileHover={{ scale: 1.1, rotate: 5 }}
				>
					<TrendingUp className="h-8 w-8 text-gray-300" />
				</motion.div>
				<motion.div
					className="mb-2 text-3xl font-bold text-gray-50"
					initial={{ scale: 0 }}
					whileInView={{ scale: 1 }}
					transition={{ duration: 0.6, delay: 0.7 }}
				>
					{benefitCount}+
				</motion.div>
				<p className="text-gray-300">Key Benefits</p>
			</div>

			<div className="rounded-3xl border border-[#353545] bg-[#172036] p-8 text-center shadow-lg">
				<motion.div
					className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#040711]"
					whileHover={{ scale: 1.1, rotate: 5 }}
				>
					<Users className="h-8 w-8 text-gray-300" />
				</motion.div>
				<motion.div
					className="mb-2 text-3xl font-bold text-gray-50"
					initial={{ scale: 0 }}
					whileInView={{ scale: 1 }}
					transition={{ duration: 0.6, delay: 0.8 }}
				>
					100%
				</motion.div>
				<p className="text-gray-300">Client Satisfaction</p>
			</div>

			<div className="rounded-3xl border border-[#353545] bg-[#172036] p-8 text-center shadow-lg">
				<motion.div
					className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#040711]"
					whileHover={{ scale: 1.1, rotate: 5 }}
				>
					<Award className="h-8 w-8 text-gray-300" />
				</motion.div>
				<motion.div
					className="mb-2 text-3xl font-bold text-gray-50"
					initial={{ scale: 0 }}
					whileInView={{ scale: 1 }}
					transition={{ duration: 0.6, delay: 0.9 }}
				>
					24/7
				</motion.div>
				<p className="text-gray-300">Support Available</p>
			</div>
		</motion.div>
	);
}
