"use client";

import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import styles from './navbar.module.css';
import { Input } from "@/components/ui/input";
import { usePathname } from "next/navigation";
import { useTranslations } from "next-intl";
import Link from "@/components/locale-link";
import { Search } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import Image from "next/image";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import ChangeLangButton from "@/components/change-lang-button";
import { MobileNavbar } from "@/components/mobile-navbar";

const transition = {
	type: "spring" as const,
	mass: 0.5,
	damping: 11.5,
	stiffness: 100,
	restDelta: 0.001,
	restSpeed: 0.001,
};

interface MenuProps {
	setActive: (item: string | null) => void;
	children: React.ReactNode;
}

const Menu: React.FC<MenuProps> = ({ setActive, children }) => {
	return (
		<nav
			onMouseLeave={() => setActive(null)}
			className="flex items-center space-x-6 rounded-full border border-gray-700 bg-[#181C23] px-6 py-2"
		>
			{children}
		</nav>
	);
};

interface HoveredLinkProps {
	children: React.ReactNode;
	href: string;
	isCurrent?: boolean;
	[rest: string]: any;
}

const HoveredLink: React.FC<HoveredLinkProps> = ({
	children,
	href,
	isCurrent = false,
	...rest
}) => {
	return (
		<Link
			href={href}
			{...rest}
			className={cn(
				"group relative rounded-full px-3 py-1 text-sm font-semibold transition-colors duration-200",
				isCurrent ? "text-white" : "text-gray-300 hover:text-white",
			)}
		>
			{children}
			<span
				className={cn(
					"pointer-events-none absolute bottom-0 left-1/2 h-[3px] w-0 -translate-x-1/2 rounded bg-purple-500 transition-all duration-300",
					isCurrent ? "w-8" : "group-hover:w-8",
				)}
			/>
		</Link>
	);
};

const navItems = [
	{ title: "home", href: "/", redirect: false },
	{ title: "features", href: "/", redirect: false },
	{ title: "agents", href: "/", redirect: false },
	{ title: "contacts", href: "/", redirect: false },
	{ title: "aboutUs", href: "/", redirect: false },
];

interface NavbarProps {
	className?: string;
}

export default function Navbar({ className }: NavbarProps) {
	const t = useTranslations();
	const [hidden, setHidden] = useState(false);
	const [active, setActive] = useState<string | null>(null);
	const { scrollY } = useScroll();
	const pathname = usePathname();
	const data = t.raw("ainavbar") as {
		home: string;
		features: string;
		agents: string;
		contacts: string;
		aboutUs: string;
		contactUs: string;
		searchPlaceholder: string;
	};

	// Normalize pathname: remove locale prefix and trailing slash
	const normalizedPathname =
		pathname.replace(/^\/[a-z]{2}(?=\/)/, "").replace(/\/$/, "") || "/";

	const path = pathname.split("/")[2];
	const isInclusion = !["product-catalogue"].includes(path);

	useMotionValueEvent(scrollY, "change", (latest) => {
		const previous = Number(scrollY.getPrevious());
		if (latest > previous && latest >= 80) setHidden(true);
		else setHidden(false);
	});

	return (
		<motion.header
			variants={{ visible: { y: 0 }, hidden: { y: "-100%" } }}
			animate={hidden && isInclusion ? "hidden" : "visible"}
			transition={{ duration: 0.3, ease: "easeInOut", delay: 0.2 }}
			className={cn(
				"from-2% relative top-0 z-50 w-full bg-transparent",
				isInclusion && "sticky",
				className,
			)}
		>
			{/* Mobile Navbar (visible on small screens) */}
			<nav
				className="relative z-10 mx-auto flex w-full max-w-7xl items-center justify-between bg-transparent px-6 py-6 md:hidden"
				dir={t("locale") === "ar" ? "rtl" : "ltr"}
				style={{
					fontFamily: t("locale") === "ar" ? "Amiri, serif" : "inherit",
				}}
			>
				<div className="flex items-center">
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
				<div className="item-center flex space-x-2">
					<ChangeLangButton />
					<MobileNavbar
						navItems={navItems.map((item) => ({
							...item,
							title: t(`ainavbar.${item.title}`),
						}))}
					/>
				</div>
			</nav>

			{/* Desktop Navbar (visible on md+ screens) */}
			<nav
				className="relative z-10 mx-auto hidden w-full max-w-7xl items-center justify-between bg-transparent px-6 py-6 md:flex"
				dir={t("locale") === "ar" ? "rtl" : "ltr"}
				style={{
					fontFamily: t("locale") === "ar" ? "Amiri, serif" : "inherit",
				}}
			>
				<div className="flex items-center">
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

				<div className="flex flex-1 justify-center">
					<Menu setActive={setActive}>
						<HoveredLink
							href="/"
							isCurrent={normalizedPathname === "/"}
						>
							{data.home}
						</HoveredLink>
						<HoveredLink
							href="/"
							isCurrent={normalizedPathname === "/features"}
						>
							{data.features}
						</HoveredLink>
						<HoveredLink
							href="/"
							isCurrent={normalizedPathname === "/agents"}
						>
							{data.agents}
						</HoveredLink>
						<HoveredLink
							href="/"
							isCurrent={normalizedPathname === "/contacts"}
						>
							{data.contacts}
						</HoveredLink>
						<HoveredLink
							href="/"
							isCurrent={normalizedPathname === "/about-us"}
						>
							{data.aboutUs}
						</HoveredLink>
					</Menu>
				</div>

				<div className="flex items-center space-x-4">
					<ChangeLangButton />
					<Link href={"/"}>
						<Button
							variant="outline"
							size="sm"
							className="ml-2 rounded-full border border-gray-600 bg-transparent px-5 py-1 text-sm font-normal text-gray-300 hover:bg-gray-800 hover:text-white"
						>
							{data.contactUs}
						</Button>
					</Link>
				</div>
			</nav>
		</motion.header>
	);
}

interface SearchButtonProps {
	searchPlaceholder?: string;
}

const SearchButton: React.FC<SearchButtonProps> = ({
	searchPlaceholder = "",
}) => {
	function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
		e.preventDefault();
		toast.info("Coming soon..");
	}
	return (
		<>
			<form onSubmit={handleSubmit} className={"relative"}>
				<Input
					placeholder={searchPlaceholder}
					className="max-w-56 rounded-full border-accent-foreground/20 bg-transparent px-5 pe-10"
				/>
				<Search className="absolute top-1/2 size-5 -translate-y-1/2 ltr:right-4 rtl:left-4" />
			</form>
		</>
	);
};
