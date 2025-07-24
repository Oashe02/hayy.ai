// "use client";

// import { useState } from "react";
// import { Button } from "@/components/ui/button";
// import { ArrowRight, ChevronDown } from "lucide-react";
// import Image from "next/image";
// import TestimonialSlideshow from "@/components/testimionial";
// import { useTranslations } from "next-intl";
// import { Boxes } from "@/components/ui/background-boxes";
// import Link from "next/link";

// export default function AICaseStudiesPage() {
// 	const [openIndex, setOpenIndex] = useState(null);
// 	const t = useTranslations();
// 	const data = t.raw("AICaseStudies");

// 	const toggle = (index) => {
// 		setOpenIndex(openIndex === index ? null : index);
// 	};

// 	return (
// 		<div
// 			className="min-h-screen"
// 			dir={t("locale") === "ar" ? "rtl" : "ltr"}
// 			style={{ fontFamily: t("locale") === "ar" ? "Amiri, serif" : "inherit" }}
// 		>
// 			{/* Hero Section */}
// 			<section className="relative flex min-h-[calc(90vh-85px)] items-center justify-center overflow-hidden bg-[#040711] px-4 text-white sm:px-8">
// 				{/* Animated Boxes Background */}
// 				<div className="absolute inset-0 z-0">
// 					<Boxes />
// 				</div>

// 				{/* Main Content */}
// 				<div className="mx-auto flex w-full max-w-7xl flex-col-reverse items-center justify-center gap-8 px-4 py-8 sm:flex-row sm:gap-4 sm:px-8">
// 					<div className="relative z-10 max-w-3xl text-center sm:text-start">
// 						<h1 className="mb-4 text-2xl font-bold text-purple-500 sm:mb-6 sm:text-5xl">
// 							{data.hero.title}
// 						</h1>
// 						<p className="mb-6 text-base leading-relaxed text-gray-300 sm:mb-8 sm:text-xl">
// 							{data.hero.description}
// 						</p>
// 						<Link href="/careers">
// 							<button className="inline-flex items-center gap-2 rounded-full bg-purple-500 px-6 py-3 font-medium text-white shadow-md transition hover:scale-105 hover:bg-purple-600">
// 								{data.hero.button}
// 								<ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
// 							</button>
// 						</Link>
// 					</div>
// 					<div className="relative mb-8 h-56 w-56 flex-shrink-0 sm:mb-0 sm:h-80 sm:w-80">
// 						<Image
// 							src="/web1.png"
// 							alt="hero section image"
// 							fill
// 							className="rounded-xl object-cover"
// 						/>
// 					</div>
// 				</div>
// 			</section>

// 			{/* StudylabAI Case Study */}
// 			<section className="bg-[#040711] px-4 py-20">
// 				<div className="mx-auto max-w-6xl">
// 					<div className="grid gap-8 md:grid-cols-2 lg:grid-cols-2">
// 						<div className="mx-auto flex w-full justify-center">
// 							<Image
// 								src="https://d33609liqwio9r.cloudfront.net/2025-07-11T06:57:15.625Z-Main-Portfolio-Image-1024x607.png"
// 								alt={data.studylabAI.imageAlt}
// 								width={1000}
// 								height={650}
// 								className="h-auto w-full max-w-[750px] rounded-lg object-contain"
// 							/>
// 						</div>
// 						<div className="space-y-6">
// 							<div className="flex justify-end">
// 								<span className="rounded-full border bg-[#040711] px-4 py-2 text-sm font-medium text-white">
// 									{data.studylabAI.category}
// 								</span>
// 							</div>
// 							<div className="space-y-4">
// 								<h2 className="text-3xl font-bold text-purple-500 md:text-4xl">
// 									{data.studylabAI.title}
// 								</h2>
// 								<h3 className="text-lg font-semibold text-gray-200 md:text-xl">
// 									{data.studylabAI.subtitle}
// 								</h3>
// 								<p className="text-base leading-relaxed text-gray-100">
// 									{data.studylabAI.description}
// 								</p>
// 							</div>
// 							<div className="space-y-4">
// 								<h4 className="text-lg font-semibold text-gray-100">
// 									{data.studylabAI.resultsTitle}
// 								</h4>
// 								<div className="rounded-2xl bg-gray-900 px-6 py-6">
// 									<div className="grid grid-cols-3 gap-4 divide-x divide-gray-200 text-center font-semibold text-gray-900">
// 										{data.studylabAI.results.map((result, idx) => (
// 											<div key={idx} className="px-6">
// 												<div className="mb-1 text-4xl font-bold text-purple-500 md:text-5xl">
// 													{result.value}
// 												</div>
// 												<div className="whitespace-nowrap text-sm text-gray-300">
// 													{result.label}
// 												</div>
// 											</div>
// 										))}
// 									</div>
// 								</div>
// 								<div className="pt-2">
// 									<Button
// 										variant="outline"
// 										className="group rounded-full border-purple-800 bg-transparent px-6 py-2 text-sm font-semibold text-white transition-all duration-300 hover:bg-purple-800 hover:text-white"
// 									>
// 										{data.studylabAI.caseStudyButton}
// 										<ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
// 									</Button>
// 								</div>
// 							</div>
// 						</div>
// 					</div>
// 				</div>
// 			</section>

