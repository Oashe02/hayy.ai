"use client";

import { usePathname, useRouter } from "next/navigation";
import { Check, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTranslations } from "next-intl";
import { LangType } from "@/types/lang";
import { cn } from "@/lib/utils";
import Image from "next/image";
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface LanguageDropdownProps {
	className?: string;
}

export default function ChangeLangButton({ className }: LanguageDropdownProps) {
	const t = useTranslations("Navbar");
	const data: LangType["Navbar"] = t.raw("changeLanguage");
	const pathname = usePathname();
	const router = useRouter();

	const languages = [
		{ code: "en", name: "English", flag: "/uk.svg" },
		{ code: "ar", name: "العربية", flag: "/uae.svg" },
		{ code: "de", name: "Deutsch", flag: "/germany.svg" },
	];

	const currentLocale = pathname.split("/").filter(Boolean)[0] || "en";

	const changeLanguage = (newLocale: string) => {
		const [, ...restPath] = pathname.split("/").filter(Boolean);
		const queryString = window.location.search;
		const hash = window.location.hash;

		router.replace(`/${newLocale}/${restPath.join("/")}${queryString}${hash}`, {
			scroll: false,
		});
		document.documentElement.lang = newLocale;
		router.refresh();
	};

	const currentLanguage =
		languages.find((lang) => lang.code === currentLocale) || languages[0];

	return (
		<DropdownMenu modal>
			<DropdownMenuTrigger asChild>
				<Button
					variant="outline"
					className={cn(
						"flex items-center gap-2 rounded-full border-accent-foreground/10 bg-transparent bg-none px-3 py-2 text-sm font-medium hover:bg-[#181C23]",

						className,
					)}
					title={data.changeLanguage}
				>
					<Image
						src={currentLanguage.flag || "/placeholder.svg"}
						alt={currentLanguage.name}
						width={100}
						height={100}
						className="aspect-auto max-w-6"
					/>
					<span className="hidden text-white sm:inline-block">
						{currentLanguage.name}
					</span>
					<ChevronDown className="h-4 w-4 opacity-50" />
				</Button>
			</DropdownMenuTrigger>
			<DropdownMenuContent align="end" className="w-[160px] bg-[#181C23] [&>div]:!bg-[#181C23] [&>div]:border-gray-800 [&>div]:p-1.5">
				{languages.map((language) => (
					<DropdownMenuItem
						key={language.code}
						onClick={() => changeLanguage(language.code)}
						className="flex items-center gap-2 rounded px-3 py-2 text-white hover:!bg-gray-800 hover:!text-white focus:!bg-gray-800 focus:!text-white"
					>
						<Image
							src={language.flag}
							alt={language.name}
							width={100}
							height={100}
							className="aspect-auto max-w-6"
						/>
						<span className="text-white">{language.name}</span>
						{language.code === currentLocale && (
							<Check className="ml-auto h-4 w-4" />
						)}
					</DropdownMenuItem>
				))}
			</DropdownMenuContent>
		</DropdownMenu>
	);
}
