"use client";
import { cn } from "@/lib/utils";
import React from "react";
import { BentoGrid, BentoGridItem } from "../ui/bento-grid";
import { IconBoxAlignRightFilled, IconTableColumn } from "@tabler/icons-react";
import { motion } from "motion/react";

export function CoreCapability() {
	return (
		<>
  <div className="px-4 sm:px-6 lg:px-8">
    <div className="max-w-6xl mx-auto">
      {/* Heading and Paragraph */}
      <div className="mb-10">
        <h1 className="mb-6 text-4xl sm:text-5xl font-bold leading-tight text-transparent bg-purple-500 bg-clip-text text-left">
          Our Core<br />
          Capabilities
        </h1>
        <p className="text-base sm:text-lg leading-relaxed text-gray-600 text-left">
          We offer an end-to-end suite of services focused on developing and deploying high impact technology solutions.
          Our approach is grounded in deep technical expertise and a relentless focus on your strategic goals.
        </p>
      </div>

      {/* BentoGrid Section */}
      <BentoGrid className="w-full py-10 md:auto-rows-[20rem]">
        {items.map((item, i) => (
          <BentoGridItem
            key={i}
            title={item.title}
            description={item.description}
            header={item.header}
            className={cn("[&>p:text-lg]", item.className)}
            icon={item.icon}
          />
        ))}
      </BentoGrid>
    </div>
  </div>
</>
	);
}

const SkeletonFour = ({
	images,
	quotes,
}: {
	images: string[];
	quotes: string[];
}) => {
	const first = { initial: { x: 20, rotate: -5 }, hover: { x: 0, rotate: 0 } };
	const second = { initial: { x: -20, rotate: 5 }, hover: { x: 0, rotate: 0 } };

	return (
		<motion.div
			initial="initial"
			animate="animate"
			whileHover="hover"
			className=" bg-dot-black/[0.2] flex h-full min-h-[6rem] w-full flex-1 flex-row space-x-2"
		>
			{images.map((img, idx) => (
				<motion.div
					key={idx}
					variants={idx === 0 ? first : idx === 2 ? second : undefined}
					className="flex h-full w-1/3 flex-col items-center justify-center rounded-2xl border border-white/[0.5] bg-gray-900 p-4  "
				>
					<img src={img} alt="avatar" className="h-16 w-16 rounded-full" />
					<p className="mt-4 text-center text-xs font-semibold text-neutral-500 sm:text-base">
						{quotes[idx]}
					</p>
				</motion.div>
			))}
		</motion.div>
	);
};

const SkeletonFive = ({
	images,
	quotes,
}: {
	images: string[];
	quotes: string[];
}) => {
	const variants = {
		initial: { x: 0 },
		animate: { x: 10, rotate: 5, transition: { duration: 0.2 } },
	};
	const variantsSecond = {
		initial: { x: 0 },
		animate: { x: -10, rotate: -5, transition: { duration: 0.2 } },
	};

	return (
		
		<motion.div
			initial="initial"
			whileHover="animate"
			className="dark:bg-dot-white/[0.2] bg-dot-black/[0.2] flex h-full min-h-[6rem] w-full flex-1 flex-col space-y-2"
		>
			<motion.div
				variants={variants}
				className="flex flex-row items-start space-x-2 rounded-2xl border border-white/[0.5] bg-gray-900 p-2  "
			>
				<img src={images[0]} alt="avatar" className="h-16 w-16 rounded-full" />
				<p className="text-md text-neutral-500">{quotes[0]}</p>
			</motion.div>
			<motion.div
				variants={variantsSecond}
				className="ml-auto flex w-3/4 flex-row items-center justify-end space-x-2 rounded-full border border-white/[0.5] bg-gray-900 p-2  "
			>
				<p className="text-sm text-neutral-500">{quotes[1]}</p>
				<img
					src={images[1]}
					alt="avatar"
					className="h-9 w-9 shrink-0 rounded-full"
				/>
			</motion.div>
		</motion.div>
	);
};

