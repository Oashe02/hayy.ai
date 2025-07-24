"use client";

import {
	MapPin,
	Mail,
	Phone,
	Clock,
	ChevronRight,
	User,
	Building,
	ArrowRight,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";
import Image from "next/image";
import { useState } from "react";
import { useTranslations } from "next-intl";
import ContactUsForm from "@/components/contact-us-form";
import { motion } from "framer-motion";

export default function ContactKlugsysPage() {
	const [formData, setFormData] = useState({
		fullName: "",
		businessEmail: "",
		phone: "",
		companyName: "",
		industry: "",
		projectDescription: "",
	});

	const t = useTranslations();
	const data = t.raw("ContactKlugsys");

	const handleSubmit = (e) => {
		e.preventDefault();
		console.log("Form submitted:", formData);
	};

	const handleChange = (field, value) => {
		setFormData((prev) => ({ ...prev, [field]: value }));
	};

	return (
		<div className="min-h-screen" dir={t("locale") === "ar" ? "rtl" : "ltr"}>
			{/* Header Section */}
			<motion.section
				initial={{ opacity: 0, y: 40 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.8, type: "spring", bounce: 0.4 }}
				className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-[#040711] px-2"
			>
				{/* Grid background */}
				<div className="absolute inset-0 bg-[#040711] [background-image:linear-gradient(to_right,#3a2a5d_1px,transparent_1px),linear-gradient(to_bottom,#3a2a5d_1px,transparent_1px)] [background-size:40px_40px]" />
				{/* Radial gradient overlay */}
				<div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-[#040711] [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)]"></div>

				{/* Two-column layout */}
				<div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col items-center justify-center gap-8 px-6 md:flex-row md:items-center md:justify-between md:gap-20">
					{/* Left: Content */}
					<div className="flex flex-1 flex-col items-center text-center md:items-start md:text-left">
						<motion.h1
							className="mb-8 mt-8 text-4xl font-bold text-white drop-shadow-lg sm:text-6xl lg:text-7xl"
							initial={{ opacity: 0, scale: 0.8, y: 40 }}
							animate={{ opacity: 1, scale: 1.08, y: 0 }}
							transition={{ duration: 0.8, type: "spring", bounce: 0.4 }}
						>
							{data.header.title}
						</motion.h1>
						<motion.div
							className="flex w-full flex-col items-center justify-center pt-2 md:items-start"
							style={{ maxWidth: 700 }}
							initial={{ opacity: 0, y: 40 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ duration: 0.8, delay: 0.3 }}
						>
							<h2 className="mb-4 text-2xl font-bold text-white sm:text-3xl lg:text-4xl">
								{data.content.heading}
							</h2>
							<p className="mb-8 text-lg text-gray-200 sm:text-xl lg:text-2xl">
								{data.content.paragraph}
							</p>
						</motion.div>
					</div>

					<motion.div
						className="flex-shrink-0"
						initial={{ opacity: 0, y: 40 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.8, delay: 0.2 }}
					>
						<div className="relative mx-auto h-[300px] w-[90vw] max-w-[400px] sm:h-[450px] sm:w-[400px] md:h-[600px] md:w-[600px] xl:h-[650px] xl:w-[650px]">
							<Image
								src="/contact_us1.png"
								alt={data.content.imageAlt}
								fill
								className="object-contain"
								priority
							/>
						</div>
					</motion.div>
				</div>
			</motion.section>

			{/* Contact Info Section */}
			<section className="relative flex min-h-screen items-center justify-center bg-[#040711] px-4 py-20">
				{/* Grid background */}
				<div className="absolute inset-0 bg-[#040711] [background-image:linear-gradient(to_right,#3a2a5d_1px,transparent_1px),linear-gradient(to_bottom,#3a2a5d_1px,transparent_1px)] [background-size:40px_40px]" />
				{/* Radial gradient overlay */}
				<div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-[#040711] [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)]"></div>

				<div className="relative z-10 mx-auto w-full max-w-7xl">
					<div className="mb-20 text-center">
						<motion.div
							className="mb-8 flex items-center justify-center gap-3"
							initial={{ opacity: 0, y: 20 }}
							whileInView={{ opacity: 1, y: 0 }}
							transition={{ duration: 0.6 }}
						>
							<div className="h-1 w-12 rounded-full bg-gradient-to-r from-purple-400 to-pink-400"></div>
							<span className="text-lg font-semibold uppercase tracking-widest text-purple-300">
								{data.contactInfo.subtitle}
							</span>
							<div className="h-1 w-12 rounded-full bg-purple-500"></div>
						</motion.div>
						<motion.h2
							className="text-5xl font-bold text-white md:text-6xl lg:text-7xl"
							initial={{ opacity: 0, y: 20 }}
							whileInView={{ opacity: 1, y: 0 }}
							transition={{ duration: 0.6, delay: 0.2 }}
						>
							{data.contactInfo.title}
						</motion.h2>
					</div>

					<div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
						<motion.div
							initial={{ opacity: 0, y: 40 }}
							whileInView={{ opacity: 1, y: 0 }}
							transition={{ duration: 0.6, delay: 0.1 }}
						>
							<Card className="group relative mt-12 overflow-hidden border border-gray-700/50 bg-[#111827] shadow-2xl transition-all duration-700 hover:-translate-y-4 hover:border-purple-500/50 hover:shadow-purple-500/30">
								<div className="absolute inset-0 bg-gradient-to-br from-purple-600/10 to-pink-600/10 opacity-0 transition-opacity duration-700 group-hover:opacity-100"></div>
								<CardContent className="relative p-10 text-center">
									<div className="mb-8 flex justify-center">
										<div className="flex h-24 w-24 items-center justify-center rounded-full bg-[#B82DAE] shadow-lg transition-all duration-500 group-hover:rotate-12 group-hover:scale-110 group-hover:shadow-purple-500/50">
											<MapPin className="h-12 w-12 text-white" />
										</div>
									</div>
									<h3 className="mb-6 text-2xl font-bold text-white transition-colors duration-300 group-hover:text-purple-300">
										{data.contactInfo.cards.location.title}
									</h3>
									<p className="leading-relaxed text-gray-400 transition-colors duration-300 group-hover:text-gray-300">
										{data.contactInfo.cards.location.description}
									</p>
								</CardContent>
							</Card>
						</motion.div>

						<motion.div
							initial={{ opacity: 0, y: 40 }}
							whileInView={{ opacity: 1, y: 0 }}
							transition={{ duration: 0.6, delay: 0.2 }}
						>
							<Card className="group relative mb-4 overflow-hidden border border-gray-700/50 bg-[#111827] shadow-2xl transition-all duration-700 hover:-translate-y-4 hover:border-purple-500/50 hover:shadow-purple-500/30">
								<div className="absolute inset-0 bg-gradient-to-br from-purple-600/10 to-pink-600/10 opacity-0 transition-opacity duration-700 group-hover:opacity-100"></div>
								<CardContent className="relative p-10 text-center">
									<div className="mb-8 flex justify-center">
										<div className="flex h-24 w-24 items-center justify-center rounded-full bg-[#B82DAE] shadow-lg transition-all duration-500 group-hover:rotate-12 group-hover:scale-110 group-hover:shadow-purple-500/50">
											<Mail className="h-12 w-12 text-white" />
										</div>
									</div>
									<h3 className="mb-6 text-2xl font-bold text-white transition-colors duration-300 group-hover:text-purple-300">
										{data.contactInfo.cards.email.title}
									</h3>
									<p className="text-gray-400 transition-colors duration-300 group-hover:text-gray-300">
										{data.contactInfo.cards.email.description}
									</p>
								</CardContent>
							</Card>
						</motion.div>

						<motion.div
							initial={{ opacity: 0, y: 40 }}
							whileInView={{ opacity: 1, y: 0 }}
							transition={{ duration: 0.6, delay: 0.3 }}
						>
							<Card className="group relative mb-4 overflow-hidden border border-gray-700/50 bg-[#111827] shadow-2xl transition-all duration-700 hover:-translate-y-4 hover:border-purple-500/50 hover:shadow-purple-500/30">
								<div className="absolute inset-0 bg-gradient-to-br from-purple-600/10 to-pink-600/10 opacity-0 transition-opacity duration-700 group-hover:opacity-100"></div>
								<CardContent className="relative p-10 text-center">
									<div className="mb-8 flex justify-center">
										<div className="flex h-24 w-24 items-center justify-center rounded-full bg-[#B82DAE] shadow-lg transition-all duration-500 group-hover:rotate-12 group-hover:scale-110 group-hover:shadow-purple-500/50">
											<Phone className="h-12 w-12 text-white" />
										</div>
									</div>
									<h3 className="mb-6 text-2xl font-bold text-white transition-colors duration-300 group-hover:text-purple-300">
										{data.contactInfo.cards.phone.title}
									</h3>
									<p className="text-gray-400 transition-colors duration-300 group-hover:text-gray-300">
										{data.contactInfo.cards.phone.description}
									</p>
								</CardContent>
							</Card>
						</motion.div>

						<motion.div
							initial={{ opacity: 0, y: 40 }}
							whileInView={{ opacity: 1, y: 0 }}
							transition={{ duration: 0.6, delay: 0.4 }}
						>
							<Card className="group relative mt-12 overflow-hidden border border-gray-700/50 bg-[#111827] shadow-2xl transition-all duration-700 hover:-translate-y-4 hover:border-purple-500/50 hover:shadow-purple-500/30">
								<div className="absolute inset-0 bg-gradient-to-br from-purple-600/10 to-pink-600/10 opacity-0 transition-opacity duration-700 group-hover:opacity-100"></div>
								<CardContent className="relative p-10 text-center">
									<div className="mb-8 flex justify-center">
										<div className="flex h-24 w-24 items-center justify-center rounded-full bg-[#B82DAE] shadow-lg transition-all duration-500 group-hover:rotate-12 group-hover:scale-110 group-hover:shadow-purple-500/50">
											<Clock className="h-12 w-12 text-white" />
										</div>
									</div>
									<h3 className="mb-6 text-2xl font-bold text-white transition-colors duration-300 group-hover:text-purple-300">
										{data.contactInfo.cards.hours.title}
									</h3>
									<p className="text-gray-400 transition-colors duration-300 group-hover:text-gray-300">
										{data.contactInfo.cards.hours.description}
									</p>
								</CardContent>
							</Card>
						</motion.div>
					</div>
				</div>
			</section>

			{/* Get in Touch Section */}
			<section className="relative min-h-screen bg-[#040711] px-4 py-20">
				{/* Grid background */}
				<div className="absolute inset-0 bg-[#040711] [background-image:linear-gradient(to_right,#3a2a5d_1px,transparent_1px),linear-gradient(to_bottom,#3a2a5d_1px,transparent_1px)] [background-size:40px_40px]" />
				{/* Radial gradient overlay */}
				<div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-[#040711] [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)]"></div>

				<div className="relative z-10 mx-auto max-w-7xl">
					<div className="space-y-8">
						<ContactUsForm />
					</div>
				</div>
			</section>
		</div>
	);
}
