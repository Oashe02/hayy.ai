// "use client";

// import { motion, useScroll, useMotionValueEvent } from "framer-motion";
// import styles from "./navbar.module.css";
// import { Input } from "@/components/ui/input";
// import { usePathname } from "next/navigation";
// import { useTranslations } from "next-intl";
// import Link from "@/components/locale-link";
// import { Search } from "lucide-react";
// import { useState } from "react";
// import { cn } from "@/lib/utils";
// import Image from "next/image";
// import { toast } from "sonner";
// import { Button } from "@/components/ui/button";
// import ChangeLangButton from "@/components/change-lang-button";
// import { MobileNavbar } from "@/components/mobile-navbar";

// const transition = {
// 	type: "spring" as const,
// 	mass: 0.5,
// 	damping: 11.5,
// 	stiffness: 100,
// 	restDelta: 0.001,
// 	restSpeed: 0.001,
// };

// interface MenuProps {
// 	setActive: (item: string | null) => void;
// 	children: React.ReactNode;
// }

// const Menu: React.FC<MenuProps> = ({ setActive, children }) => {
// 	return (
// 		<nav
// 			onMouseLeave={() => setActive(null)}
// 			className="flex items-center space-x-6 rounded-full border border-gray-700 bg-[#181C23] px-6 py-2"
// 		>
// 			{children}
// 		</nav>
// 	);
// };

// interface HoveredLinkProps {
// 	children: React.ReactNode;
// 	href: string;
// 	isCurrent?: boolean;
// 	[rest: string]: any;
// }

// const HoveredLink: React.FC<HoveredLinkProps> = ({
// 	children,
// 	href,
// 	isCurrent = false,
// 	...rest
// }) => {
// 	return (
// 		<Link
// 			href={href}
// 			{...rest}
// 			className={cn(
// 				"group relative rounded-full px-3 py-1 text-sm font-semibold transition-colors duration-200",
// 				isCurrent ? "text-white" : "text-gray-300 hover:text-white",
// 			)}
// 		>
// 			{children}
// 			<span
// 				className={cn(
// 					"pointer-events-none absolute bottom-0 left-1/2 h-[3px] w-0 -translate-x-1/2 rounded bg-purple-500 transition-all duration-300",
// 					isCurrent ? "w-8" : "group-hover:w-8",
// 				)}
// 			/>
// 		</Link>
// 	);
// };

// const navItems = [
// 	{ title: "home", href: "/", redirect: false },
// 	{ title: "features", href: "/", redirect: false },
// 	{ title: "agents", href: "/", redirect: false },
// 	{ title: "contacts", href: "/", redirect: false },
// 	{ title: "aboutUs", href: "/", redirect: false },
// ];

// interface NavbarProps {
// 	className?: string;
// }

// export default function Navbar({ className }: NavbarProps) {
// 	const t = useTranslations();
// 	const [hidden, setHidden] = useState(false);
// 	const [active, setActive] = useState<string | null>(null);
// 	const { scrollY } = useScroll();
// 	const pathname = usePathname();
// 	const data = t.raw("ainavbar") as {
// 		home: string;
// 		features: string;
// 		agents: string;
// 		contacts: string;
// 		aboutUs: string;
// 		contactUs: string;
// 		searchPlaceholder: string;
// 	};

// 	// Normalize pathname: remove locale prefix and trailing slash
// 	const normalizedPathname =
// 		pathname.replace(/^\/[a-z]{2}(?=\/)/, "").replace(/\/$/, "") || "/";

// 	const path = pathname.split("/")[2];
// 	const isInclusion = !["product-catalogue"].includes(path);

// 	useMotionValueEvent(scrollY, "change", (latest) => {
// 		const previous = Number(scrollY.getPrevious());
// 		if (latest > previous && latest >= 80) setHidden(true);
// 		else setHidden(false);
// 	});

// 	return (
// 		<motion.header
// 			variants={{ visible: { y: 0 }, hidden: { y: "-100%" } }}
// 			animate={hidden && isInclusion ? "hidden" : "visible"}
// 			transition={{ duration: 0.3, ease: "easeInOut", delay: 0.2 }}
// 			className={cn(
// 				"from-2% relative top-0 z-50 w-full bg-transparent",
// 				isInclusion && "sticky",
// 				className,
// 			)}
// 		>
// 			{/* Mobile Navbar (visible on small screens) */}
// 			<nav
// 				className="relative z-10 mx-auto flex w-full max-w-7xl items-center justify-between bg-transparent px-6 py-6 md:hidden"
// 				dir={t("locale") === "ar" ? "rtl" : "ltr"}
// 				style={{
// 					fontFamily: t("locale") === "ar" ? "Amiri, serif" : "inherit",
// 				}}
// 			>
// 				<div className="flex items-center">
// 					<Link href={"/"}>
// 						<Image
// 							src={"/assets/home/logo.png"}
// 							alt="KLUGSYS LOGO"
// 							width={130}
// 							height={80}
// 							className="object-fit"
// 						/>
// 					</Link>
// 				</div>
// 				<div className="item-center flex space-x-2">
// 					{/* <ChangeLangButton /> */}
// 					<MobileNavbar
// 						navItems={navItems.map((item) => ({
// 							...item,
// 							title: t(`ainavbar.${item.title}`),
// 						}))}
// 					/>
// 				</div>
// 			</nav>