// 			{/* FN-AD Dark Theme Case Study */}
// 			<section className="bg-[#040711] px-4 py-20">
// 				<div className="mx-auto max-w-6xl">
// 					<div className="grid gap-8 md:grid-cols-2 lg:grid-cols-2">
// 						<div className="space-y-6">
// 							<div className="flex justify-start">
// 								<span className="rounded-full border bg-[#040711] px-4 py-2 text-sm font-medium text-white">
// 									{data.fnad.category}
// 								</span>
// 							</div>
// 							<div className="space-y-4">
// 								<h2 className="text-3xl font-bold text-purple-500 md:text-4xl">
// 									{data.fnad.title}
// 								</h2>
// 								<h3 className="text-lg font-semibold text-gray-300 md:text-xl">
// 									{data.fnad.subtitle}
// 								</h3>
// 								<p className="text-base leading-relaxed text-gray-400">
// 									{data.fnad.description}
// 								</p>
// 							</div>
// 							<div className="space-y-4">
// 								<h4 className="text-lg font-semibold text-white">
// 									{data.fnad.resultsTitle}
// 								</h4>
// 								<div className="rounded-2xl bg-gray-900 px-6 py-6">
// 									<div className="grid grid-cols-3 gap-4 divide-x divide-gray-700 text-center font-semibold text-purple-500">
// 										{data.fnad.results.map((result, idx) => (
// 											<div key={idx} className="px-6">
// 												<div className="mb-1 text-4xl font-bold md:text-5xl">
// 													{result.value}
// 												</div>
// 												<div className="whitespace-nowrap text-sm text-gray-300">
// 													{result.label}
// 												</div>
// 											</div>
// 										))}
// 									</div>
// 								</div>
// 								<div className="pt-2">
// 									<Button
// 										variant="outline"
// 										className="group rounded-full border-purple-800 bg-transparent px-6 py-2 text-sm font-semibold text-white transition-all duration-300 hover:bg-purple-500 hover:text-gray-900"
// 									>
// 										{data.fnad.caseStudyButton}
// 										<ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
// 									</Button>
// 								</div>
// 							</div>
// 						</div>
// 						<div className="mx-auto flex w-full justify-center">
// 							<Image
// 								src="https://d33609liqwio9r.cloudfront.net/2025-07-11T07:07:24.575Z-FNAD-1.png"
// 								alt={data.fnad.imageAlt}
// 								width={1000}
// 								height={600}
// 								className="h-auto w-full max-w-[750px] rounded-lg object-contain"
// 							/>
// 						</div>
// 					</div>
// 				</div>
// 			</section>