const items = [
	// Row 1: Big - Small
	{
		title: "Custom AI Agent Development",
		description: (
			<span className="text-sm">
				Design and build bespoke, autonomous agents for unique operational
				challenges, specializing in multi-agent systems and complex workflow
				automation.
			</span>
		),
		header: (
			<SkeletonFour
				images={[
					"/assets/agent1.webp",
					"/assets/agent2.jpeg",
					"/assets/agent3.webp",
				]}
				quotes={[
					"Automate with intelligence",
					"Agents that understand",
					"Smarter workflows, faster results",
				]}
			/>
		),
		className: "md:col-span-2",
		icon: <IconTableColumn className="h-4 w-4 text-neutral-500" />,
	},
	{
		title: "Generative AI & LLM Integration",
		description: (
			<span className="text-sm">
				Leverage state-of-the-art large language models and Generative AI
				(fine-tuning, RAG) to equip agents with advanced reasoning, natural
				language understanding, and content-generation capabilities.
			</span>
		),
		header: (
			<SkeletonFive
				images={["/assets/gen1.webp", "/assets/gen2.webp"]}
				quotes={["Empower LLMs with context", "Generate. Learn. Repeat."]}
			/>
		),
		className: "md:col-span-1",
		icon: <IconBoxAlignRightFilled className="h-4 w-4 text-neutral-500" />,
	},

	// Row 2: Small - Big
	{
		title: "Full Stack Development & Enterprise Software",
		description: (
			<span className="text-sm">
				Comprehensive development of scalable web, mobile, and custom enterprise
				applications, tailored to your business needs and user experience goals.
			</span>
		),
		header: (
			<SkeletonFive
				images={["/assets/full1.jpg", "/assets/full2.jpg"]}
				quotes={["End-to-end engineering", "From UI to DB"]}
			/>
		),
		className: "md:col-span-1",
		icon: <IconBoxAlignRightFilled className="h-4 w-4 text-neutral-500" />,
	},
	{
		title: "Blockchain & Distributed Ledger Solutions",
		description: (
			<span className="text-sm">
				Design and implement secure, transparent, and immutable blockchain
				applications for enhanced trust, efficiency, and data integrity.
			</span>
		),
		header: (
			<SkeletonFour
				images={[
					"/assets/block1.webp",
					"/assets/block2.jpg",
					"/assets/block3.jpg",
				]}
				quotes={[
					"Trust through transparency",
					"Immutable by design",
					"Next-gen distributed tech",
				]}
			/>
		),
		className: "md:col-span-2",
		icon: <IconTableColumn className="h-4 w-4 text-neutral-500" />,
	},

	// Row 3: Big - Small
	{
		title: "Virtual Reality (VR) & Augmented Reality (AR) Experiences",
		description: (
			<span className="text-sm">
				Craft immersive digital experiences for training, simulation, marketing,
				and more, engaging users on a whole new level.
			</span>
		),
		header: (
			<SkeletonFour
				images={["/assets/vr1.jpg", "/assets/vr2.jpg", "/assets/vr3.webp"]}
				quotes={[
					"Step into the future",
					"Augmenting real-world views",
					"Immersion redefined",
				]}
			/>
		),
		className: "md:col-span-2",
		icon: <IconTableColumn className="h-4 w-4 text-neutral-500" />,
	},
	{
		title: "Strategic Consulting & Services Engineering",
		description: (
			<span className="text-sm">
				Provide expert guidance from initial ideation to advanced architectural
				design and optimization across all digital initiatives, ensuring
				technology adoption aligns with business strategy.
			</span>
		),
		header: (
			<SkeletonFive
				images={["/assets/ser1.webp", "/assets/ser2.png"]}
				quotes={["Strategy meets execution", "Blueprint to build"]}
			/>
		),
		className: "md:col-span-1",
		icon: <IconBoxAlignRightFilled className="h-4 w-4 text-neutral-500" />,
	},
];
