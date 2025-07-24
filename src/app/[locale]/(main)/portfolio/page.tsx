"use client";

import React, { useEffect } from "react";
import { PortfolioHero } from "@/components/portfolio/HeroSection";
import { PortfolioIntro } from "@/components/portfolio/IntroSection";
import { CaseStudyDetail } from "@/components/portfolio/CaseStudyDetail";
import { AdditionalCases } from "@/components/portfolio/AdditionalCases";
import CTA from "@/components/CTA/cta";
import { HayyAIAssistant } from "@/components/portfolio/HayyAIAssistant";

export default function PortfolioPage() {
	// Add smooth scrolling effect for anchor links
	useEffect(() => {
		const handleAnchorClick = (e: MouseEvent) => {
			const target = e.target as HTMLElement;
			const href = target.closest("a")?.getAttribute("href");

			if (href?.startsWith("#")) {
				e.preventDefault();
				const id = href.substring(1);
				const element = document.getElementById(id);

				if (element) {
					window.scrollTo({
						top: element.offsetTop - 100,
						behavior: "smooth",
					});
				}
			}
		};

		document.addEventListener("click", handleAnchorClick);
		return () => document.removeEventListener("click", handleAnchorClick);
	}, []);

	return (
		<>
			{/* Hero Section */}
			<PortfolioHero />

			{/* Introduction Section */}
			<section className="bg-black">
				<PortfolioIntro />

				<HayyAIAssistant />
				{/* Featured Case Study */}
				<CaseStudyDetail />

				{/* Additional Case Studies */}
				<AdditionalCases />

				{/* CTA Section */}
				{/* <CTA /> */}
			</section>
		</>
	);
}
