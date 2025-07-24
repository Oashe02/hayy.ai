"use client";
import React, { useEffect, useRef, useState } from "react";
import { useScroll, useTransform } from "framer-motion";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import Image from "next/image";
import { Lens } from "../services/ui/lens-effect";
import { Button } from "../ui/button";
import { useTranslations } from "next-intl";

const content = [
	{
		title: "Instant Q&A and Guidance",
		description:
			'Hayy.AI can answer questions about KLUGSYS services (AI agents, MVP development, blockchain, VR, etc.) and guide visitors to relevant information using natural language. Instead of searching through pages, users can simply ask, "What does KLUGSYS do?" and receive an immediate, spoken explanation. This hands-free, voice-driven assistance makes the site more accessible and user-friendly.',
		number: "01",
		label: "Hayy.AI",
		content: (
			<Image
				src="https://d33609liqwio9r.cloudfront.net/2025-07-19T14:41:21.364Z-ai-img.webp"
				alt="AI Assistant"
				fill
				className="h-full w-full rounded-xl object-cover"
			/>
		),
	},
	{
		title: "Interactive Voice Experience",
		description:
			"Transform your website interaction with natural voice commands and responses. Our AI assistant provides seamless communication that feels intuitive and engaging for every visitor.",
		number: "02",
		label: "Voice Tech",
		content: (
			<Image
				src="https://d33609liqwio9r.cloudfront.net/2025-07-19T14:44:14.769Z-ai-img2.webp"
				alt="AI Brain"
				fill
				className="h-full w-full rounded-xl object-cover"
			/>
		),
	},
	{
		title: "Smart Navigation Assistant",
		description:
			"Let users navigate your site effortlessly through voice commands. The AI understands context and can guide visitors to exactly what they're looking for without complex menus.",
		number: "03",
		label: "Navigation",
		content: (
			<Image
				src="https://d33609liqwio9r.cloudfront.net/2025-07-19T14:47:08.504Z-ai-image3.png"
				alt="Developer"
				fill
				className="h-full w-full rounded-xl object-cover"
			/>
		),
	},
	{
		title: "24/7 Availability",
		description:
			"Your AI voice assistant never sleeps. Provide round-the-clock support and information to visitors across all time zones, ensuring no opportunity is missed.",
		number: "04",
		label: "Always On",
		content: (
			<Image
				src="https://d33609liqwio9r.cloudfront.net/2025-07-19T14:50:10.210Z-ai-image4.png"
				alt="Robot Assistant"
				fill
				className="h-full w-full rounded-xl object-cover"
			/>
		),
	},
];
const THUMB_HEIGHT = 64;

