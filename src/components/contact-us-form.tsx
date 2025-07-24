"use client";
import { getCountryCallingCode } from "react-phone-number-input";
import { INFO_EMAIL, TOLL_FREE_NUMBER } from "@/lib/constants";
import { Mail, Phone, Send, Loader2, AlertCircle } from "lucide-react";
import { EmailRequestBody } from "@/app/api/email/route";
import { Textarea } from "@/components/ui/textarea";
import axios, { AxiosError } from "axios";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { PhoneInput } from "./ui/phone-input";
import { Label } from "@/components/ui/label";
import { FormEvent, useState } from "react";
import { useTranslations } from "next-intl";
import { LangType } from "@/types/lang";
import { cn } from "@/lib/utils";
import { toast } from "sonner";
import {
	Card,
	CardTitle,
	CardHeader,
	CardContent,
	CardDescription,
} from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";

import Image from "next/image";

export default function ContactUsForm() {
	const t = useTranslations();
	const data: LangType["Homepage"]["ContactUsForm"] = t.raw(
		"Homepage.ContactUsForm",
	);
	return (
		<div className="overflow-hidden px-4 py-12 md:py-16">
			<div className="relative mx-auto max-w-7xl">
				<div className="mb-10 text-center">
					<h2 className="mb-4 bg-purple-500 bg-clip-text text-4xl font-bold text-transparent md:text-5xl">
						{data.title}
					</h2>
					<h3
						id="contact-us"
						className="mx-auto max-w-2xl text-muted-foreground"
					>
						{data.subTitle}
					</h3>
				</div>

				<div className="grid items-start gap-6 sm:gap-8 md:grid-cols-2">
					<ContactComponent />
					<Card className="rounded-xl border border-purple-100/20 bg-[#111827] shadow-lg shadow-purple-500/5 backdrop-blur-sm">
						<Image
							src="/Isometric Ai Robot Sitting on Pencil and Write Article.png"
							// alt={data.getInTouch.imageAlt}
							alt="Contact Us Image"
							width={400}
							height={300}
							className="relative m-4 h-[430px] w-full rounded-2xl object-contain"
						/>
						<CardHeader className="pb-2.5 sm:pb-3.5">
							<CardTitle className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
								{data.card2.contactInfo.title}
							</CardTitle>
							<CardDescription className="text-sm text-muted-foreground/90">
								{data.card2.contactInfo.description}
							</CardDescription>
						</CardHeader>
						<CardContent className="space-y-4">
							<div className="grid w-full gap-y-3 sm:grid-cols-1">
								<div className="hover: group flex items-start gap-4 rounded-lg p-2 transition-colors">
									<Mail className="mt-1 text-lg text-purple-500" />
									<div>
										<p className="font-medium text-white">
											{data.card2.contactInfo.email.label}
										</p>
										<a
											href={`mailto:${INFO_EMAIL}`}
											className="text-sm text-muted-foreground transition-colors hover:text-purple-600"
										>
											{INFO_EMAIL}
										</a>
									</div>
								</div>
								<div className="hover: group flex items-start gap-4 rounded-lg p-2 transition-colors">
									<Phone className="mt-1 text-lg text-purple-500" />
									<div>
										<p className="font-medium text-white">
											{data.card2.contactInfo.phone.label}
										</p>
										<a
											href={`tel:${TOLL_FREE_NUMBER}`}
											target="_blank"
											rel="noreferrer"
											className="text-sm text-muted-foreground transition-colors hover:text-purple-600"
										>
											{TOLL_FREE_NUMBER.replace(/(.{3})/g, "$1 ")}
										</a>
									</div>
								</div>
							</div>
							<div className="my-4 h-px bg-gradient-to-r from-transparent via-purple-200/30 to-transparent" />
							{/* <div className="relative">
								<div className="relative overflow-hidden rounded-3xl bg-black p-8 shadow-2xl">
									<div className="absolute inset-8 flex items-center justify-center rounded-2xl bg-black/50" />
								</div>
							</div> */}
							<div className="space-y-3">
								<CardTitle className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-lg font-semibold text-transparent">
									{data.card2.officeHours.title}
								</CardTitle>
								<CardDescription className="text-sm text-muted-foreground/90">
									{data.card2.officeHours.description}
								</CardDescription>
								<div className="space-y-2 rounded-lg p-3">
									<div className="flex justify-between text-sm">
										<span className="font-medium text-purple-700">
											{data.card2.officeHours.hours.opened.label}:
										</span>
										<span className="text-purple-600">
											{data.card2.officeHours.hours.opened.time}
										</span>
									</div>
									<div className="flex justify-between text-sm">
										<span className="font-medium text-purple-700">
											{data.card2.officeHours.hours.closed.label}:
										</span>
										{/* <span className="text-purple-600">
											{data.card2.officeHours.hours.closed.time}
										</span> */}
									</div>
								</div>
							</div>
						</CardContent>
					</Card>
				</div>
			</div>
		</div>
	);
}

