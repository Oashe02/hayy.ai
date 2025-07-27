"use client";

import {
	DesktopHeroSection,
	MobileHeroSection,
} from "@/components/homepage/heroSection";
import WorksForSection from "@/components/homepage/who-it-works-section";
import HayyCarousel from "@/components/homepage/hayaicarousal";
import MobileAppSection from "@/components/homepage/mobileapp";
import FeatureSection from "@/components/homepage/featureSection";
import WhyHayyAISection from "@/components/homepage/WhyHayyAi";
import PricingSection from "@/components/homepage/PricingSection";
import EarlyBirdSection from "@/components/homepage/hayaicarousal";
import CtaSection from "@/components/homepage/mobileapp";
import FaqSection from "@/components/homepage/FaqComponnet";

export default function Home() {
	return (
		<div className="font-inter relative min-h-screen w-full bg-[#f7fafd]">
			<div className="hidden lg:block">
				<DesktopHeroSection />
			</div>
			<div className="block lg:hidden">
				<MobileHeroSection />
			</div>
			<FeatureSection />
			{/* <WhyHayyAISection /> */}
			<WorksForSection />
			<EarlyBirdSection />
			<PricingSection />
			<CtaSection />
			<FaqSection />

			<link
				href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700;900&display=swap"
				rel="stylesheet"
			/>
		</div>
	);
}