export const AIVoiceAssistant = () => {
	const t = useTranslations();
	const data = t.raw("aivoiceassistant") as {
		header: string;
		button: string;
		description: string;
		content: {
			title: string;
			description: string;
			number: string;
			label: string;
			image: string;
			imageAlt: string;
		}[];
		viewMore: string;
	};

	const [activeCard, setActiveCard] = React.useState(0);
	const ref = useRef<any>(null);
	const scrollRef = useRef<HTMLDivElement>(null);
	const [thumbTop, setThumbTop] = useState(0);
	const contentRef = useRef<HTMLDivElement>(null);
	const [containerHeight, setContainerHeight] = useState(0);
	const sectionRefs = useRef<(HTMLDivElement | null)[]>([]);
	const [isHovering, setIsHovering] = useState(false);

	const { scrollYProgress } = useScroll({
		container: scrollRef,
		offset: ["start start", "end start"],
	});

	// Transform values for blur positions based on scroll progress
	const purpleTop = useTransform(scrollYProgress, [0, 1], ["-10%", "90%"]);
	const purpleLeft = useTransform(scrollYProgress, [0, 1], ["-10%", "90%"]);
	const blueTop = useTransform(scrollYProgress, [0, 1], ["90%", "-10%"]);
	const blueLeft = useTransform(scrollYProgress, [0, 1], ["90%", "-10%"]);

	useEffect(() => {
		const handleScroll = () => {
			if (!scrollRef.current) return;
			const scrollTop = scrollRef.current.scrollTop;
			const offsets = sectionRefs.current.map((ref) => {
				if (!ref) return Infinity;
				return Math.abs(ref.offsetTop - scrollTop);
			});
			const minOffset = Math.min(...offsets);
			const newActive = offsets.findIndex((o) => o === minOffset);
			setActiveCard(newActive);
		};
		const el = scrollRef.current;
		if (!el) return;
		el.addEventListener("scroll", handleScroll);
		handleScroll();
		return () => el.removeEventListener("scroll", handleScroll);
	}, []);

	useEffect(() => {
		if (contentRef.current) {
			setContainerHeight(contentRef.current.scrollHeight);
		}
	}, []);

	const handleScroll = () => {
		const el = scrollRef.current;
		if (!el) return;

		const track = el.parentElement?.querySelector(".bg-gradient-to-b");
		const trackHeight = track
			? (track as HTMLElement).offsetHeight
			: el.clientHeight;
		const maxThumbTop = trackHeight - THUMB_HEIGHT;

		if (activeCard === 0) {
			setThumbTop(0);
		} else if (activeCard === data.content.length - 1) {
			setThumbTop(maxThumbTop);
		} else {
			const scrollRatio = el.scrollTop / (el.scrollHeight - el.clientHeight);
			const thumbPos = scrollRatio * maxThumbTop;
			setThumbTop(Math.max(0, Math.min(thumbPos, maxThumbTop)));
		}
	};

	useEffect(() => {
		const el = scrollRef.current;
		if (!el) return;

		if (activeCard === data.content.length - 1) {
			setTimeout(() => {
				if (sectionRefs.current[activeCard]) {
					sectionRefs.current[activeCard]?.scrollIntoView({
						behavior: "smooth",
						block: "start",
					});
					handleScroll();
				}
			}, 50);
		}
	}, [activeCard]);

	const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
		const el = scrollRef.current;
		if (!el) return;
		const atTop = el.scrollTop === 0;
		const atBottom = el.scrollHeight - el.scrollTop === el.clientHeight;
		if ((atTop && e.deltaY < 0) || (atBottom && e.deltaY > 0)) {
			e.preventDefault();
			window.scrollBy({ top: e.deltaY, behavior: "smooth" });
		}
	};

	useEffect(() => {
		const el = scrollRef.current;
		if (!el) return;
		el.addEventListener("scroll", handleScroll);
		handleScroll();
		return () => el.removeEventListener("scroll", handleScroll);
	}, [activeCard]);

	const [, forceRender] = useState({});
	const forceUpdate = () => forceRender({});

	useEffect(() => {
		const timer = setTimeout(() => {
			setActiveCard(0);
			handleScroll();
			forceUpdate();
		}, 300);
		return () => clearTimeout(timer);
	}, []);

	return (
		<div className="min-h-screen bg-[#040711] px-4 py-16" dir={t("locale") === "ar" ? "rtl" : "ltr"} style={{ fontFamily: t("locale") === "ar" ? "Amiri, serif" : "inherit" }}>
			<div className="max-w-7xl mx-auto">
				{/* Header Section */}
				<div className="mb-16 text-start">
					<h1 className="bg-purple-500 bg-clip-text pb-8 text-4xl font-bold text-transparent md:text-5xl">
						{data.header}
					</h1>
					<Button className="bg-purple-500 font-semibold text-white hover:bg-white hover:text-black">
						{data.button}
					</Button>
					<p className="max-w-4xl pt-4 text-start text-lg leading-relaxed text-slate-300" dangerouslySetInnerHTML={{ __html: data.description }} />
				</div>

				<div
					className="relative rounded-2xl p-[2px]"
					style={{ background: "#1D1D1D" }}
				>
					<motion.div
						className="relative flex h-[30rem] justify-center space-x-10 rounded-2xl bg-gray-900 p-10"
						ref={ref}
					>
						<div className="absolute left-0 top-0 z-10 flex h-full w-5 flex-col items-center">
							<span className="mt-2 text-xs text-purple-500">{data.content[0].number}</span>
							<div
								className="relative my-2 w-2 flex-1 rounded-full bg-gradient-to-b from-gray-300 to-gray-700"
								style={{
									boxShadow: "0 0 3px 0.5px #a855f7",
								}}
							>
								<div
									className="animate-scrollpulse absolute left-0 h-16 w-2 rounded-full bg-gradient-to-b from-white to-purple-400 transition-all duration-300"
									style={{ top: thumbTop }}
								/>
							</div>
							<span className="mb-2 text-xs text-purple-500">{data.content[data.content.length - 1].number}</span>
						</div>
						<div
							ref={scrollRef}
							className="hide-scrollbar ml-0 flex-1 snap-y snap-mandatory overflow-y-auto overscroll-auto sm:ml-4"
							style={{ height: "100%" }}
							onWheel={handleWheel}
						>
							<div
								className="div relative flex items-start px-0 sm:px-2"
								style={{ minHeight: "100%" }}
							>
								<div ref={contentRef} className="max-w-2xl">
									{data.content.map((item, index) => (
										<div
											key={item.title + index}
											className="my-20 snap-center"
											ref={(el) => {
												sectionRefs.current[index] = el;
											}}
											style={{
												opacity: activeCard === index ? 1 : 0.3,
												transition: "opacity 0.3s",
											}}
										>
											<div className="mb-4 flex items-center gap-4">
												<span className="text-2xl font-bold text-purple-500">
													{item.number}
												</span>
												<span className="text-sm font-medium text-purple-500">
													{item.label}
												</span>
											</div>
											<h2 className="mb-4 w-full text-3xl font-bold text-slate-100 sm:w-[90%] sm:text-4xl md:w-[80%] md:text-5xl">
												{item.title}
											</h2>
											<p className="mb-6 mt-4 max-w-full text-xs leading-relaxed text-slate-300 sm:max-w-sm sm:text-sm">
												{item.description}
											</p>
											{(activeCard === index || index === 0) && (
												<motion.div
													initial={{ opacity: 1 }}
													animate={{ opacity: 1 }}
													className="opacity-100"
												>
													<button className="rounded-full border border-slate-200 bg-white px-4 py-1.5 text-xs font-medium text-black transition-colors hover:bg-gray-100 sm:px-6 sm:py-2 sm:text-sm">
														{data.viewMore}
													</button>
												</motion.div>
											)}
										</div>
									))}
									<div className="pb-[20vh]" />
								</div>
							</div>
						</div>
						<div
							className={cn(
								"h-92 sticky top-0 hidden w-[460px] flex-col items-center justify-center overflow-hidden rounded-xl bg-white lg:flex",
							)}
						>
							<motion.div
								key={activeCard}
								initial={{ opacity: 0, scale: 0.9 }}
								animate={{ opacity: 1, scale: 1.1 }}
								transition={{ duration: 0.5 }}
								className="flex h-full w-full items-center justify-center"
							>
								<Image
									src={data.content[activeCard].image}
									alt={data.content[activeCard].imageAlt}
									fill
									className="h-full w-full rounded-xl object-cover"
								/>
							</motion.div>
						</div>
					</motion.div>
				</div>
			</div>
		</div>
	);
};