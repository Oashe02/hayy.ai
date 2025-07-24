"use client";

export default function VideoWithGradient() {
	return (
		<div className="relative h-full w-full overflow-hidden">
			<video
				className="absolute inset-0 h-full w-full object-cover"
				autoPlay
				loop
				poster="/hero.jpeg"
				muted
				playsInline
				style={{ background: "#18181b" }}
			>
				<source
					src="https://mypubblicbucket.s3.ap-south-1.amazonaws.com/default.mp4"
					type="video/mp4"
				/>
				Video Tag
			</video>

			{/* Optimized, brighter thread with GPU hint */}
			<div
				className="absolute inset-0 bg-gradient-to-br from-[#040711] via-[#b215cd] to-[#a404f9] mix-blend-multiply will-change-transform"
				style={{
					transition: "background 0.2s linear, opacity 0.2s linear",
					backfaceVisibility: "hidden",
				}}
			></div>

			<div
				className="absolute inset-0 bg-gradient-to-r from-purple-800/60 to-black/90 mix-blend-overlay will-change-transform"
				style={{
					transition: "background 0.2s linear, opacity 0.2s linear",
					backfaceVisibility: "hidden",
				}}
			></div>
		</div>
	);
}
