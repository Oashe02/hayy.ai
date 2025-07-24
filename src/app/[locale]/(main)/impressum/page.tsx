"use client";

import { motion } from "framer-motion";
import { GlowingEffect } from "@/components/services/ui/glowing-effect";

export default function ImpressumPage() {
	return (
		<div className="flex min-h-screen flex-col items-center justify-center bg-black px-2 py-10">
			<motion.section
				initial={{ opacity: 0, y: 40 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.7, type: "spring", bounce: 0.3 }}
				className="relative w-full max-w-5xl overflow-hidden rounded-3xl bg-[#10131a]/90 p-0 shadow-2xl ring-1 ring-purple-900/30 md:p-0"
			>
				{/* Glowing Effect - clipped to border radius */}
				<div className="pointer-events-none absolute inset-0 z-0 overflow-hidden rounded-3xl">
					<GlowingEffect
						proximity={100}
						spread={120}
						blur={4}
						movementDuration={1.5}
						borderWidth={5}
					/>
				</div>
				<h1 className="relative z-10 rounded-t-3xl bg-gradient-to-r from-purple-700/80 via-purple-500/60 to-purple-700/80 py-8 text-center text-4xl font-extrabold tracking-tight text-white shadow-md md:text-5xl">
					Impressum
				</h1>
				<div className="relative z-10 flex flex-col gap-0 md:flex-row md:gap-8">
					{/* German Section */}
					<div className="flex-1 border-b border-purple-900/30 p-6 md:border-b-0 md:border-r md:p-10">
						<h2 className="mb-4 text-2xl font-bold text-purple-400">
							Legal Disclosure (DE)
						</h2>
						<InfoBlock
							title="Klugsys UG (haftungsbeschränkt)"
							lines={[
								"Am Ritzerfelder Hof 12",
								"52134, Herzogenrath, Deutschland",
							]}
						/>
						<InfoBlock
							title="Commercial Register"
							lines={["HRB 28618", "Registergericht: Amtsgericht Aachen"]}
						/>
						<InfoBlock
							title="Managing Director"
							lines={["Senbaha Karthekeyan, Chandrabalan"]}
						/>
						<InfoBlock
							title="Contact"
							lines={["Phone: +491722773241", "Email: info@klugsys.com"]}
						/>
						<InfoBlock
							title="VAT ID"
							lines={[
								"202/5774/1969            ",
								"Umsatzsteuer-Identifikationsnummer gemäß §27 a Umsatzsteuergesetz:",
							]}
						/>
						<InfoBlock
							title="Responsible for content according to § 55 Abs. 2 RStV"
							lines={[
								"Klugsys UG (limited liability)",
								"Am Ritzerfelder Hof 12",
								"52134, Herzogenrath, Deutschland",
							]}
						/>
					</div>
					{/* English Section */}
					<div className="flex-1 p-6 md:p-10">
						<h2 className="mb-4 text-2xl font-bold text-purple-400">
							Legal Disclosure (EN)
						</h2>
						<InfoBlock
							title="Klugsys UG (limited liability)"
							lines={["Am Ritzerfelder Hof 12", "52134, Herzogenrath, Germany"]}
						/>
						<InfoBlock
							title="Commercial Register"
							lines={["HRB 28618", "Register Court: Aachen"]}
						/>
						<InfoBlock
							title="Managing Director"
							lines={["Senbaha Karthekeyan, Chandrabalan"]}
						/>
						<InfoBlock
							title="Contact"
							lines={["Phone: +491722773241", "Email: info@klugsys.com"]}
						/>
						<InfoBlock
							title="VAT ID"
							lines={[
								"202/5774/1969",
								"VAT identification number according to § 27a German VAT Act",
							]}
						/>
						<InfoBlock
							title="Responsible for content according to § 55 Abs. 2 RStV"
							lines={[
								"Klugsys UG (limited liability)",
								"Am Ritzerfelder Hof 12",
								"52134, Herzogenrath, Germany",
							]}
						/>
					</div>
				</div>
			</motion.section>
		</div>
	);
}

// Helper component for info blocks
function InfoBlock({ title, lines }: { title: string; lines: string[] }) {
	return (
		<div className="mb-6">
			<div className="mb-1 font-semibold text-purple-300">{title}</div>
			{lines.map((line, i) => (
				<div key={i} className="text-base leading-relaxed text-gray-200">
					{line}
				</div>
			))}
		</div>
	);
}
