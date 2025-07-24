"use client";

import { motion } from "framer-motion";
import { WebinarCard } from "../../../../components/WebinarCard";
import { useTranslations } from "next-intl";
import {
	Sparkles,
	Brain,
	Cpu,
	ArrowRight,
	Calendar,
	Clock,
} from "lucide-react";
import Link from "next/link";
import { Boxes } from "@/components/ui/background-boxes";

export default function WebinarsPage() {
	const t = useTranslations();
	const data = t.raw("Webinars");

	const featuredWebinar = data.webinars.find((w) => w.featured);
	const otherWebinars = data.webinars.filter((w) => !w.featured);

	return (
		<div
			className="relative min-h-screen overflow-hidden bg-[#040711]"
			dir={t("locale") === "ar" ? "rtl" : "ltr"}
		>
			{/* Glowing Circle Gradient Overlay */}
			{/* <div className="pointer-events-none absolute inset-0 z-0 flex items-center justify-center">
				<div className="relative h-[900px] w-[900px]">
					<img
						src="/assets/home/circle-gradient.png"
						alt="Circle Gradient"
						className="h-full w-full object-contain opacity-60 blur-2xl"
					/>
				</div>
			</div> */}

			{/* Hero Section */}
			<div className="relative flex min-h-[calc(100vh-85px)] w-full items-center justify-center overflow-hidden bg-[#040711]">
				{/* Animated Background Boxes */}
				<div className="absolute inset-0 z-0">
					<Boxes />
				</div>

				{/* Hero Content */}
				<div className="relative z-10 flex flex-col items-center text-center text-white">
					{/* Badge */}
					<div className="mb-4 flex items-center gap-2 rounded-full border border-[#c456f3]/30 bg-[#0d0d1d] px-5 py-2">
						<Brain className="h-5 w-5 text-purple-500" />
						<span className="text-sm font-semibold text-purple-500">
							{data.hero.badge}
						</span>
						<Sparkles className="h-5 w-5 text-purple-500" />
					</div>

					{/* Title */}
					<h1 className="mb-4 text-4xl font-bold text-purple-400 sm:text-5xl md:text-6xl">
						{data.hero.title}
					</h1>

					{/* Description */}
					<p className="max-w-3xl text-base text-gray-300 sm:text-lg">
						{data.hero.description}
					</p>
				</div>
			</div>

			{/* Featured Webinar */}
			{featuredWebinar && (
				<div className="relative z-10 mx-auto max-w-7xl bg-[#040711] px-4 py-16 sm:px-6 lg:px-8">
					<motion.div
						initial={{ opacity: 0, y: 50 }}
						whileInView={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.8 }}
						viewport={{ once: true }}
					>
						<div className="rounded-3xl bg-gray-900 p-8 backdrop-blur-sm md:p-12">
							<div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
								{/* Image */}
								<div className="relative">
									<div className="absolute inset-0 rounded-3xl bg-gradient-to-t from-orange-600/20 to-transparent" />
									<img
										src={featuredWebinar.image}
										alt={featuredWebinar.title}
										className="h-80 w-full rounded-3xl object-cover shadow-2xl"
									/>
									<div className="absolute left-6 top-6">
										<span className="rounded-full bg-gray-900 px-4 py-2 text-sm font-bold text-white backdrop-blur-md">
											🌟 {data.featuredBadge}
										</span>
									</div>
								</div>

								{/* Content */}
								<div>
									<h2 className="mb-8 flex items-center justify-center gap-3 text-3xl font-bold text-white">
										<Cpu className="h-8 w-8 text-purple-500" />
										{data.upcomingTitle}
									</h2>

									<div className="mb-6 flex items-center gap-3 text-purple-500">
										<Calendar className="h-6 w-6" />
										<span className="text-lg">
											{featuredWebinar.date} • {featuredWebinar.time}
										</span>
										<span className="text-gray-400">•</span>
										<Clock className="h-6 w-6" />
										<span className="text-lg">{featuredWebinar.duration}</span>
									</div>

									<h2 className="mb-6 bg-purple-500 bg-clip-text text-3xl font-bold leading-tight text-transparent text-white md:text-4xl">
										{featuredWebinar.title}
									</h2>

									<p className="mb-8 text-lg leading-relaxed text-gray-300">
										{featuredWebinar.subtitle}
									</p>

									{/* Speakers */}
									<div className="mb-8 flex items-center gap-4">
										<div className="flex -space-x-3">
											{featuredWebinar.speakers
												.slice(0, 3)
												.map((speaker, idx) => (
													<img
														key={speaker.id}
														src={speaker.avatar}
														alt={speaker.name}
														className="h-12 w-12 rounded-full border-2 border-gray-800 object-cover"
													/>
												))}
										</div>
										<div>
											<div className="text-sm font-semibold text-gray-100">
												{featuredWebinar.speakers[0].name}
												{featuredWebinar.speakers.length > 1 &&
													` +${featuredWebinar.speakers.length - 1} ${data.more}`}
											</div>
											<div className="text-sm text-gray-400">
												{featuredWebinar.speakers.length} {data.speaker}
												{featuredWebinar.speakers.length > 1 ? "s" : ""}
											</div>
										</div>
									</div>

									<Link
										href={`/webinar/${featuredWebinar.slug}`}
										className="group inline-flex items-center justify-center rounded-full bg-purple-500 px-8 py-4 font-semibold text-white transition-all duration-300 hover:opacity-90"
									>
										<span>{data.watchNow}</span>
										<ArrowRight className="ml-2 h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
									</Link>
								</div>
							</div>
						</div>
					</motion.div>
				</div>
			)}

			{/* Learning Topics Preview */}
			<div className="relative z-10 mx-auto max-w-7xl bg-[#040711] px-4 py-16 sm:px-6 lg:px-8">
				<motion.div
					initial={{ opacity: 0, y: 30 }}
					whileInView={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.6 }}
					viewport={{ once: true }}
					className="mb-16 text-center"
				>
					<div className="mb-4 flex justify-center">
						<div className="flex items-center gap-2 text-purple-500">
							<Cpu className="h-6 w-6" />
							<span className="text-lg font-semibold">
								{data.learningTitle}
							</span>
							<Cpu className="h-6 w-6" />
						</div>
					</div>
				</motion.div>

				<div className="mb-16 grid grid-cols-1 gap-8 md:grid-cols-3">
					{data.learningTopics.map((section, index) => (
						<motion.div
							key={index}
							initial={{ opacity: 0, y: 30 }}
							whileInView={{ opacity: 1, y: 0 }}
							transition={{ duration: 0.6, delay: index * 0.2 }}
							viewport={{ once: true }}
							className="rounded-2xl border border-[#c456f3]/20 bg-gray-900 p-8 transition-all duration-300 hover:border-purple-500"
						>
							<div className="mb-4 text-center text-4xl">{section.icon}</div>
							<h3 className="mb-6 text-center text-xl font-bold text-white">
								{section.title}
							</h3>
							<ul className="space-y-3">
								{section.points.map((point, idx) => (
									<li key={idx} className="flex items-start gap-3">
										<div className="mt-2 h-2 w-2 flex-shrink-0 rounded-full bg-[#c456f3]" />
										<span className="text-sm leading-relaxed text-slate-300">
											{point}
										</span>
									</li>
								))}
							</ul>
						</motion.div>
					))}
				</div>
			</div>

			{/* All Webinars Grid */}
			<div className="relative z-10 mx-auto max-w-7xl bg-[#040711] px-4 pb-20 sm:px-6 lg:px-8">
				<motion.div
					initial={{ opacity: 0, y: 30 }}
					whileInView={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.6 }}
					viewport={{ once: true }}
					className="mb-12 text-center"
				>
					<h2 className="mb-4 text-3xl font-bold text-purple-500 md:text-4xl">
						{data.allWebinarsTitle}
					</h2>
					<p className="text-lg text-slate-300">
						{data.allWebinarsDescription}
					</p>
				</motion.div>

				<div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
					{otherWebinars.map((webinar, index) => (
						<WebinarCard key={webinar.id} webinar={webinar} index={index} />
					))}
				</div>
			</div>

			{/* Contact Section */}
			<div className="relative z-10">{/* <ContactSection /> */}</div>
		</div>
	);
}
