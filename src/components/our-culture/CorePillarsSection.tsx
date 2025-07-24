"use client";
import React from "react";
import { Timeline } from "@/components/ui/timeline";
import { Lightbulb, Users, Rocket, GraduationCap } from "lucide-react";

const pillars = [
	{
		title: "Innovate & Experiment",
		icon: <Lightbulb className="h-10 w-10 text-purple-400" />,
		desc: "Think outside the box? We’ll give you the freedom—and support—to test new ideas, launch pilots, and scale up solutions. Starting at concept and following through to real-world execution.",
		images: ["/assets/our-culture/cul6.jpg", "/assets/our-culture/cul1.jpg"], // dummy images, update as needed
	},
	{
		title: "Youthful Energy & Fresh Perspectives",
		icon: <Rocket className="h-10 w-10 text-pink-400" />,
		desc: "Intern or early-career professional? We value your novel ideas and viewpoints. Pitch a project or bring up an initiative—you’ll find mentors and teammates who step up to support you.",
			images: ["/assets/our-culture/cul2.jpg", "/assets/our-culture/cul8.jpg"],
	},
	{
		title: "Collaborative Builders",
		icon: <Users className="h-10 w-10 text-blue-400" />,
		desc: "From all corners of the business—engineering, product, marketing—we rally around each other’s success. Expect open dialogue, shared wins, and shared ownership.",
			images: ["/assets/our-culture/cul5.jpg", "/assets/our-culture/cul4.jpg"],
	},
	{
		title: "Learning-Focused Growth",
		icon: <GraduationCap className="h-10 w-10 text-green-400" />,
		desc: "Want to upskill? We provide access to learning credits, guest workshops, hackathons, and one-on-one coaching. Your progress fuels your growth.",
			images: ["/assets/our-culture/cul7.jpg", "/assets/our-culture/cul3.jpg"],
	},
];

const timelineData = pillars.map((pillar) => ({
	title: (
		<div className="flex items-center gap-3">
			{pillar.icon}
			<span className="text-lg font-bold text-white">{pillar.title}</span>
		</div>
	),
	content: (
		<div>
			<p className="mb-4 text-xs font-normal text-gray-300 md:text-sm">
				{pillar.desc}
			</p>
			<div className="grid grid-cols-2 gap-4">
				{pillar.images.map((img, idx) => (
					<img
						key={img}
						src={img}
						alt={pillar.title + " image " + (idx + 1)}
						width={700}
						height={700}
						className="h-56 w-full md:h-72 lg:h-96 rounded-lg object-cover"
					/>
				))}
			</div>
		</div>
	),
}));

export default function CorePillarsSection() {
	return (
		<section className="mb-16 bg-black">
			<h2 className="mb-2 font-bold text-purple-400 text-center text-3xl sm:text-4xl lg:text-5xl">
				Core Cultural Pillars
			</h2>
			<div className="relative w-full overflow-clip">
				<Timeline data={timelineData} />
			</div>
		</section>
	);
}