export function ContactComponent({
	className,
	contact,
}: {
	className?: string;
	contact?: LangType["Navbar"]["contactForm"];
}) {
	const t = useTranslations();
	const data: LangType["Homepage"]["ContactUsForm"] = t.raw(
		"Homepage.ContactUsForm",
	);

	const [loading, setLoading] = useState(false);
	const [countryCode, setCountryCode] = useState("+966");
	const [dataConsentChecked, setDataConsentChecked] = useState(false);
	const [marketingConsentChecked, setMarketingConsentChecked] = useState(false);
	const [consentError, setConsentError] = useState(false);

	const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
		e.preventDefault();

		// Reset consent error
		setConsentError(false);

		const formData = new FormData(e.currentTarget);
		const firstName = formData.get("firstName") as string;
		const lastName = formData.get("lastName") as string;
		const email = formData.get("email") as string;
		const phoneNumber = (countryCode +
			" " +
			formData.get("phoneNumber")) as string;
		const message = formData.get("message") as string;

		// Validate required fields
		if (!firstName || !lastName || !email || !phoneNumber || !message) {
			return toast.error("Please fill all the required fields");
		}
		if (message.trim().length < 20) {
			toast.error("Please add more content to your message (minimum 20 characters)");
			return;
		}

		// Validate data consent (required)
		if (!dataConsentChecked) {
			setConsentError(true);
			toast.error("You must consent to data processing to submit this form");
			// Scroll to consent section
			document.getElementById("consent-section")?.scrollIntoView({
				behavior: "smooth",
				block: "center",
			});
			return;
		}

		const reqBody = {
			firstName,
			lastName,
			email,
			phoneNumber,
			message,
			dataConsent: true,
			marketingConsent: marketingConsentChecked,
			timestamp: new Date().toISOString(),
		};

		let success = false;

		console.table(reqBody);
		try {
			setLoading(true);
			await SendMail(reqBody);

			toast.success("Thank you for your message!", {
				description: `We'll respond to your inquiry at ${email} within one business day.`,
			});
			success = true;
		} catch (error) {
			console.error(error);
			const errData = (error as { data?: { message?: string } })?.data;
			toast.error("Message input is not less than 20 characters", {
				description: errData?.message || "Please try again later",
			});
		} finally {
			setLoading(false);
		}

		if (success) {
			(e.target as any).reset();
			setDataConsentChecked(false);
			setMarketingConsentChecked(false);
			setConsentError(false);
		}
	};

	async function SendMail(
		reqBody: EmailRequestBody & {
			dataConsent: boolean;
			marketingConsent: boolean;
			timestamp: string;
		},
	) {
		try {
			const { data } = await axios.post("/api/contact", reqBody, {
				headers: {
					"Content-Type": "application/json",
				},
				validateStatus: (status) => status >= 200 && status < 500,
			});

			if (data.error) {
				throw new Error(data.message || "Failed to send message");
			}

			return data;
		} catch (error) {
			console.error("SendMail error:", error);

			let errorMessage = "Please try again later";

			if (axios.isAxiosError(error)) {
				// Handle Axios specific error
				const axiosError = error as AxiosError;

				if (axiosError.response) {
					// The request was made and the server responded with a status code
					// that falls out of the range of 2xx
					const responseData = axiosError.response.data as { message?: string };
					errorMessage =
						responseData?.message ||
						axiosError.response.statusText ||
						"An unexpected error occurred";
				} else if (axiosError.request) {
					// The request was made but no response was received
					errorMessage =
						"No response received from server. Please check your connection.";
				} else {
					// Something happened in setting up the request that triggered an Error
					errorMessage = axiosError.message || "Error setting up the request";
				}
			} else if (error instanceof Error) {
				// Handle generic error
				errorMessage = error.message;
			}

			toast.error("Failed to send message", {
				description: errorMessage,
				action: {
					label: "Retry",
					onClick: () =>
						handleSubmit(
							new Event(
								"submit",
							) as unknown as React.FormEvent<HTMLFormElement>,
						),
				},
			});

			// Re-throw the error for any additional error handling
			throw error;
		}
	}

	return (
		<Card
			className={cn(
				"rounded-xl border border-purple-100/20 bg-[#111827] shadow-lg shadow-purple-500/5 backdrop-blur-sm",
				className,
			)}
		>
			<CardHeader
				className={cn(contact?.header?.title && "w-full text-center")}
			>
				<CardTitle className="bg-purple-900 bg-clip-text pb-4 text-transparent">
					{contact?.header?.title || data.card1.title}
				</CardTitle>
				<CardDescription className="text-muted-foreground/90">
					{contact?.header?.description || data.card1.description}
				</CardDescription>
			</CardHeader>
			<CardContent>
				<form onSubmit={handleSubmit} className="space-y-6">
					{/* First row: First Name and Last Name */}
					<div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
						<div className="space-y-2">
							<Label
								htmlFor="firstName"
								className="text-sm font-medium text-white"
							>
								{data.card1.firstName}{" "}
								<span className="text-purple-900">*</span>
							</Label>
							<Input
								id="firstName"
								name="firstName"
								placeholder={data.card1.firstNamePlaceholder}
								required
								className="bg-[#19233c] text-white/80"
							/>
						</div>
						<div className="space-y-2">
							<Label
								htmlFor="lastName"
								className="text-sm font-medium text-white"
							>
								{data.card1.lastName} <span className="text-purple-900">*</span>
							</Label>
							<Input
								id="lastName"
								name="lastName"
								placeholder={data.card1.lastNamePlaceholder}
								required
								className="bg-[#19233c] text-white/80"
							/>
						</div>
					</div>

					{/* Second row: Email and Phone */}
					<div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
						<div className="space-y-2">
							<Label htmlFor="email" className="text-sm font-medium text-white">
								{data.card1.email} <span className="text-purple-900">*</span>
							</Label>
							<Input
								id="email"
								name="email"
								type="email"
								placeholder={data.card1.emailPlaceholder}
								required
								className="bg-[#19233c] text-white/80"
							/>
						</div>
						<div className="space-y-2">
							<Label
								htmlFor="phoneNumber"
								className="text-sm font-medium text-white"
							>
								{data.card1.phone} <span className="text-purple-900">*</span>
							</Label>
							<div dir="ltr" className="font-codecPro">
								<PhoneInput
									onCountryChange={(code) => {
										if (code) {
											setCountryCode(`+${getCountryCallingCode(code)}`);
										}
									}}
									id="phoneNumber"
									name="phoneNumber"
									placeholder={data.card1.phonePlaceholder}
									required
									defaultCountry="DE"
									dir="ltr"
									className="bg-[#19233c] text-white/80"
								/>
							</div>
						</div>
					</div>

					{/* Third row: Message */}
					<div className="space-y-2">
						<Label htmlFor="message" className="text-sm font-medium text-white">
							{data.card1.message} <span className="text-purple-900">*</span>
						</Label>
						<Textarea
							id="message"
							name="message"
							placeholder={data.card1.messagePlaceholder}
							required
							className="bg-[#19233c] text-white/80"
						/>
					</div>

					{/* GDPR Consent Section */}
					<div id="consent-section" className="space-y-4 p-4">
						{/* Required Data Processing Consent */}
						<div className="space-y-3">
							<div className="flex items-start space-x-3">
								<input
									type="checkbox"
									id="dataConsent"
									checked={dataConsentChecked}
									onChange={(e) => {
										setDataConsentChecked(e.target.checked);
										if (e.target.checked) {
											setConsentError(false);
										}
									}}
									className={cn(
										"mt-1 h-4 w-4 rounded border-purple-300 text-purple-500 transition-colors focus:ring-purple-500",
										consentError && "border-pink-500 ring-pink-500",
									)}
									required
								/>
								<div className="text-sm">
									<Label
										htmlFor="dataConsent"
										className="font-medium text-white"
									>
										Data Processing Consent{" "}
										<span className="text-purple-500">*</span>
									</Label>
									<p className="mt-1 leading-relaxed text-muted-foreground/90">
										I consent to KLUGSYS UG processing my personal data (name,
										email, company details, phone number, and message) for:
									</p>
									<ul className="ml-4 mt-2 list-disc text-muted-foreground/90">
										<li>
											Responding to my inquiry and providing requested
											information
										</li>
										<li>
											Scheduling consultations and follow-up communications
										</li>
										<li>
											Providing information about relevant KLUGSYS services
										</li>
									</ul>
									<p className="mt-2 text-muted-foreground/90">
										I understand that my data will be stored securely, not
										shared with third parties, and I can withdraw this consent
										at any time by emailing{" "}
										<a
											href="mailto:info@klugsys.com"
											className="text-purple-600 transition-colors hover:text-purple-700 hover:underline"
										>
											info@klugsys.com
										</a>
										. For full details, see our{" "}
										<a
											href="/privacy-policy"
											target="_blank"
											className="text-purple-600 transition-colors hover:text-purple-700 hover:underline"
										>
											Privacy Policy
										</a>
										.
									</p>
								</div>
							</div>

							{/* Error message for consent */}
							{consentError && (
								<Alert className="border-pink-200 bg-pink-50/50 backdrop-blur-sm">
									<AlertCircle className="h-4 w-4 text-pink-600" />
									<AlertDescription className="text-pink-700">
										You must consent to data processing to submit this form.
									</AlertDescription>
								</Alert>
							)}
						</div>

						{/* Optional Marketing Consent */}
						<div className="border-t border-purple-100/20 pt-4">
							<div className="flex items-start space-x-3">
								<input
									type="checkbox"
									id="marketingConsent"
									checked={marketingConsentChecked}
									onChange={(e) => setMarketingConsentChecked(e.target.checked)}
									className="mt-1 h-4 w-4 rounded border-purple-300 text-purple-600 transition-colors focus:ring-purple-500"
								/>
								<div className="text-sm">
									<Label
										htmlFor="marketingConsent"
										className="font-medium text-white"
									>
										Marketing Communications (Optional)
									</Label>
									<p className="mt-1 text-muted-foreground/90">
										I would like to receive updates about KLUGSYS services,
										insights, whitepapers, and webinars via email. I can
										unsubscribe at any time.
									</p>
								</div>
							</div>
						</div>
					</div>

					<Button
						type="submit"
						size="lg"
						className="group relative w-full overflow-hidden rounded-lg bg-purple-500 text-white transition-all duration-300 hover:scale-[1.02] hover:shadow-lg hover:shadow-purple-500/25"
						disabled={loading}
					>
						<div className="absolute inset-0 bg-white/10 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
						{loading ? (
							<>
								<Loader2 className="mr-2 size-5 animate-spin" />
								{data.card1.sending}
							</>
						) : (
							<>
								<Send className="mr-2 size-5" />
								{data.card1.send}
							</>
						)}
					</Button>

					{/* Legal Links */}
					<div className="text-center text-xs">
						<a
							href="/privacy-policy"
							target="_blank"
							className="mx-2 text-muted-foreground/75 transition-colors hover:text-purple-600"
						>
							Privacy Policy
						</a>
						<a
							href="/terms-of-service"
							target="_blank"
							className="mx-2 text-muted-foreground/75 transition-colors hover:text-purple-600"
						>
							Terms of Service
						</a>
						<a
							href="/cookie-policy"
							target="_blank"
							className="mx-2 text-muted-foreground/75 transition-colors hover:text-purple-600"
						>
							Cookie Policy
						</a>
					</div>
				</form>
			</CardContent>
		</Card>
	);
}
