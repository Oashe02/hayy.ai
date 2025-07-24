"use client";

import { Users, Zap, Globe, Rocket, ArrowRight } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { useTranslations } from "next-intl";
import { LangType } from "@/types/lang";
import { CareerHero } from "@/components/careers/CareerHero";
import { TitlesSection } from "@/components/careers/TitlesSection";
import { WhyKlugsysSection } from "@/components/careers/WhyKlugsysSection";
import { TeamUpSection } from "@/components/careers/TeamUpSection";

import { CareersGallery } from "@/components/careers/CareersGallery";
import CTA from "@/components/CTA/cta";

export default function CareersPage() {
	const [email, setEmail] = useState("");
	const t = useTranslations();
	const data: LangType["CareersPage"] = t.raw("CareersPage");

	// All gallery images in a structured format
	const galleryPhotos = [
		{
			url: "/assets/careers/careergal1.webp",
			alt: data.gallery.officePhoto1,
		},
		{
			url: "/assets/careers/careergal2.webp",
			alt: data.gallery.officePhoto2,
		},
		{
			url: "/assets/careers/careergal3.webp",
			alt: data.gallery.officePhoto3,
		},
		{
			url: "/assets/careers/careergal4.webp",
			alt: data.gallery.officePhoto4,
		},
		{
			url: "/assets/careers/careergal5.webp",
			alt: data.gallery.officePhoto5,
		},
		{
			url: "/assets/careers/careergal6.webp",
			alt: data.gallery.officePhoto6,
		},
	];

	return (
		<>
			<div className="min-h-screen">
				{/* Enhanced Hero Section with Video Background */}
				<CareerHero
					title={data.hero.title}
					highlight={data.hero.highlight}
					growing={data.hero.growing}
					button1={data.hero.button1}
					button2={data.hero.button2}
					description={data.hero.description}
				/>

				{/* Enhanced Titles Don't Build Things Section */}
				<TitlesSection
					title={data.titlesSection.title}
					imageUrl="/assets/careers/careergal3.webp"
					imageAlt={data.titlesSection.imageAlt}
					description1={data.titlesSection.description1}
					description2={data.titlesSection.description2}
					button1={data.titlesSection.button1}
					button2={data.titlesSection.button2}
				/>

				{/* Why KLUGSYS Section - Enhanced */}
				<WhyKlugsysSection
					title={data.whyKlugsys.title}
					highlight={data.whyKlugsys.highlight}
					button={data.whyKlugsys.button}
					cards={data.whyKlugsys.cards}
				/>

				{/* REPLACED: Gallery Section with enhanced 3D component */}
				<CareersGallery
					boldImageUrl="/assets/careers/careergal3.webp"
					titlePart1={data.lifeAtKlugsys.titlePart1}
					titlePart2={data.lifeAtKlugsys.titlePart2}
					description={data.lifeAtKlugsys.description}
					boldImageAlt={data.gallery.boldImageAlt}
					photos={galleryPhotos}
				/>

				{/* MERGED: Team Up with KLUGSYS & Current Openings Section */}
				{/* <TeamUpSection
          title="Team up with KLUGSYS & design what's next in the world of AI"
          highlight="what's next in the world of AI"
          description="Join our innovative team pushing the boundaries of artificial intelligence. At KLUGSYS, you'll collaborate with leading experts to build AI solutions that transform industries and define the future."
          buttonText="Explore AI Careers"
          stats={{
            projects: { value: "150+", label: "AI Projects" },
            clients: { value: "45+", label: "Global Clients" },
            satisfaction: { value: "97%", label: "Team Satisfaction" },
          }}
          openings={{
            title: "Current openings",
            description1:
              "KLUGSYS is growing quickly, and we are always on the lookout for talented innovators to join our team. We expect to be hiring for roles such as full-stack engineers, AI researchers/architects, and XR (extended reality) designers in the near future.",
            description2:
              "If you're passionate about building the future of AI and digital technology, we would like to hear from you. In the meantime, feel free to reach out through our Contact form for any career inquiries, or check back later for detailed job postings and opportunities to join the KLUGSYS team.",
            button: "Explore jobs",
            quote: "We're always hunting for game-changers.",
          }}
        /> */}
			</div>
			{/* <CTA /> */}
		</>
	);
}
