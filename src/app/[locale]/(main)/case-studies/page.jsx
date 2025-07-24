"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight, ChevronDown } from "lucide-react";
import Image from "next/image";
import TestimonialSlideshow from "@/components/testimionial";
import { useTranslations } from "next-intl";
import { Boxes } from "@/components/ui/background-boxes";
import Link from "next/link";

export default function AICaseStudiesPage() {
	const [openIndex, setOpenIndex] = useState(null);
	const t = useTranslations();
	const data = t.raw("AICaseStudies");

	const toggle = (index) => {
		setOpenIndex(openIndex === index ? null : index);
	};

	return (
		<div
			className="min-h-screen"
			dir={t("locale") === "ar" ? "rtl" : "ltr"}
			style={{ fontFamily: t("locale") === "ar" ? "Amiri, serif" : "inherit" }}
		>
			{/* Hero Section */}
			<section className="relative flex min-h-[calc(90vh-85px)] items-center justify-center overflow-hidden bg-[#040711] px-4 text-white sm:px-8">
				{/* Animated Boxes Background */}
				<div className="absolute inset-0 z-0">
					<Boxes />
				</div>

				{/* Main Content */}
				<div className="mx-auto flex w-full max-w-7xl flex-col-reverse items-center justify-center gap-8 px-4 py-8 sm:flex-row sm:gap-4 sm:px-8">
					<div className="relative z-10 max-w-3xl text-center sm:text-start">
						<h1 className="mb-4 text-2xl font-bold text-purple-500 sm:mb-6 sm:text-5xl">
							{data.hero.title}
						</h1>
						<p className="mb-6 text-base leading-relaxed text-gray-300 sm:mb-8 sm:text-xl">
							{data.hero.description}
						</p>
						<Link href="/careers">
							<button className="inline-flex items-center gap-2 rounded-full bg-purple-500 px-6 py-3 font-medium text-white shadow-md transition hover:scale-105 hover:bg-purple-600">
								{data.hero.button}
								<ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
							</button>
						</Link>
					</div>
					<div className="relative mb-8 h-56 w-56 flex-shrink-0 sm:mb-0 sm:h-80 sm:w-80">
						<Image
							src="/web1.png"
							alt="hero section image"
							fill
							className="rounded-xl object-cover"
						/>
					</div>
				</div>
			</section>

			{/* StudylabAI Case Study */}
			<section className="bg-[#040711] px-4 py-20">
				<div className="mx-auto max-w-6xl">
					<div className="grid gap-8 md:grid-cols-2 lg:grid-cols-2">
						<div className="mx-auto flex w-full justify-center">
							<Image
								src="https://d33609liqwio9r.cloudfront.net/2025-07-11T06:57:15.625Z-Main-Portfolio-Image-1024x607.png"
								alt={data.studylabAI.imageAlt}
								width={1000}
								height={650}
								className="h-auto w-full max-w-[750px] rounded-lg object-contain"
							/>
						</div>
						<div className="space-y-6">
							<div className="flex justify-end">
								<span className="rounded-full border bg-[#040711] px-4 py-2 text-sm font-medium text-white">
									{data.studylabAI.category}
								</span>
							</div>
							<div className="space-y-4">
								<h2 className="text-3xl font-bold text-purple-500 md:text-4xl">
									{data.studylabAI.title}
								</h2>
								<h3 className="text-lg font-semibold text-gray-200 md:text-xl">
									{data.studylabAI.subtitle}
								</h3>
								<p className="text-base leading-relaxed text-gray-100">
									{data.studylabAI.description}
								</p>
							</div>
							<div className="space-y-4">
								<h4 className="text-lg font-semibold text-gray-100">
									{data.studylabAI.resultsTitle}
								</h4>
								<div className="rounded-2xl bg-gray-900 px-6 py-6">
									<div className="grid grid-cols-3 gap-4 divide-x divide-gray-200 text-center font-semibold text-gray-900">
										{data.studylabAI.results.map((result, idx) => (
											<div key={idx} className="px-6">
												<div className="mb-1 text-4xl font-bold text-purple-500 md:text-5xl">
													{result.value}
												</div>
												<div className="whitespace-nowrap text-sm text-gray-300">
													{result.label}
												</div>
											</div>
										))}
									</div>
								</div>
								<div className="pt-2">
									<Button
										variant="outline"
										className="group rounded-full border-purple-800 bg-transparent px-6 py-2 text-sm font-semibold text-white transition-all duration-300 hover:bg-purple-800 hover:text-white"
									>
										{data.studylabAI.caseStudyButton}
										<ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
									</Button>
								</div>
							</div>
						</div>
					</div>
				</div>
			</section>

			{/* FN-AD Dark Theme Case Study */}
			<section className="bg-[#040711] px-4 py-20">
				<div className="mx-auto max-w-6xl">
					<div className="grid gap-8 md:grid-cols-2 lg:grid-cols-2">
						<div className="space-y-6">
							<div className="flex justify-start">
								<span className="rounded-full border bg-[#040711] px-4 py-2 text-sm font-medium text-white">
									{data.fnad.category}
								</span>
							</div>
							<div className="space-y-4">
								<h2 className="text-3xl font-bold text-purple-500 md:text-4xl">
									{data.fnad.title}
								</h2>
								<h3 className="text-lg font-semibold text-gray-300 md:text-xl">
									{data.fnad.subtitle}
								</h3>
								<p className="text-base leading-relaxed text-gray-400">
									{data.fnad.description}
								</p>
							</div>
							<div className="space-y-4">
								<h4 className="text-lg font-semibold text-white">
									{data.fnad.resultsTitle}
								</h4>
								<div className="rounded-2xl bg-gray-900 px-6 py-6">
									<div className="grid grid-cols-3 gap-4 divide-x divide-gray-700 text-center font-semibold text-purple-500">
										{data.fnad.results.map((result, idx) => (
											<div key={idx} className="px-6">
												<div className="mb-1 text-4xl font-bold md:text-5xl">
													{result.value}
												</div>
												<div className="whitespace-nowrap text-sm text-gray-300">
													{result.label}
												</div>
											</div>
										))}
									</div>
								</div>
								<div className="pt-2">
									<Button
										variant="outline"
										className="group rounded-full border-purple-800 bg-transparent px-6 py-2 text-sm font-semibold text-white transition-all duration-300 hover:bg-purple-500 hover:text-gray-900"
									>
										{data.fnad.caseStudyButton}
										<ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
									</Button>
								</div>
							</div>
						</div>
						<div className="mx-auto flex w-full justify-center">
							<Image
								src="https://d33609liqwio9r.cloudfront.net/2025-07-11T07:07:24.575Z-FNAD-1.png"
								alt={data.fnad.imageAlt}
								width={1000}
								height={600}
								className="h-auto w-full max-w-[750px] rounded-lg object-contain"
							/>
						</div>
					</div>
				</div>
			</section>

			{/* FN-AD Match Case Study */}
			<section className="bg-[#040711] px-4 py-20">
				<div className="mx-auto max-w-6xl">
					<div className="grid gap-8 md:grid-cols-2 lg:grid-cols-2">
						<div className="mx-auto flex w-full justify-center">
							<Image
								src="https://d33609liqwio9r.cloudfront.net/2025-07-11T07:09:26.160Z-FN-AD-MATCH-Main-Portfolio.png"
								alt={data.fnadMatch.imageAlt}
								width={1000}
								height={600}
								className="h-auto w-full max-w-[750px] rounded-lg object-contain"
							/>
						</div>
						<div className="space-y-6">
							<div className="flex justify-end">
								<span className="rounded-full border bg-transparent px-4 py-2 text-sm font-medium text-white">
									{data.fnadMatch.category}
								</span>
							</div>
							<div className="space-y-4">
								<h2 className="text-3xl font-bold text-purple-500 md:text-4xl">
									{data.fnadMatch.title}
								</h2>
								<h3 className="text-lg font-semibold text-gray-200 md:text-xl">
									{data.fnadMatch.subtitle}
								</h3>
								<p className="text-base leading-relaxed text-gray-100">
									{data.fnadMatch.description}
								</p>
							</div>
							<div className="space-y-4">
								<h4 className="text-lg font-semibold text-gray-100">
									{data.fnadMatch.resultsTitle}
								</h4>
								<div className="rounded-2xl bg-gray-900 px-6 py-6">
									<div className="grid grid-cols-3 gap-4 divide-x divide-gray-300 text-center font-semibold text-purple-500">
										{data.fnadMatch.results.map((result, idx) => (
											<div key={idx} className="px-6">
												<div className="mb-1 text-4xl font-bold md:text-5xl">
													{result.value}
												</div>
												<div className="whitespace-nowrap text-sm text-gray-300">
													{result.label}
												</div>
											</div>
										))}
									</div>
								</div>
								<div className="pt-2">
									<Button
										variant="outline"
										className="group rounded-full border-purple-800 bg-transparent px-6 py-2 text-sm font-semibold text-white transition-all duration-300 hover:bg-purple-500 hover:text-white"
									>
										{data.fnadMatch.caseStudyButton}
										<ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
									</Button>
								</div>
							</div>
						</div>
					</div>
				</div>
			</section>
			<section className="bg-[#040711] px-4 py-20 md:px-6">
				<div className="mx-auto max-w-5xl text-center">
					<div className="animate-fade-in-up">
						<h2 className="mb-6 text-3xl font-bold text-gray-100 md:text-4xl">
							{data.faq.title}
						</h2>
						<p className="mx-auto mb-12 max-w-2xl text-base leading-relaxed text-gray-200 md:text-lg">
							{data.faq.description}
						</p>
					</div>
					<div className="space-y-6 text-left">
						{data.faq.questions.map((item, index) => {
							const isOpen = openIndex === index;
							return (
								<div
									key={index}
									className={`animate-fade-in-up transform rounded-xl transition-all duration-500 ease-in-out hover:scale-[1.01] ${
										isOpen
											? "bg-purple-500 p-[1.5px] shadow-xl"
											: "hover:shadow-md"
									}`}
									style={{ animationDelay: `${index * 0.1}s` }}
								>
									<div className="overflow-hidden rounded-xl bg-gray-900 shadow-sm">
										<button
											onClick={() => toggle(index)}
											className="group flex w-full items-center justify-between px-6 py-5 text-left transition-colors duration-300 hover:bg-gray-800"
										>
											<span className="text-base font-semibold text-gray-300 transition-colors duration-300 group-hover:text-purple-800 md:text-lg">
												{item.question}
											</span>
											<ChevronDown
												className={`h-5 w-5 transform text-gray-500 transition-all duration-500 group-hover:text-purple-800 ${
													isOpen ? "rotate-180 text-purple-800" : ""
												}`}
											/>
										</button>
										<div
											className={`overflow-hidden transition-all duration-500 ease-in-out ${
												isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
											}`}
										>
											<div className="animate-fade-in px-6 pb-5 text-sm leading-relaxed text-gray-300 md:text-base">
												{item.answer}
											</div>
										</div>
									</div>
								</div>
							);
						})}
					</div>
				</div>
				<style jsx>{`
					@keyframes fade-in-up {
						from {
							opacity: 0;
							transform: translateY(20px);
						}
						to {
							opacity: 1;
							transform: translateY(0);
						}
					}
					@keyframes fade-in {
						from {
							opacity: 0;
						}
						to {
							opacity: 1;
						}
					}
					.animate-fade-in-up {
						animation: fade-in-up 0.6s ease-out forwards;
					}
					.animate-fade-in {
						animation: fade-in 0.4s ease-out forwards;
					}
				`}</style>
			</section>
		</div>
	);
}
