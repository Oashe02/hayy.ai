// import ServicePage from "@/components/services/service-page";
// import { HoverEffect } from "@/components/ui/card-hover-effect";
// import React from "react";
// import { FaVrCardboard, FaGamepad, FaCalendarAlt } from "react-icons/fa";

// const cardData = [
// 	{
// 		icon: <FaVrCardboard className="text-2xl text-purple-400" />,
// 		title: "VR Training Solutions",
// 		desc: "whether it's exploring distant galaxies, diving into the depths of the ocean",
// 		link: "#",
// 	},
// 	{
// 		icon: <FaGamepad className="text-2xl text-purple-400" />,
// 		title: "VR Gaming Experiences",
// 		desc: "whether it's exploring distant galaxies, diving into the depths of the ocean",
// 		link: "#",
// 	},
// 	{
// 		icon: <FaCalendarAlt className="text-2xl text-purple-400" />,
// 		title: "Event Hosting Services",
// 		desc: "whether it's exploring distant galaxies, diving into the depths of the ocean",
// 		link: "#",
// 	},
// 	{
// 		icon: <FaVrCardboard className="text-2xl text-purple-400" />,
// 		title: "VR Training Solutions",
// 		desc: "whether it's exploring distant galaxies, diving into the depths of the ocean",
// 		link: "#",
// 	},
// 	{
// 		icon: <FaGamepad className="text-2xl text-purple-400" />,
// 		title: "VR Gaming Experiences",
// 		desc: "whether it's exploring distant galaxies, diving into the depths of the ocean",
// 		link: "#",
// 	},
// 	{
// 		icon: <FaCalendarAlt className="text-2xl text-purple-400" />,
// 		title: "Event Hosting Services",
// 		desc: "whether it's exploring distant galaxies, diving into the depths of the ocean",
// 		link: "#",
// 	},
// ];

// const hoverItems = cardData.map((card) => ({
// 	link: card.link,
// 	customContent: (
// 		<>
// 			<div className="flex items-center gap-3">
// 				{card.icon}
// 				<span className="text-lg font-semibold text-white">{card.title}</span>
// 			</div>
// 			<div className="mt-2 text-sm text-gray-300">{card.desc}</div>
// 			{/* <span className="group mt-2 flex w-fit items-center gap-2 text-sm text-white transition hover:text-purple-400">
// 				Learn More{" "}
// 				<span className="transition-transform group-hover:translate-x-1">
// 					→
// 				</span> */}
// 			{/* </span> */}
// 		</>
// 	),
// }));

// const Services = () => {
// 	return (
// 		<div>
// 			<ServicePage />
// 			{/* New Section Matching Screenshot */}
// 			<section className="w-full bg-[#040711] px-4 py-12 sm:px-6 md:px-8">
// 				<div className="mx-auto max-w-5xl">
// 					<h1 className="mb-10 text-center text-4xl font-semibold text-white md:mb-14 md:text-5xl">
// 						Experience the difference of working with a team dedicated to your
// 						success
// 					</h1>
// 					<div className="bg-[#040711]">
// 						<HoverEffect items={hoverItems} />
// 					</div>
// 				</div>
// 			</section>

	
// 		</div>
// 	);
// };

// export default Services;






"use client";

import ServicePage from "@/components/services/service-page";
import { HoverEffect } from "@/components/ui/card-hover-effect";
import React from "react";
import { FaVrCardboard, FaGamepad, FaCalendarAlt } from "react-icons/fa";
import { useTranslations } from "next-intl";

// Icon mapping object
const iconMap = {
	FaVrCardboard: <FaVrCardboard className="text-2xl text-purple-400" />,
	FaGamepad: <FaGamepad className="text-2xl text-purple-400" />,
	FaCalendarAlt: <FaCalendarAlt className="text-2xl text-purple-400" />,
};

const Services = () => {
	const t = useTranslations("Services");

	// Fetch card data from translations and handle potential undefined case
	const cardData = t.raw("cards") || [];

	// Define the valid icon keys
	type IconKey = keyof typeof iconMap;

	// Map card data to hover items with dynamic icons and proper typing
	const hoverItems = cardData.map((card: any, index: number) => {
		if (
			!card ||
			!card.icon ||
			!card.title ||
			!card.desc ||
			!card.link
		) {
			console.error(`Invalid card data at index ${index}:`, card);
			return null; // Skip invalid cards
		}
		const iconKey = card.icon as IconKey;
		return {
			link: card.link,
			customContent: (
				<>
					<div className="flex items-center gap-3">
						{iconMap[iconKey] || <span>Icon Missing</span>}
						<span className="text-lg font-semibold text-white">{card.title}</span>
					</div>
					<div className="mt-2 text-sm text-gray-300">{card.desc}</div>
				</>
			),
		};
	}).filter((item: null) => item !== null);

	return (
		<div dir={t("locale") === "ar" ? "rtl" : "ltr"}>
			<ServicePage />
			<section className="w-full bg-[#040711] px-4 py-12 sm:px-6 md:px-8">
				<div className="mx-auto max-w-5xl">
					<h1 className="mb-10 text-center text-4xl font-semibold text-white md:mb-14 md:text-5xl">
						{t("sectionTitle")}
					</h1>
					<div className="bg-[#040711]">
						<HoverEffect items={hoverItems} />
					</div>
				</div>
			</section>
		</div>
	);
};

export default Services;