// 			{/* Desktop Navbar (visible on md+ screens) */}
// 			<nav
// 				className="relative z-10 mx-auto hidden w-full max-w-7xl items-center justify-between bg-transparent px-6 py-6 md:flex"
// 				dir={t("locale") === "ar" ? "rtl" : "ltr"}
// 				style={{
// 					fontFamily: t("locale") === "ar" ? "Amiri, serif" : "inherit",
// 				}}
// 			>
// 				<div className="flex items-center">
// 					<Link href={"/"}>
// 						<Image
// 							src={"/assets/home/logo.png"}
// 							alt="KLUGSYS LOGO"
// 							width={130}
// 							height={80}
// 							className="object-fit"
// 						/>
// 					</Link>
// 				</div>

// 				<div className="flex flex-1 justify-center">
// 					<Menu setActive={setActive}>
// 						<HoveredLink href="/" isCurrent={normalizedPathname === "/"}>
// 							{data.home}
// 						</HoveredLink>
// 						<HoveredLink
// 							href="/"
// 							isCurrent={normalizedPathname === "/features"}
// 						>
// 							{data.features}
// 						</HoveredLink>
// 						<HoveredLink href="/" isCurrent={normalizedPathname === "/agents"}>
// 							{data.agents}
// 						</HoveredLink>
// 						<HoveredLink
// 							href="/"
// 							isCurrent={normalizedPathname === "/contacts"}
// 						>
// 							{data.contacts}
// 						</HoveredLink>
// 						<HoveredLink
// 							href="/"
// 							isCurrent={normalizedPathname === "/about-us"}
// 						>
// 							{data.aboutUs}
// 						</HoveredLink>
// 					</Menu>
// 				</div>

// 				<div className="flex items-center space-x-4">
// 					{/* <ChangeLangButton /> */}
// 					<Link href={"/"}>
// 						<Button
// 							variant="outline"
// 							size="sm"
// 							className="ml-2 rounded-full border border-gray-600 bg-transparent px-5 py-1 text-sm font-normal text-gray-300 hover:bg-gray-800 hover:text-white"
// 						>
// 							{data.contactUs}
// 						</Button>
// 					</Link>
// 				</div>
// 			</nav>
// 		</motion.header>
// 	);
// }

// interface SearchButtonProps {
// 	searchPlaceholder?: string;
// }

// const SearchButton: React.FC<SearchButtonProps> = ({
// 	searchPlaceholder = "",
// }) => {
// 	function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
// 		e.preventDefault();
// 		toast.info("Coming soon..");
// 	}
// 	return (
// 		<>
// 			<form onSubmit={handleSubmit} className={"relative"}>
// 				<Input
// 					placeholder={searchPlaceholder}
// 					className="max-w-56 rounded-full border-accent-foreground/20 bg-transparent px-5 pe-10"
// 				/>
// 				<Search className="absolute top-1/2 size-5 -translate-y-1/2 ltr:right-4 rtl:left-4" />
// 			</form>
// 		</>
// 	);
// };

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

const Navbar = () => {
	const [isMenuOpen, setIsMenuOpen] = useState(false);
	const [hidden, setHidden] = useState(false);
	const { scrollY } = useScroll();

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

	return (
		<>
			<motion.nav
				variants={navVariants}
				animate={hidden ? "hidden" : "visible"}
				className="fixed left-0 right-0 top-0 z-50 bg-white/80 shadow-md backdrop-blur-md"
			>
				<div className="mx-auto max-w-7xl px-6 lg:px-8">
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
							<a
								href="#"
								className="text-[#3D3D3D] transition-colors hover:text-[#1B9FA5]"
							>
								Home
							</a>
							<a
								href="#"
								className="text-[#3D3D3D] transition-colors hover:text-[#1B9FA5]"
							>
								Features
							</a>
							<a
								href="#"
								className="text-[#3D3D3D] transition-colors hover:text-[#1B9FA5]"
							>
								About
							</a>
							<a
								href="#"
								className="text-[#3D3D3D] transition-colors hover:text-[#1B9FA5]"
							>
								Agents
							</a>
							<a
								href="#"
								className="text-[#3D3D3D] transition-colors hover:text-[#1B9FA5]"
							>
								Contact us
							</a>
						</div>

						{/* Desktop Join Us Button */}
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
							<a
								href="#"
								className="text-2xl text-gray-700 transition-colors hover:text-[#1B9FA5]"
							>
								Home
							</a>
							<a
								href="#"
								className="text-2xl text-gray-700 transition-colors hover:text-[#1B9FA5]"
							>
								Features
							</a>
							<a
								href="#"
								className="text-2xl text-gray-700 transition-colors hover:text-[#1B9FA5]"
							>
								About
							</a>
							<a
								href="#"
								className="text-2xl text-gray-700 transition-colors hover:text-[#1B9FA5]"
							>
								Agents
							</a>
							<a
								href="#"
								className="text-2xl text-gray-700 transition-colors hover:text-[#1B9FA5]"
							>
								Contact us
							</a>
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
