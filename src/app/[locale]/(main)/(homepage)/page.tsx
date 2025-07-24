"use client";

import HeroSection from "@/components/homepage/heroSection";
import IntroductionSection from "@/components/homepage/introduction";
import CoreCapabilitiesSection from "@/components/homepage/servicesCard";
import { AIVoiceAssistant } from "@/components/homepage/ai-voice-assistant";
import KlugsysDifference from "@/components/homepage/difference-section";
import WhatIsSection from "@/components/homepage/whatisAi";
import FeaturedSection from "@/components/homepage/featured-section";
import WhoItWorksSection from "@/components/homepage/who-it-works-section";
import HayyCarousel from "@/components/homepage/hayaicarousal";
import MobileAppSection from "@/components/homepage/mobileapp";

export default function Home() {
	return (
		<div className="font-inter relative min-h-screen w-full bg-[#f7fafd]">
			<HeroSection />
			<WhatIsSection />
			<FeaturedSection/>
			<WhoItWorksSection/>
			<HayyCarousel/>
			<MobileAppSection/>
			{/* <IntroductionSection /> */}
			{/* <CoreCapabilitiesSection /> */}
			{/* <AIVoiceAssistant /> */}
			{/* <KlugsysDifference /> */}
			<link
				href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700;900&display=swap"
				rel="stylesheet"
			/>
		</div>
	);
}
