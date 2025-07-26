import React from "react";
import {
	Phone,
	Mail,
	Linkedin,
	Facebook,
	Instagram,
	ArrowRightCircle,
	ArrowRight,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const XIcon = () => (
	<svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor">
		<path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
	</svg>
);

const Footer: React.FC = () => {
	return (
		<footer className="z-2 relative bg-gray-50 pt-16">
			<div className="h-40"></div>
			<div className="mx-auto max-w-6xl">
				<div className="grid grid-cols-1 gap-8 lg:grid-cols-4">
					<div className="lg:col-span-1">
						<div className="mb-6">
							<Link href={"/"}>
								<Image
									src={"/assets/home/logo.png"}
									alt="KLUGSYS LOGO"
									width={130}
									height={80}
									className="object-fit"
								/>
							</Link>
						</div>

						<div className="ml-2 mt-10 space-y-4">
							<div className="flex items-center gap-3 text-[#4C4C4C]">
								<Phone className="h-5 w-5 -rotate-90 text-[#33A5AA]" />
								<span>+971 50 923 6017</span>
							</div>

							<div className="flex items-center gap-3 text-[#4C4C4C]">
								<Mail className="h-5 w-5 text-[#33A5AA]" />
								<span>info@hayy.ai</span>
							</div>
						</div>
					</div>

					{/* Quick Links */}
					<div className="lg:col-span-1">
						<h3 className="mb-6 text-lg font-bold text-gray-900">
							Quick Links
						</h3>
						<ul className="space-y-3 font-normal">
							<li>
								<a
									href="#"
									className="text-[#4C4C4C] transition-colors hover:text-[#33A5AA]"
								>
									Home
								</a>
							</li>
							<li>
								<a
									href="#"
									className="text-[#4C4C4C] transition-colors hover:text-[#33A5AA]"
								>
									About
								</a>
							</li>
							<li>
								<a
									href="#"
									className="text-[#4C4C4C] transition-colors hover:text-[#33A5AA]"
								>
									Properties
								</a>
							</li>
							<li>
								<a
									href="#"
									className="text-[#4C4C4C] transition-colors hover:text-[#33A5AA]"
								>
									Services
								</a>
							</li>
							<li>
								<a
									href="#"
									className="text-[#4C4C4C] transition-colors hover:text-[#33A5AA]"
								>
									Blog
								</a>
							</li>
							<li>
								<a
									href="#"
									className="text-[#4C4C4C] transition-colors hover:text-[#33A5AA]"
								>
									Talk to Our Consultant
								</a>
							</li>
						</ul>
					</div>

					{/* Newsletter Subscription */}
					<div className="lg:col-span-2">
						<h3 className="mb-6 text-lg font-semibold text-gray-900">
							Subscribe to our Newsletter!
						</h3>

						<div className="mb-6">
							<div className="flex gap-2">
								<input
									type="email"
									placeholder="Email Address"
									className="w-80 rounded-lg px-4 py-3 text-gray-600 placeholder-gray-400 focus:border-[#33A5AA] focus:outline-none focus:ring-1 focus:ring-[#33A5AA]"
								/>
								<button className="">
									<ArrowRight className="h-8 w-8 rounded-full bg-[#33A5AA] text-white" />
								</button>
							</div>
						</div>

						{/* Social Media */}
						<div>
							<h4 className="mb-4 text-lg font-semibold text-gray-900">
								Follow Us on
							</h4>
							<div className="flex gap-4">
								<a
									href="#"
									className="text-gray-600 transition-colors hover:text-[#33A5AA]"
									aria-label="LinkedIn"
								>
									<Linkedin className="h-6 w-6" />
								</a>
								<a
									href="#"
									className="text-gray-600 transition-colors hover:text-[#33A5AA]"
									aria-label="Facebook"
								>
									<Facebook className="h-6 w-6" />
								</a>
								<a
									href="#"
									className="text-gray-600 transition-colors hover:text-[#33A5AA]"
									aria-label="Instagram"
								>
									<Instagram className="h-6 w-6" />
								</a>
								<a
									href="#"
									className="text-gray-600 transition-colors hover:text-[#33A5AA]"
									aria-label="X (Twitter)"
								>
									<XIcon />
								</a>
							</div>
						</div>
					</div>
				</div>

				{/* Bottom Bar */}
			</div>
			<div className="mt-12 w-full gap-8 border-t border-gray-200 bg-[#22B1B7] pt-8">
				<div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 pb-8 md:flex-row">
					<div className="text-base font-normal text-[#353535]">
						© Hayy.ai - All rights reserved
					</div>

					<div className="flex flex-wrap gap-6 text-base font-normal text-[#353535]">
						<a href="#" className="transition-colors hover:text-[#33A5AA]">
							Terms and Conditions
						</a>
						<a href="#" className="transition-colors hover:text-[#33A5AA]">
							Privacy Policy
						</a>
						<a href="#" className="transition-colors hover:text-[#33A5AA]">
							Disclaimer
						</a>
					</div>
				</div>
			</div>
		</footer>
	);
};

export default Footer;
