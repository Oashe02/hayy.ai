"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import {
	User,
	FileText,
	MapPin,
	Briefcase,
	Star,
	Info,
	ShieldCheck,
	Loader2,
	Send,
} from "lucide-react";

import FileUploader from "@/components/careers/FileUploader";
import { toast } from "sonner";
import { PhoneInput } from "@/components/ui/phone-input";
import { Button } from "@/components/ui/button";
import { TracingBeam } from "@/components/ui/tracing-beam";
import { BackgroundBeams } from "@/components/ui/background-beams";

const jobTitles = [
	"AI Engineer",
	"Full Stack Developer",
	"Researcher",
	"Designer",
	"Other",
];
const locations = ["Remote", "Germany", "UAE", "India", "Other"];
const skillsList = [
	"Python",
	"JavaScript",
	"AI/ML",
	"React",
	"Node.js",
	"Other",
];

interface Education {
	school: string;
	degree: string;
	year: string;
}

interface Employment {
	company: string;
	title: string;
	duration: string;
	description: string;
}

interface FormState {
	firstName: string;
	lastName: string;
	email: string;
	phone: string;
	resumeUrl: string;
	resumeSize: number;
	resumeName: string;
	coverLetter: string;
	coverLetterUrl: string;
	coverLetterSize: number;
	coverLetterName: string;
	jobTitle: string;
	location: string;
	education: Education[];
	employment: Employment[];
	skills: string[];
	reference: string;
	accommodation: boolean;
	consent: boolean;
}

const initialState: FormState = {
	firstName: "",
	lastName: "",
	email: "",
	phone: "",
	resumeUrl: "",
	resumeSize: 0,
	resumeName: "",
	coverLetter: "",
	coverLetterUrl: "",
	coverLetterSize: 0,
	coverLetterName: "",
	jobTitle: "",
	location: "",
	education: [{ school: "", degree: "", year: "" }],
	employment: [{ company: "", title: "", duration: "", description: "" }],
	skills: [],
	reference: "",
	accommodation: false,
	consent: false,
};

