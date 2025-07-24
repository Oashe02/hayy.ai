"use client";

import { HeadsetIcon as VrHeadset, Rocket } from "lucide-react";
import {
	getRelatedServices,
	getServiceBySlug,
} from "../servicesData/services-data";
import { ServiceNotFound } from "./serviceNotFound";
import { ServiceHero } from "./serviceHero";
import { ServiceBenefits } from "./serviceBenefits";
import { ServiceRelated } from "./serviceRelated";
import ServiceSolution from "./service-solution";
import ServiceCarousel from "./serviceCarousel";
import { HoverEffect } from "@/components/ui/card-hover-effect";



interface ServiceDetailPageProps {
	params: { slug: string };
}

export default function ServiceDetailPageClient({
	params,
}: ServiceDetailPageProps) {
	const service = getServiceBySlug(params.slug);
	const relatedServices = getRelatedServices(params.slug);

	if (!service) {
		return <ServiceNotFound />;
	}

	const hoverItems = service.hoverCardData.map((card) => ({
		customContent: (
			<>
				<div className="flex items-center gap-3">
					{/* {card.icon} */}
					<Rocket className="text-2xl text-purple-400" />
					<span className="text-lg font-semibold text-white">{card.title}</span>
				</div>
				<div className="mt-2 text-sm text-gray-300">{card.desc}</div>
				
			</>
		),
	}));


	return (
		<div className="min-h-screen overflow-hidden bg-[#040711] text-white">
			<ServiceHero
				title={service.title}
				shortDescription={service.shortDescription}
				headline={service.headline}
				img={service.primaryImage}
			/>

			<ServiceSolution service={service} />

			<ServiceBenefits benefits={service.keyBenefits} />
			<ServiceCarousel service={service} />
			<ServiceRelated relatedServices={relatedServices} />


			<section className="w-full bg-[#040711] px-4 py-6 sm:px-6 md:px-8">
				<div className="mx-auto max-w-5xl">
					<h1 className="mb-5 text-center text-4xl font-semibold text-white md:mb-6 md:text-5xl">
						Experience the difference of working with a team dedicated to your
						success
					</h1>
					<HoverEffect items={hoverItems} />
				</div>
			</section>
		</div>
	);
}