// 			{/* FN-AD Match Case Study */}
// 			<section className="bg-[#040711] px-4 py-20">
// 				<div className="mx-auto max-w-6xl">
// 					<div className="grid gap-8 md:grid-cols-2 lg:grid-cols-2">
// 						<div className="mx-auto flex w-full justify-center">
// 							<Image
// 								src="https://d33609liqwio9r.cloudfront.net/2025-07-11T07:09:26.160Z-FN-AD-MATCH-Main-Portfolio.png"
// 								alt={data.fnadMatch.imageAlt}
// 								width={1000}
// 								height={600}
// 								className="h-auto w-full max-w-[750px] rounded-lg object-contain"
// 							/>
// 						</div>
// 						<div className="space-y-6">
// 							<div className="flex justify-end">
// 								<span className="rounded-full border bg-transparent px-4 py-2 text-sm font-medium text-white">
// 									{data.fnadMatch.category}
// 								</span>
// 							</div>
// 							<div className="space-y-4">
// 								<h2 className="text-3xl font-bold text-purple-500 md:text-4xl">
// 									{data.fnadMatch.title}
// 								</h2>
// 								<h3 className="text-lg font-semibold text-gray-200 md:text-xl">
// 									{data.fnadMatch.subtitle}
// 								</h3>
// 								<p className="text-base leading-relaxed text-gray-100">
// 									{data.fnadMatch.description}
// 								</p>
// 							</div>
// 							<div className="space-y-4">
// 								<h4 className="text-lg font-semibold text-gray-100">
// 									{data.fnadMatch.resultsTitle}
// 								</h4>
// 								<div className="rounded-2xl bg-gray-900 px-6 py-6">
// 									<div className="grid grid-cols-3 gap-4 divide-x divide-gray-300 text-center font-semibold text-purple-500">
// 										{data.fnadMatch.results.map((result, idx) => (
// 											<div key={idx} className="px-6">
// 												<div className="mb-1 text-4xl font-bold md:text-5xl">
// 													{result.value}
// 												</div>
// 												<div className="whitespace-nowrap text-sm text-gray-300">
// 													{result.label}
// 												</div>
// 											</div>
// 										))}
// 									</div>
// 								</div>
// 								<div className="pt-2">
// 									<Button
// 										variant="outline"
// 										className="group rounded-full border-purple-800 bg-transparent px-6 py-2 text-sm font-semibold text-white transition-all duration-300 hover:bg-purple-500 hover:text-white"
// 									>
// 										{data.fnadMatch.caseStudyButton}
// 										<ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
// 									</Button>
// 								</div>
// 							</div>
// 						</div>
// 					</div>
// 				</div>
// 			</section>
// 			<section className="bg-[#040711] px-4 py-20 md:px-6">
// 				<div className="mx-auto max-w-5xl text-center">
// 					<div className="animate-fade-in-up">
// 						<h2 className="mb-6 text-3xl font-bold text-gray-100 md:text-4xl">
// 							{data.faq.title}
// 						</h2>
// 						<p className="mx-auto mb-12 max-w-2xl text-base leading-relaxed text-gray-200 md:text-lg">
// 							{data.faq.description}
// 						</p>
// 					</div>
// 					<div className="space-y-6 text-left">
// 						{data.faq.questions.map((item, index) => {
// 							const isOpen = openIndex === index;
// 							return (
// 								<div
// 									key={index}
// 									className={`animate-fade-in-up transform rounded-xl transition-all duration-500 ease-in-out hover:scale-[1.01] ${
// 										isOpen
// 											? "bg-purple-500 p-[1.5px] shadow-xl"
// 											: "hover:shadow-md"
// 									}`}
// 									style={{ animationDelay: `${index * 0.1}s` }}
// 								>
// 									<div className="overflow-hidden rounded-xl bg-gray-900 shadow-sm">
// 										<button
// 											onClick={() => toggle(index)}
// 											className="group flex w-full items-center justify-between px-6 py-5 text-left transition-colors duration-300 hover:bg-gray-800"
// 										>
// 											<span className="text-base font-semibold text-gray-300 transition-colors duration-300 group-hover:text-purple-800 md:text-lg">
// 												{item.question}
// 											</span>
// 											<ChevronDown
// 												className={`h-5 w-5 transform text-gray-500 transition-all duration-500 group-hover:text-purple-800 ${
// 													isOpen ? "rotate-180 text-purple-800" : ""
// 												}`}
// 											/>
// 										</button>
// 										<div
// 											className={`overflow-hidden transition-all duration-500 ease-in-out ${
// 												isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
// 											}`}
// 										>
// 											<div className="animate-fade-in px-6 pb-5 text-sm leading-relaxed text-gray-300 md:text-base">
// 												{item.answer}
// 											</div>
// 										</div>
// 									</div>
// 								</div>
// 							);
// 						})}
// 					</div>
// 				</div>
// 				<style jsx>{`
// 					@keyframes fade-in-up {
// 						from {
// 							opacity: 0;
// 							transform: translateY(20px);
// 						}
// 						to {
// 							opacity: 1;
// 							transform: translateY(0);
// 						}
// 					}
// 					@keyframes fade-in {
// 						from {
// 							opacity: 0;
// 						}
// 						to {
// 							opacity: 1;
// 						}
// 					}
// 					.animate-fade-in-up {
// 						animation: fade-in-up 0.6s ease-out forwards;
// 					}
// 					.animate-fade-in {
// 						animation: fade-in 0.4s ease-out forwards;
// 					}
// 				`}</style>
// 			</section>
// 		</div>
// 	);
// }









