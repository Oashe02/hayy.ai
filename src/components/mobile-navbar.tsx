"use client";

import { Button, ButtonProps } from "@/components/ui/button";
import { GetAQuoteButton } from "./get-a-quote-button";
import ChangeThemeButton from "./change-theme-button";
import ChangeLangButton from "./change-lang-button";
import { useTranslations } from "next-intl";
import Link from "@/components/locale-link";
import { Menu, XIcon } from "lucide-react";
import { LangType } from "@/types/lang";
import { cn } from "@/lib/utils";
import { useState } from "react";
import {
  Drawer,
  DrawerTitle,
  DrawerClose,
  DrawerFooter,
  DrawerHeader,
  DrawerTrigger,
  DrawerContent,
  DrawerDescription,
} from "@/components/ui/drawer";
import Image from "next/image";
import { usePathname } from "next/navigation";

interface MobileNavbarProps extends ButtonProps {
  className?: string;
}

export function MobileNavbar({
	className,
	navItems,
	...props
}: MobileNavbarProps & {
	navItems: Array<{ href: string; title: string; redirect?: boolean }>;
}) {
	const t = useTranslations("Navbar");
	const [open, setOpen] = useState(false);
	const pathname = usePathname();

	// Normalize pathname: remove locale prefix and trailing slash
	const normalizedPathname =
		pathname.replace(/^\/[a-z]{2}(?=\/)/, "").replace(/\/$/, "") || "/";

	return (
		<Drawer open={open} onOpenChange={setOpen}>
			{/* Drawer trigger button */}
			<DrawerTrigger suppressHydrationWarning asChild className={cn(className)}>
				<abbr
					className="cursor-pointer"
					aria-label={t("openMenu")}
					variant={"ghost"}
					size={"icon"}
					{...props}
				>
					<span className="flex items-center">
						<XIcon size={32} className={cn(!open && "hidden")} color="#fff" />
						<Menu size={32} className={cn(open && "hidden")} color="#fff" />
						<span className="sr-only">{t("openMenu")}</span>
					</span>
				</abbr>
			</DrawerTrigger>

			<DrawerContent className="bg-[#111827] text-white">
				<DrawerHeader className="text-white">
					<DrawerTitle className="text-white">{t("menuTitle")}</DrawerTitle>
					<DrawerDescription className="sr-only">
						{t("menuTitle")}
					</DrawerDescription>
				</DrawerHeader>

				<nav className="px-4 text-white">
					<ul className="space-y-2">
						<li className="flex items-center">
							<Link href={"/"}>
								<Image
									src={"/assets/home/logo.png"}
									alt="KLUGSYS LOGO"
									width={130}
									height={80}
									className="object-fit"
								/>
							</Link>
						</li>
						{navItems.map((item) => {
							// Normalize item.href for comparison
							const normalizedHref =
								item.href.replace(/^\/[a-z]{2}(?=\/)/, "").replace(/\/$/, "") || "/";
							const isActive = normalizedPathname === normalizedHref;
							return (
								<li key={item.href}>
									<DrawerClose asChild>
										<Link
                                            href={item.href}
                                            target={item.redirect ? "_blank" : "_self"}
                                            className={cn(
                                                "block py-2 text-base font-semibold uppercase transition-colors",
                                                isActive
                                                    ? "text-white"
                                                    : "text-gray-400 hover:text-white"
                                            )}
										>
											{item.title}
										</Link>
									</DrawerClose>
								</li>
							);
						})}
					</ul>
				</nav>

				<DrawerFooter className="bg-[#111827]">
					<DrawerClose asChild>
						<Button
							variant="outline"
							className="my-2 text-white bg-[#111827] w-full mx-auto "
						>
							{t("close")}
						</Button>
					</DrawerClose>
				</DrawerFooter>
			</DrawerContent>
		</Drawer>
	);
}
