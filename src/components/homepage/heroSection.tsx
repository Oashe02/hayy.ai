"use client";

import React from "react";

const HeroSection = () => {
	return (
		<section className="bg-white py-20 sm:py-28">
			<div className="mx-auto max-w-7xl px-6 lg:px-8">
				<div className="mx-auto max-w-5xl text-center">
					<h1 className="text-4xl font-bold text-gray-900 sm:text-6xl">
						Our AI Companion For Everything{" "}
						<span className="">{""}Real Estate</span>
					</h1>
					<p className="mt-6 text-lg font-semibold leading-8 text-gray-600">
						Smart. Seamless. Scalable. Human-like.
					</p>
				</div>
				<div className="mt-16 flex justify-center sm:mt-20">
					<img
						src="https://i.ibb.co/g68b9Sj/Group-1000005925.png"
						alt="AI companion app screenshot"
						className="w-full max-w-2xl rounded-md"
						onError={(e) => {
							e.currentTarget.src =
								"https://placehold.co/1024x768/e2e8f0/4a5568?text=Image+Not+Found";
							e.currentTarget.onerror = null;
						}}
					/>
				</div>
			</div>
		</section>
	);
};

export default HeroSection;