"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight, ChevronDown } from "lucide-react";
import Image from "next/image";
import TestimonialSlideshow from "@/components/testimionial";
import { useTranslations } from "next-intl";
import { Boxes } from "@/components/ui/background-boxes";
import Link from "next/link";
import { CardBody, CardContainer, CardItem } from "@/components/ui/3d-card";
import CTA from "@/components/CTA/cta";

export default function CaseStudiesInsightsPage() {
  const [openIndex, setOpenIndex] = useState(null);
  const t = useTranslations();
  const data = t.raw("AICaseStudies");
  const insightsData = t.raw("InsightsPage");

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
        <div className="absolute inset-0 z-0">
          <Boxes />
        </div>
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

      {/* Insights Main Section */}
      <section className="bg-[#040711]">
        <section className="relative flex w-full flex-col items-center justify-center px-4 pt-20 sm:px-8 lg:px-20">
          <div className="relative h-[400px] w-full max-w-5xl overflow-hidden rounded-2xl shadow-xl sm:h-[450px]">
            <Image
              src={insightsData.mainSection.image.src}
              alt={insightsData.mainSection.image.alt}
              fill
              className="object-cover"
              priority
            />
          </div>
          <CardContainer className="inter-var">
            <CardBody className="group/card w-2xl relative -mt-40 h-auto rounded-xl border border-black/[0.1] bg-gray-900 p-6 text-white dark:border-white/[0.2] dark:hover:shadow-2xl dark:hover:shadow-emerald-500/[0.1] sm:w-[40rem]">
              <CardItem>
                <h4
                  className="text-l mb-6 font-bold sm:text-xl md:text-2xl"
                  dangerouslySetInnerHTML={{
                    __html: insightsData.mainSection.title.replace(
                      /<span>(.*?)<\/span>/g,
                      '<span className="text-purple-500">$1</span>',
                    ),
                  }}
                />
              </CardItem>
              <CardItem>
                <p
                  className="sm:text-md text-grey-700 text-base leading-relaxed"
                  dangerouslySetInnerHTML={{
                    __html: insightsData.mainSection.description.replace(
                      "<span>KLUGSYS</span>",
                      '<span className="text-purple-600">KLUGSYS</span>',
                    ),
                  }}
                />
              </CardItem>
            </CardBody>
          </CardContainer>
        </section>

        {/* Blog Section */}
        <section className="w-full px-4 py-16 text-white sm:px-8">
          <div className="mx-auto max-w-7xl lg:flex lg:gap-8">
            <div className="top-8 mb-10 h-fit w-full lg:sticky lg:mb-0 lg:w-1/2">
              <h2
                className="mb-4 text-3xl font-bold sm:text-4xl"
                dangerouslySetInnerHTML={{
                  __html: insightsData.blog.title.replace(
                    "Blog",
                    '<span className="text-purple-500">Blog</span>',
                  ),
                }}
              />
              <p className="mb-6 text-base text-gray-300 sm:text-lg">
                {insightsData.blog.description}
              </p>
              <div className="relative h-[176px] w-full rounded-xl sm:h-[240px] md:h-[288px] lg:h-[320px] xl:h-[360px]">
                <Image
                  src={insightsData.blog.image.src}
                  alt={insightsData.blog.image.alt}
                  fill
                  className="rounded-xl object-contain"
                  priority
                />
              </div>
            </div>
            <div className="w-full space-y-6 lg:w-1/2">
              {insightsData.blog.items.map((item, index) => (
                <div
                  key={index}
                  className="flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0B0F1C] shadow-md transition hover:shadow-lg sm:flex-row"
                >
                  <div className="relative h-48 w-full sm:h-auto sm:w-1/3">
                    <img
                      src={item.image.src}
                      alt={item.image.alt}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="flex flex-col justify-center p-5 sm:w-2/3">
                    <h3 className="mb-2 text-base font-semibold leading-snug text-white sm:text-lg">
                      {item.title}
                    </h3>
                    <p className="mb-4 text-sm leading-relaxed text-gray-400 sm:text-base">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Whitepapers Section */}
        <section className="w-full px-4 py-16 text-white sm:px-8 lg:px-20">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
            <div className="top-8 h-fit w-full self-start md:sticky">
              <h2
                className="mb-4 text-3xl font-bold sm:text-4xl"
                dangerouslySetInnerHTML={{
                  __html: insightsData.whitepapers.title.replace(
                    "&",
                    '<span className="text-purple-500">&</span>',
                  ),
                }}
              />
              <p className="text-base text-gray-300 sm:text-lg">
                {insightsData.whitepapers.description}
              </p>
            </div>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              {insightsData.whitepapers.items.map((item, index) => (
                <div
                  key={index}
                  className="flex flex-col overflow-hidden rounded-xl border-b border-l border-r border-white bg-black shadow-[0_5px_15px_rgba(255,255,255,0.2)]"
                >
                  <img
                    src={item.image.src}
                    alt={item.image.alt}
                    className="h-40 w-full object-cover"
                  />
                  <div className="flex h-[120px] flex-col justify-between bg-gray-900 p-4 text-white">
                    <h3 className="text-md font-semibold leading-snug">
                      {item.title}
                    </h3>
                    <p className="mt-2 line-clamp-3 text-sm">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Webinars Section */}
        <section className="w-full px-4 py-20 text-white sm:px-8 lg:px-16">
          <div className="mx-auto mb-12 max-w-7xl text-center">
            <h2
              className="mb-4 text-3xl font-bold sm:text-4xl"
              dangerouslySetInnerHTML={{
                __html: insightsData.webinars.title.replace(
                  "&",
                  '<span className="text-purple-500">&</span>',
                ),
              }}
            />
            <p className="mx-auto max-w-2xl text-base text-gray-400 sm:text-lg">
              {insightsData.webinars.description}
            </p>
          </div>
          <div className="mx-auto max-w-7xl space-y-8">
            {insightsData.webinars.items
              .reduce((rows, item, index) => {
                if (index % 2 === 0) rows.push([item]);
                else rows[rows.length - 1].push(item);
                return rows;
              }, [])
              .map((pair, rowIndex) => (
                <div
                  key={rowIndex}
                  className="flex flex-col gap-6 sm:flex-row sm:gap-8"
                >
                  {pair.map((item, colIndex) => {
                    const isWide =
                      (rowIndex % 2 === 0 && colIndex === 0) ||
                      (rowIndex % 2 === 1 && colIndex === 1);
                    return (
                      <div
                        key={item.title}
                        className={`${
                          isWide ? "w-full sm:w-2/3" : "w-full sm:w-1/3"
                        } flex transform flex-col rounded-xl border border-none bg-gray-900 p-4 text-white transition-all duration-300 ease-in-out hover:-translate-y-1 hover:scale-[1.02] hover:border-purple-600 hover:shadow-[0_8px_30px_rgb(128_90_213_/_0.25)]`}
                      >
                        <div className="mb-4 h-48 w-full overflow-hidden rounded-xl">
                          <img
                            src={item.image.src}
                            alt={item.image.alt}
                            className="h-full w-full object-cover"
                          />
                        </div>
                        <h3 className="text-base font-semibold leading-snug sm:text-lg">
                          {item.title}
                        </h3>
                      </div>
                    );
                  })}
                </div>
              ))}
          </div>
        </section>

        {/* FAQ Section */}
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

        {/* CTA Section */}
        <CTA />
      </section>
    </div>
  );
}

