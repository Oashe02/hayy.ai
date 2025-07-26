import Image from "next/image";
import React from "react";

// Google Play Store Icon
const GooglePlayIcon = () => (
	<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
		<path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.61 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.53,12.9 20.18,13.18L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z" />
	</svg>
);

// Apple App Store Icon
const AppleIcon = () => (
	<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
		<path d="M18.71,19.5C17.88,20.74 17,21.95 15.66,21.97C14.32,22 13.89,21.18 12.37,21.18C10.84,21.18 10.37,21.95 9.1,22C7.79,22.05 6.8,20.68 5.96,19.47C4.25,17 2.94,12.45 4.7,9.39C5.57,7.87 7.13,6.91 8.82,6.88C10.1,6.86 11.32,7.75 12.11,7.75C12.89,7.75 14.37,6.68 15.92,6.84C16.57,6.87 18.39,7.1 19.56,8.82C19.47,8.88 17.39,10.1 17.41,12.63C17.44,15.65 20.06,16.66 20.09,16.67C20.06,16.74 19.67,18.11 18.71,19.5M13,3.5C13.73,2.67 14.94,2.04 15.94,2C16.07,3.17 15.6,4.35 14.9,5.19C14.21,6.04 13.07,6.7 11.95,6.61C11.8,5.46 12.36,4.26 13,3.5Z" />
	</svg>
);

const CtaSection = () => {
	return (
		<section className="relative min-h-screen w-full overflow-hidden bg-white">
			{/* Background Decorative Elements */}
			<div className="absolute inset-0">
				{/* Large teal circle */}
				<div className="absolute -bottom-16 right-80 -translate-y-1/2 translate-x-1/3">
					<div className="h-96 w-96 rounded-t-full bg-[#22B1B7] opacity-90"></div>
				</div>

				{/* Dot pattern */}
				<div className="absolute right-16 top-32 h-32 w-32 opacity-50">
					<div
						className="h-full w-full"
						style={{
							backgroundImage:
								"radial-gradient(circle, #6b7280 1px, transparent 1px)",
							backgroundSize: "12px 12px",
						}}
					></div>
				</div>

				{/* More dot patterns */}
				<div className="absolute bottom-32 right-8 h-24 w-24 opacity-30">
					<div
						className="h-full w-full"
						style={{
							backgroundImage:
								"radial-gradient(circle, #6b7280 1px, transparent 1px)",
							backgroundSize: "10px 10px",
						}}
					></div>
				</div>
			</div>

			<div className="relative z-10 mx-auto flex min-h-screen max-w-7xl items-center px-6 py-16">
				<div className="grid w-full grid-cols-1 items-center gap-12 lg:grid-cols-2">
					{/* Left Column - Text Content */}
					<div className="space-y-8">
						<div>
							<h1 className="text-5xl font-bold leading-tight text-[#5D534A] lg:text-5xl">
								So, what are you waiting for?
							</h1>
							<h2 className="mt-2 text-5xl font-bold leading-tight text-[#5D534A] lg:text-4xl">
								Get our exclusive deal in one hand
							</h2>
						</div>

						<p className="max-w-md text-xl text-[#87898780]">
							Download our apps for free and feel the beat!
						</p>

						{/* App Store Buttons */}
						<div className="flex flex-col gap-4 sm:flex-row">
							{/* Google Play Button */}
							<button className="flex items-center gap-3 rounded-lg bg-black px-6 py-3 text-white transition-colors hover:bg-gray-800">
								<GooglePlayIcon />
								<div className="text-left">
									<div className="text-xs text-gray-300">COMING SOON</div>
									<div className="text-lg font-semibold">Google Play</div>
								</div>
							</button>

							{/* App Store Button */}
							<button className="flex items-center gap-3 rounded-lg bg-black px-6 py-3 text-white transition-colors hover:bg-gray-800">
								<AppleIcon />
								<div className="text-left">
									<div className="text-xs text-gray-300">Coming Soon</div>
									<div className="text-lg font-semibold">App Store</div>
								</div>
							</button>
						</div>
					</div>

					{/* Right Column - Phone Image */}
					<div className="relative flex justify-center lg:justify-end">
						<img
							src="/assets/home/smartphone.png"
							alt="Hand holding smartphone"
							className="top-0 h-[600px] w-[900px] object-contain"
						/>

						{/* Hand holding phone effect */}
						<div className="absolute -bottom-20 -left-16 h-32 w-32 rounded-full bg-yellow-100 opacity-20"></div>
					</div>
				</div>
			</div>
		</section>
	);
};

export default CtaSection;