export default function CareersApplyPage() {
	const [form, setForm] = useState<FormState>(initialState);
	const [isSubmitting, setIsSubmitting] = useState(false);
	const router = useRouter();

	const firstNameRef = React.useRef<HTMLInputElement>(null);
	const lastNameRef = React.useRef<HTMLInputElement>(null);
	const emailRef = React.useRef<HTMLInputElement>(null);
	const phoneRef = React.useRef<HTMLInputElement>(null);
	const resumeRef = React.useRef<HTMLDivElement>(null);
	const jobTitleRef = React.useRef<HTMLSelectElement>(null);
	const locationRef = React.useRef<HTMLSelectElement>(null);
	const consentRef = React.useRef<HTMLInputElement>(null);

	// Handlers for all fields
	const handleChange = (
		e: React.ChangeEvent<
			HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
		>,
	) => {
		const target = e.target as HTMLInputElement;

		const { name, value, type, checked } = target;
		setForm((prev) => ({
			...prev,
			[name]: type === "checkbox" ? checked : value,
		}));
	};

	const handleSkillChange = (skill: string) => {
		setForm((prev) => ({
			...prev,
			skills: prev.skills.includes(skill)
				? prev.skills.filter((s) => s !== skill)
				: [...prev.skills, skill],
		}));
	};

	const handleEducationChange = (
		idx: number,
		field: keyof Education,
		value: string,
	) => {
		const updated = [...form.education];
		updated[idx][field] = value;
		setForm((prev) => ({ ...prev, education: updated }));
	};

	const handleEmploymentChange = (
		idx: number,
		field: keyof Employment,
		value: string,
	) => {
		const updated = [...form.employment];
		updated[idx][field] = value;
		setForm((prev) => ({ ...prev, employment: updated }));
	};

	const addEducation = () =>
		setForm((prev) => ({
			...prev,
			education: [...prev.education, { school: "", degree: "", year: "" }],
		}));

	const addEmployment = () =>
		setForm((prev) => ({
			...prev,
			employment: [
				...prev.employment,
				{ company: "", title: "", duration: "", description: "" },
			],
		}));

	// File upload handlers
	const handleResumeUpload = (url: string, size: number, name: string) => {
		setForm((prev) => ({
			...prev,
			resumeUrl: url,
			resumeSize: size,
			resumeName: name,
		}));
	};
	const handleResumeDelete = () => {
		setForm((prev) => ({
			...prev,
			resumeUrl: "",
			resumeSize: 0,
			resumeName: "",
		}));
	};
	const handleCoverLetterUpload = (url: string, size: number, name: string) => {
		setForm((prev) => ({
			...prev,
			coverLetterUrl: url,
			coverLetterSize: size,
			coverLetterName: name,
		}));
	};
	const handleCoverLetterDelete = () => {
		setForm((prev) => ({
			...prev,
			coverLetterUrl: "",
			coverLetterSize: 0,
			coverLetterName: "",
		}));
	};

	// Phone input handler
	const handlePhoneChange = (val: string) =>
		setForm((prev) => ({ ...prev, phone: val }));

	// Submit handler
	const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
		e.preventDefault();
		setIsSubmitting(true);

		if (!form.firstName) {
			toast.error("Please enter your first name.");
			firstNameRef.current?.focus();
			setIsSubmitting(false);
			return;
		}
		if (!form.lastName) {
			toast.error("Please enter your last name.");
			lastNameRef.current?.focus();
			setIsSubmitting(false);
			return;
		}
		if (!form.email) {
			toast.error("Please enter your email address.");
			emailRef.current?.focus();
			setIsSubmitting(false);
			return;
		}
		if (!form.phone) {
			toast.error("Please enter your phone number.");
			phoneRef.current?.focus();
			setIsSubmitting(false);
			return;
		}
		if (!form.resumeUrl) {
			toast.error("Please upload your resume (PDF, DOC, DOCX, TXT, max 5MB)");
			setTimeout(() => {
				resumeRef.current?.scrollIntoView({
					behavior: "smooth",
					block: "center",
				});
			}, 100);
			setIsSubmitting(false);
			return;
		}
		if (!form.jobTitle) {
			toast.error("Please select a job title.");
			jobTitleRef.current?.focus();
			setIsSubmitting(false);
			return;
		}
		if (!form.location) {
			toast.error("Please select a location.");
			locationRef.current?.focus();
			setIsSubmitting(false);
			return;
		}
		if (!form.consent) {
			toast.error("You must consent to data processing.");
			consentRef.current?.focus();
			setIsSubmitting(false);
			return;
		}

		toast.loading("Submitting your application...", { id: "career-submit" });

		try {
			const res = await fetch("/api/careers", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify(form),
			});
			const data = await res.json();

			if (!res.ok) throw new Error(data.error || "Submission failed");

			toast.success("Application submitted! Confirmation sent to your email.", {
				id: "career-submit",
			});
			setTimeout(() => {
				setForm(initialState);
				router.push("/careers");
			}, 1500);
		} catch (error) {
			// @ts-ignore
			toast.error(error.message || "Failed to submit application", {
				id: "career-submit",
			});
		} finally {
			setIsSubmitting(false);
		}
	};

	return (
		<div className="relative min-h-screen overflow-hidden bg-black px-2 py-8 md:py-12">
			{/* Background Beams */}
			<BackgroundBeams className="pointer-events-none z-0" />
			<div className="relative z-10 mx-auto w-full max-w-2xl sm:max-w-3xl md:max-w-4xl">
				<form
					onSubmit={handleSubmit}
					className="space-y-8 rounded-xl bg-[#111827] p-4 shadow-lg sm:p-6 md:p-10"
				>
					{/* Heading */}
					<div className="mb-6 text-center">
						<h2 className="mb-3 pb-4 text-3xl font-bold text-white sm:text-4xl md:text-5xl">
							<span className="text-purple-500">Career </span>Application
						</h2>
						<p className="mx-auto max-w-2xl text-sm text-muted-foreground sm:text-base">
							Apply for your next opportunity at KLUGSYS.
						</p>
					</div>

					{/* 1. Personal Details */}
					<div className="my-6 border-t border-purple-900/20" />
					<h3 className="mb-3 mt-6 text-lg font-semibold text-purple-300">
						Personal Details
					</h3>
					<div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
						<div>
							<label className="mb-1 block text-sm font-medium text-white">
								First Name <span className="text-purple-500">*</span>
							</label>
							<input
								ref={firstNameRef}
								name="firstName"
								value={form.firstName}
								onChange={handleChange}
								required
								placeholder="First Name"
								className="w-full rounded-xl border bg-[#19233c] p-3 text-base text-white/80 transition-shadow duration-200 placeholder:text-gray-400 hover:shadow-md hover:shadow-purple-900/10 focus:border-purple-700/40 focus:outline-none focus:ring-2 focus:ring-purple-700/40"
							/>
						</div>
						<div>
							<label className="mb-1 block text-sm font-medium text-white">
								Last Name <span className="text-purple-500">*</span>
							</label>
							<input
								ref={lastNameRef}
								name="lastName"
								value={form.lastName}
								onChange={handleChange}
								required
								placeholder="Last Name"
								className="w-full rounded-xl border bg-[#19233c] p-3 text-base text-white/80 transition-shadow duration-200 placeholder:text-gray-400 hover:shadow-md hover:shadow-purple-900/10 focus:border-purple-700/40 focus:outline-none focus:ring-2 focus:ring-purple-700/40"
							/>
						</div>
						<div>
							<label className="mb-1 block text-sm font-medium text-white">
								Email Address <span className="text-purple-500">*</span>
							</label>
							<input
								ref={emailRef}
								name="email"
								value={form.email}
								onChange={handleChange}
								required
								type="email"
								placeholder="Email Address"
								className="w-full rounded-xl border bg-[#19233c] p-3 text-base text-white/80 transition-shadow duration-200 placeholder:text-gray-400 hover:shadow-md hover:shadow-purple-900/10 focus:border-purple-700/40 focus:outline-none focus:ring-2 focus:ring-purple-700/40"
							/>
						</div>
						<div>
							<label className="mb-1 block text-sm font-medium text-white">
								Phone Number <span className="text-purple-500">*</span>
							</label>
							<div ref={phoneRef}>
								<PhoneInput
									name="phone"
									value={form.phone}
									onChange={handlePhoneChange}
									required
									placeholder="Phone Number with Country Code"
									defaultCountry="DE"
									dir="ltr"
									className="w-full rounded-xl border bg-[#19233c] p-3 font-codecPro text-base text-white/80 transition-shadow duration-200 placeholder:text-gray-400 hover:shadow-md hover:shadow-purple-900/10 focus:border-purple-700/40 focus:outline-none focus:ring-2 focus:ring-purple-700/40"
								/>
							</div>
						</div>
					</div>

					{/* 2. Resume / CV */}
					<div className="my-6 border-t border-purple-900/20" />
					<h3 className="mb-3 mt-6 text-lg font-semibold text-purple-300">
						Resume / CV
					</h3>
					<div ref={resumeRef}>
						<FileUploader
							label="Upload Resume"
							accept=".pdf,.doc,.docx,.txt"
							// @ts-ignore
							uploadedFiles={
								form.resumeUrl
									? [{ url: form.resumeUrl, name: form.resumeName }]
									: []
							}
							onFileUpload={handleResumeUpload}
							onFileDelete={handleResumeDelete}
							maxSizeMB={5}
						/>
						{/* <div className="mt-2">
							<a
								href="https://www.linkedin.com/login/"
								target="_blank"
								rel="noopener noreferrer"
								className="text-sm text-purple-300 underline hover:text-purple-200"
							>
								Or Apply via LinkedIn
							</a>
						</div> */}
					</div>

					{/* 3. Cover Letter (Optional) */}
					<div className="my-6 border-t border-purple-900/20" />
					<h3 className="mb-3 mt-6 text-lg font-semibold text-purple-300">
						Cover Letter (Optional)
					</h3>
					<div>
						<label className="mb-2 block text-sm font-medium text-white">
							Cover Letter (Optional)
						</label>
						<textarea
							name="coverLetter"
							value={form.coverLetter}
							onChange={handleChange}
							placeholder="Write a brief introduction..."
							className="min-h-[100px] w-full rounded-xl border bg-[#19233c] p-3 text-base text-white/80 transition-shadow duration-200 placeholder:text-gray-400 hover:shadow-md hover:shadow-purple-900/10 focus:border-purple-700/40 focus:outline-none focus:ring-2 focus:ring-purple-700/40"
						/>
						<FileUploader
							label="Upload Cover Letter"
							accept=".pdf,.doc,.docx,.txt"
							// @ts-ignore
							uploadedFiles={
								form.coverLetterUrl
									? [{ url: form.coverLetterUrl, name: form.coverLetterName }]
									: []
							}
							onFileUpload={handleCoverLetterUpload}
							onFileDelete={handleCoverLetterDelete}
							maxSizeMB={5}
						/>
					</div>

					{/* 4. Location & Position */}
					<div className="my-6 border-t border-purple-900/20" />
					<h3 className="mb-3 mt-6 text-lg font-semibold text-purple-300">
						Location & Position
					</h3>
					<div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
						<div>
							<label className="mb-1 block text-sm font-medium text-white">
								Job Title / Department
								<span className="text-purple-500"> *</span>
							</label>
							<select
								name="jobTitle"
								value={form.jobTitle}
								onChange={handleChange}
								required
								className="w-full rounded-xl border bg-[#19233c] p-3 text-base text-white/80 transition-shadow duration-200 hover:shadow-md hover:shadow-purple-900/10 focus:border-purple-700/40 focus:outline-none focus:ring-2 focus:ring-purple-700/40"
								ref={jobTitleRef}
							>
								<option value="">Select Job Title / Department</option>
								{jobTitles.map((title) => (
									<option key={title} value={title}>
										{title}
									</option>
								))}
							</select>
						</div>
						<div>
							<label className="mb-1 block text-sm font-medium text-white">
								Preferred Location<span className="text-purple-500"> *</span>
							</label>
							<select
								name="location"
								value={form.location}
								onChange={handleChange}
								required
								className="w-full rounded-xl border bg-[#19233c] p-3 text-base text-white/80 transition-shadow duration-200 hover:shadow-md hover:shadow-purple-900/10 focus:border-purple-700/40 focus:outline-none focus:ring-2 focus:ring-purple-700/40"
								ref={locationRef}
							>
								<option value="">Preferred Location</option>
								{locations.map((loc) => (
									<option key={loc} value={loc}>
										{loc}
									</option>
								))}
							</select>
						</div>
					</div>

					{/* 5. Relevant Experience */}
					<div className="my-6 border-t border-purple-900/20" />
					<h3 className="mb-3 mt-6 text-lg font-semibold text-purple-300">
						Relevant Experience
					</h3>
					<div>
						<label className="mb-2 block text-sm font-medium text-white">
							Education
						</label>
						{form.education.map((edu, idx) => (
							<div key={idx} className="mb-2 flex flex-col gap-4 md:flex-row">
								<input
									placeholder="School"
									value={edu.school}
									onChange={(e) =>
										handleEducationChange(idx, "school", e.target.value)
									}
									className="w-full rounded-xl border bg-[#19233c] p-3 text-base text-white/80 transition-shadow duration-200 placeholder:text-gray-400 hover:shadow-md hover:shadow-purple-900/10 focus:border-purple-700/40 focus:outline-none focus:ring-2 focus:ring-purple-700/40"
								/>
								<input
									placeholder="Degree"
									value={edu.degree}
									onChange={(e) =>
										handleEducationChange(idx, "degree", e.target.value)
									}
									className="w-full rounded-xl border bg-[#19233c] p-3 text-base text-white/80 transition-shadow duration-200 placeholder:text-gray-400 hover:shadow-md hover:shadow-purple-900/10 focus:border-purple-700/40 focus:outline-none focus:ring-2 focus:ring-purple-700/40"
								/>
								<input
									placeholder="Year"
									value={edu.year}
									onChange={(e) =>
										handleEducationChange(idx, "year", e.target.value)
									}
									className="w-24 w-full rounded-xl border bg-[#19233c] p-3 text-base text-white/80 transition-shadow duration-200 placeholder:text-gray-400 hover:shadow-md hover:shadow-purple-900/10 focus:border-purple-700/40 focus:outline-none focus:ring-2 focus:ring-purple-700/40"
								/>
							</div>
						))}
						<button
							type="button"
							onClick={addEducation}
							className="mt-1 text-sm text-purple-300 underline hover:text-purple-200"
						>
							+ Add Education
						</button>
					</div>
					<div>
						<label className="mb-2 block text-sm font-medium text-white">
							Past Employment
						</label>
						{form.employment.map((emp, idx) => (
							<div key={idx} className="mb-2 flex flex-col gap-4 md:flex-row">
								<input
									placeholder="Company"
									value={emp.company}
									onChange={(e) =>
										handleEmploymentChange(idx, "company", e.target.value)
									}
									className="w-full rounded-xl border bg-[#19233c] p-3 text-base text-white/80 transition-shadow duration-200 placeholder:text-gray-400 hover:shadow-md hover:shadow-purple-900/10 focus:border-purple-700/40 focus:outline-none focus:ring-2 focus:ring-purple-700/40"
								/>
								<input
									placeholder="Title"
									value={emp.title}
									onChange={(e) =>
										handleEmploymentChange(idx, "title", e.target.value)
									}
									className="w-full rounded-xl border bg-[#19233c] p-3 text-base text-white/80 transition-shadow duration-200 placeholder:text-gray-400 hover:shadow-md hover:shadow-purple-900/10 focus:border-purple-700/40 focus:outline-none focus:ring-2 focus:ring-purple-700/40"
								/>
								<input
									placeholder="Duration"
									value={emp.duration}
									onChange={(e) =>
										handleEmploymentChange(idx, "duration", e.target.value)
									}
									className="w-24 w-full rounded-xl border bg-[#19233c] p-3 text-base text-white/80 transition-shadow duration-200 placeholder:text-gray-400 hover:shadow-md hover:shadow-purple-900/10 focus:border-purple-700/40 focus:outline-none focus:ring-2 focus:ring-purple-700/40"
								/>
								<input
									placeholder="Description"
									value={emp.description}
									onChange={(e) =>
										handleEmploymentChange(idx, "description", e.target.value)
									}
									className="w-full rounded-xl border bg-[#19233c] p-3 text-base text-white/80 transition-shadow duration-200 placeholder:text-gray-400 hover:shadow-md hover:shadow-purple-900/10 focus:border-purple-700/40 focus:outline-none focus:ring-2 focus:ring-purple-700/40"
								/>
							</div>
						))}
						<button
							type="button"
							onClick={addEmployment}
							className="mt-1 text-sm text-purple-300 underline hover:text-purple-200"
						>
							+ Add Employment
						</button>
					</div>
					<div>
						<label className="mb-2 block text-sm font-medium text-white">
							Skills & Qualifications
						</label>
						<div className="mt-2 flex flex-wrap gap-4">
							{skillsList.map((skill) => (
								<label
									key={skill}
									className="flex cursor-pointer select-none items-center gap-2 rounded-full px-3 py-1 text-purple-100"
								>
									<input
										type="checkbox"
										checked={form.skills.includes(skill)}
										onChange={() => handleSkillChange(skill)}
										className="accent-purple-700"
									/>
									<span>{skill}</span>
								</label>
							))}
						</div>
					</div>

					{/* 6. Optional Fields */}
					<div className="my-6 border-t border-purple-900/20" />
					<h3 className="mb-3 mt-6 text-lg font-semibold text-purple-300">
						Optional Fields
					</h3>
					<div>
						<label className="mb-2 block text-sm font-medium text-white">
							Reference or Referral (optional)
						</label>
						<input
							name="reference"
							value={form.reference}
							onChange={handleChange}
							placeholder="Reference or Referral"
							className="w-full rounded-xl border bg-[#19233c] p-3 text-base text-white/80 transition-shadow duration-200 placeholder:text-gray-400 hover:shadow-md hover:shadow-purple-900/10 focus:border-purple-700/40 focus:outline-none focus:ring-2 focus:ring-purple-700/40"
						/>
						<label className="mt-3 flex items-center gap-3 text-purple-100">
							<input
								name="accommodation"
								type="checkbox"
								checked={form.accommodation}
								onChange={handleChange}
								className="accent-purple-700"
							/>
							Request accommodation for disability or special needs
						</label>
					</div>

					{/* 7. Privacy & Consent */}
					<div className="my-6 border-t border-purple-900/20" />
					<h3 className="mb-3 mt-6 text-lg font-semibold text-purple-300">
						Privacy & Consent
					</h3>
					<div>
						<label className="flex items-center gap-3 text-purple-100">
							<input
								name="consent"
								type="checkbox"
								checked={form.consent}
								onChange={handleChange}
								required
								className="accent-purple-700"
							/>
							I consent to the processing of my personal data for recruitment
							purposes.
						</label>
					</div>

					{/* Submit */}
					<div className="flex justify-center">
						<Button
							type="submit"
							size="lg"
							className="group relative flex w-full items-center justify-center overflow-hidden rounded-lg bg-purple-500 text-white transition-all duration-300 hover:scale-[1.02] hover:shadow-lg hover:shadow-purple-500/25"
							disabled={isSubmitting}
						>
							<div className="absolute inset-0 bg-white/10 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
							{isSubmitting ? (
								<>
									<Loader2 className="mr-2 size-5 animate-spin" />
									Submitting Application...
								</>
							) : (
								<>
									<Send className="mr-2 size-5" />
									Submit Application
								</>
							)}
						</Button>
					</div>
				</form>
			</div>
		</div>
	);
}
