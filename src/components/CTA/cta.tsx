import Image from "next/image";
import { GlowingEffect } from "../services/ui/glowing-effect";
import { ContactComponent } from "../contact-us-form";

export default function CTA() {
	return (
		<section className="w-full px-4 py-20 text-white sm:px-6 md:px-12">
			<div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-12 md:grid-cols-2">
				{/* Left section replaced with even larger image */}
				<div className="flex items-center justify-center">
					<Image
						src="/assets/home/sendusmessage.png"
						alt="Send us a message"
						width={540}
						height={950} // Increased height
						className="rounded-2xl object-contain shadow-lg"
						priority
					/>
				</div>

				<div className="relative rounded-2xl">
					{/* Glowing Effect */}
					<GlowingEffect
						proximity={100}
						spread={30}
						blur={1}
						movementDuration={1.5}
						borderWidth={3}
					/>

					<ContactComponent className="bg-gray-900" />
				</div>
			</div>
		</section>
	);
}
