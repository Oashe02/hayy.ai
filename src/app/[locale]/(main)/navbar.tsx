"use client";

import React, { useState } from "react";
import {
	motion,
	AnimatePresence,
	Variants,
	useScroll,
	useMotionValueEvent,
} from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

const Navbar = () => {
	const [isMenuOpen, setIsMenuOpen] = useState(false);
	const [hidden, setHidden] = useState(false);
	const { scrollY } = useScroll();
	const pathname = usePathname(); // Get the current pathname

	const navVariants: Variants = {
		visible: { y: 0, transition: { duration: 0.3, ease: "easeInOut" } },
		hidden: { y: "-100%", transition: { duration: 0.3, ease: "easeInOut" } },
	};

	const mobileMenuVariants: Variants = {
		open: {
			x: 0,
			transition: { duration: 0.5, ease: [0.6, 0.05, -0.01, 0.9] },
		},
		closed: {
			x: "100%",
			transition: { duration: 0.5, ease: [0.6, 0.05, -0.01, 0.9] },
		},
	};

	useMotionValueEvent(scrollY, "change", (latest) => {
		const previous = scrollY.getPrevious() ?? 0;
		if (latest > previous && latest > 150) {
			setHidden(true);
		} else {
			setHidden(false);
		}
	});

	const navItems = [
		{ title: "Home", href: "/" },
		{ title: "Features", href: "/features" },
		{ title: "About", href: "/about" },
		{ title: "Agents", href: "/agents" },
		{ title: "Contact us", href: "/contact-us" },
	];

	const normalizedPathname =
		pathname?.replace(/^\/[a-z]{2}(?=\/|$)/, "") || "/";

	return (
		<>
			<motion.nav
				variants={navVariants}
				animate={hidden ? "hidden" : "visible"}
				className="fixed left-0 right-0 top-0 z-50"
			>
				<div className="mx-auto max-w-7xl">
					<div className="flex h-20 items-center justify-between">
						{/* Logo */}
						<div className="flex-shrink-0">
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

						{/* Desktop Navigation */}
						<div className="ml-auto hidden items-center gap-8 font-bold lg:flex">
							<div className="mx-8 h-8 w-px bg-gray-200"></div>
							{navItems.map((item) => {
								const normalizedHref =
									item.href === "/" ? "/" : item.href.replace(/\/$/, "");
								const isActive = normalizedPathname === normalizedHref;

								return (
									<Link
										key={item.href}
										href={item.href}
										className={`text-[#3D3D3D] transition-colors hover:text-[#1B9FA5] ${
											isActive ? "font-bold text-[#1B9FA5]" : ""
										}`}
									>
										{item.title}
									</Link>
								);
							})}
						</div>

						<div className="ml-auto hidden lg:block">
							<button className="rounded-lg bg-gradient-to-l from-[#85D6DD] to-[#22B1B7] px-6 py-2 font-semibold text-white shadow-lg transition-shadow duration-300 hover:shadow-xl">
								Join us
							</button>
						</div>

						{/* Mobile Menu Button */}
						<div className="ml-auto lg:hidden">
							<button
								onClick={() => setIsMenuOpen(true)}
								className="text-gray-800"
							>
								<svg
									className="h-7 w-7"
									fill="none"
									stroke="currentColor"
									viewBox="0 0 24 24"
									xmlns="http://www.w3.org/2000/svg"
								>
									<path
										strokeLinecap="round"
										strokeLinejoin="round"
										strokeWidth={2}
										d="M4 6h16M4 12h16m-7 6h7"
									/>
								</svg>
							</button>
						</div>
					</div>
				</div>
			</motion.nav>

			{/* Mobile Menu Overlay */}
			<AnimatePresence>
				{isMenuOpen && (
					<motion.div
						variants={mobileMenuVariants}
						initial="closed"
						animate="open"
						exit="closed"
						className="fixed inset-0 z-50 bg-white p-6 lg:hidden"
					>
						<div className="flex items-center justify-between">
							<a href="#" className="text-2xl font-bold text-teal-500">
								Hayy.AI
							</a>
							<button onClick={() => setIsMenuOpen(false)}>
								<svg
									className="h-7 w-7"
									fill="none"
									stroke="currentColor"
									viewBox="0 0 24 24"
									xmlns="http://www.w3.org/2000/svg"
								>
									<path
										strokeLinecap="round"
										strokeLinejoin="round"
										strokeWidth={2}
										d="M6 18L18 6M6 6l12 12"
									/>
								</svg>
							</button>
						</div>
						<div className="mt-16 flex flex-col items-center gap-8">
							{navItems.map((item) => {
								const normalizedHref =
									item.href === "/" ? "/" : item.href.replace(/\/$/, "");
								const isActive = normalizedPathname === normalizedHref;

								return (
									<Link
										key={item.href}
										href={item.href}
										onClick={() => setIsMenuOpen(false)}
										className={`text-2xl text-gray-700 transition-colors hover:text-[#1B9FA5] ${
											isActive ? "font-bold text-[#1B9FA5]" : ""
										}`}
									>
										{item.title}
									</Link>
								);
							})}
							<button className="mt-8 w-full rounded-lg bg-gradient-to-r from-teal-400 to-cyan-500 px-6 py-3 font-semibold text-white shadow-lg">
								Join us
							</button>
						</div>
					</motion.div>
				)}
			</AnimatePresence>
		</>
	);
};

export default Navbar;
