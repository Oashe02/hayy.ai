"use client";
import React from "react";
import { motion } from "motion/react";
import { ImagesSlider } from "@/components/ui/images-slider";

const slides = [
	{
		img: "/assets/our-culture/culture4.jpg",
		caption: "Interns presenting their work",
	},
	{
		img: "/assets/our-culture/culture2.jpg",
		caption: "Hackathon event",
	},
	{
		img: "/assets/our-culture/culture3.jpg",
		caption: "Team brainstorming session",
	},
];

export default function CultureSlider() {
	const images = slides.map((slide) => slide.img);

	return (
		<section className="">
			<h2 className="pb-4 pt-12 text-center text-2xl font-bold text-purple-400 sm:text-3xl lg:text-4xl">
				Culture in Action
			</h2>
			<p className="pb-10 text-center text-base font-medium text-white sm:text-lg lg:text-xl">
				Interns presenting their work
			</p>
			<div className="relative mx-auto h-80 max-w-4xl overflow-hidden rounded-2xl pb-8 sm:h-96 lg:h-[32rem]">
				<ImagesSlider
					className="h-full rounded-2xl"
					images={images}
					overlay={false}
				>
					{/* Empty fragment as we don't need any children but the component requires it */}
					<></>
				</ImagesSlider>
			</div>
		</section>
	);
}
