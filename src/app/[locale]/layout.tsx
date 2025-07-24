// src/app/[locale]/layout.tsx
// import ScrollToTopButton from "@/components/ScrollToTopButton";
import { NextIntlClientProvider } from "next-intl";
import { Toaster } from "@/components/ui/sonner";
import { getMessages } from "next-intl/server";
import { ThemeProvider } from "next-themes";
import { Poppins, Red_Hat_Display } from "next/font/google";
import { routing } from "@/i18n/routing";
import localFont from "next/font/local";
import type { Metadata } from "next";
import { cn } from "@/lib/utils";
import Script from "next/script"; // added
import "@/app/globals.css";
import NextTopLoader from "nextjs-toploader";
import { ClientProviders } from "@/components/ClientProviders";

const redHatDisplay = Red_Hat_Display({
	subsets: ["latin"],
	variable: "--font-redHatDisplay",
	weight: ["400", "600", "700", "900"], // add 400 for normal weight
});
// const codecPro = localFont({
//   src: "../fonts/codec-pro.regular.ttf",
//   variable: "--font-codecPro-sans",
// });
const bahjiSansArabic = localFont({
	src: "../fonts/bahij-the-sans-arabic-plain.ttf",
	variable: "--font-bahjiSansArabic-sans",
});

export const metadata: Metadata = {
	title: {
		template: "%s - Klugsys",
		default: "Klugsys | Autonomous AI Agents",
	},
	icons: {
		icon: [
			{ url: '/favicon.ico', sizes: 'any' },
			{ url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
			{ url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
		],
		apple: [
			{ url: '/apple-touch-icon.png' },
		],
		shortcut: '/favicon.ico',
	},
	description:
		"Klugsys is a leading innovator in autonomous AI agents. Discover cutting-edge AI solutions for businesses and industries, delivering intelligent automation since 2023.",
	keywords: [
		"autonomous AI agents",
		"artificial intelligence",
		"AI automation",
		"machine learning",
		"intelligent agents",
		"AI solutions",
		"business automation",
		"enterprise AI",
		"AI technology",
		"smart automation",
		"AI innovation",
	],
	openGraph: {
		title: "Klugsys | Autonomous AI Agents",
		description:
			"Leading provider of autonomous AI agents and intelligent automation solutions. Transform your business with our cutting-edge AI technology.",
		url: "https://klugsys.ai/en",
		siteName: "Klugsys AI",
		locale: "en_US",
		type: "website",
		images: [
			{
				url: "https://klugsys.ai/images/og-image.jpg",
				width: 1200,
				height: 630,
				alt: "Klugsys AI Solutions",
			},
		],
	},
	twitter: {
		card: "summary_large_image",
		title: "Klugsys | Autonomous AI Agents",
		description:
			"Transforming businesses with autonomous AI agents and intelligent automation solutions.",
		images: ["https://klugsys.ai/images/twitter-card.jpg"],
		creator: "@klugsysai",
	},
	metadataBase: new URL("https://klugsys.com"),
	alternates: {
		canonical: "https://klugsys.com/en",
	},
};

export function generateStaticParams() {
	return [{ locale: "en" }, { locale: "ar" }];
}

export default async function RootLayout({
	children,
	params,
}: {
	children: React.ReactNode;
	params: { locale: (typeof routing.locales)[number] };
}) {
	const { locale } = params;
	const messages = await getMessages({ locale });

	return (
		<html
			lang={locale}
			dir={locale === "ar" ? "rtl" : "ltr"}
			suppressHydrationWarning
		>
			<head>
				{/* Favicon */}
				<link rel="icon" href="/favicon.ico" sizes="any" />
				<link
					rel="icon"
					href="/favicon-32x32.png"
					type="image/png"
					sizes="32x32"
				/>
				<link
					rel="icon"
					href="/favicon-16x16.png"
					type="image/png"
					sizes="16x16"
				/>

				{/* Language alternates */}
				<link rel="alternate" href="https://klugsys.com/en" hrefLang="en" />
				<link rel="alternate" href="https://klugsys.com/ar" hrefLang="ar" />
				<link
					rel="alternate"
					href="https://klugsys.com/en"
					hrefLang="x-default"
				/>

				{/* Organization Schema */}
				<Script
					id="klugsys-org-ldjson"
					type="application/ld+json"
					strategy="afterInteractive"
					dangerouslySetInnerHTML={{
						__html: JSON.stringify({
							"@context": "https://schema.org",
							"@type": "Organization",
							name: "Klugsys",
							url: "https://klugsys.com/en",
							logo: "https://klugsys.com/assets/company/brand.jpeg",
							contactPoint: {
								"@type": "ContactPoint",
								telephone: "+966-920006192",
								contactType: "Customer Support",
								areaServed: "SA",
								availableLanguage: ["English", "Arabic"],
							},
							sameAs: ["https://www.linkedin.com/company/107979985/"],
							address: {
								"@type": "PostalAddress",
								streetAddress: "Aachen",
								addressLocality: "Aachen",
								addressRegion: "North Rhine-Westphalia",
								postalCode: "52062",
								addressCountry: "DE",
							},
						}),
					}}
				/>

				{/* WebSite Schema */}
				<Script
					id="klugsys-website-ldjson"
					type="application/ld+json"
					strategy="afterInteractive"
					dangerouslySetInnerHTML={{
						__html: JSON.stringify({
							"@context": "https://schema.org",
							"@type": "WebSite",
							name: "Klugsys",
							url: "https://klugsys.com/en",
							potentialAction: {
								"@type": "SearchAction",
								target:
									"https://klugsys.com/en/search?query={search_term_string}",
								"query-input": "required name=search_term_string",
							},
						}),
					}}
				/>

				{/* LocalBusiness Schema */}
				<Script
					id="klugsys-localbiz-ldjson"
					type="application/ld+json"
					strategy="afterInteractive"
					dangerouslySetInnerHTML={{
						__html: JSON.stringify({
							"@context": "https://schema.org",
							"@type": "Organization",
							name: "Klugsys",
							description:
								"Interested in what we're building? Want to collaborate, invest, or explore a future platform together?",
							image: "https://klugsys.ai/images/logo.png",
							"@id": "https://klugsys.ai",
							url: "https://klugsys.ai",
							email: "info@klugsys.com",
							address: {
								"@type": "PostalAddress",
								streetAddress: "Aachen",
								addressLocality: "Aachen",
								addressRegion: "North Rhine-Westphalia",
								postalCode: "52062",
								addressCountry: "DE",
							},
							geo: {
								"@type": "GeoCoordinates",
								latitude: 50.775346,
								longitude: 6.083887,
							},
							sameAs: ["https://www.linkedin.com/company/107979985/"],
						}),
					}}
				/>
			</head>

			<body
				className={cn(
					"antialiased",
					redHatDisplay.variable,
					bahjiSansArabic.variable,
					locale == "en" ? "font-redHatDisplay" : "font-bahjiSansArabic",
				)}
			>
				<NextTopLoader color="#A855F7" />

				<NextIntlClientProvider messages={messages}>
					{/* <ThemeProvider
						enableSystem
						disableTransitionOnChange
						defaultTheme="light"
						attribute="class"
					> */}
					<ClientProviders />
					{children}
					<Toaster richColors />
					{/* </ThemeProvider> */}
				</NextIntlClientProvider>
				{/* <ScrollToTopButton /> */}
			</body>
		</html>
	);
}
