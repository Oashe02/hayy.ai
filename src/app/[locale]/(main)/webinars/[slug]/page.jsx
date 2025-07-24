// "use client";

// import { useState } from "react";
// import { motion } from "framer-motion";
// import {
//   Calendar,
//   Clock,
//   Users,
//   ArrowLeft,
//   Sparkles,
//   Brain,
//   Zap,
//   CheckCircle,
//   User,
//   Building2,
//   Mail,
//   MessageSquare,
// } from "lucide-react";
// import Link from "next/link";
// import { webinarsData } from "@/app/[locale]/data/webinars-data";
// import ContactSection from "@/components/homepage/contact-section";

// export default function WebinarDetailPage({ params }) {
//   const [formData, setFormData] = useState({
//     firstName: "",
//     lastName: "",
//     companyName: "",
//     businessEmail: "",
//     useCase: "",
//   });

//   const webinar = webinarsData.find((w) => w.slug === params.slug);

//   if (!webinar) {
//     return (
//       <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#040711]">
//         <div className="text-center">
//           <h1 className="mb-4 text-3xl font-bold text-white">
//             Webinar Not Found
//           </h1>
//           <Link
//             href="/webinar"
//             className="text-purple-400 hover:text-purple-300"
//           >
//             Back to Webinars
//           </Link>
//         </div>
//       </div>
//     );
//   }

//   const getStatusBadge = (status) => {
//     const badges = {
//       upcoming: {
//         text: "Upcoming",
//         color: "bg-gradient-to-r from-blue-500 to-purple-600 text-white",
//       },
//       live: {
//         text: "Live Now",
//         color:
//           "bg-gradient-to-r from-red-500 to-pink-600 text-white animate-pulse",
//       },
//       completed: {
//         text: "Recording Available",
//         color: "bg-gradient-to-r from-green-500 to-emerald-600 text-white",
//       },
//     };
//     return badges[status] || badges.upcoming;
//   };

//   const badge = getStatusBadge(webinar.status);

//   const handleInputChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     console.log("Form submitted:", formData);
//     // Handle form submission
//   };

//   return (
//     <div className="relative min-h-screen overflow-hidden bg-[#040711]">
//       {/* Glowing Circle Gradient Overlay */}
//       <div className="pointer-events-none absolute inset-0 z-0 flex items-center justify-center">
//         <div className="relative h-[900px] w-[900px]">
//           <img
//             src="/assets/home/circle-gradient.png"
//             alt="Circle Gradient"
//             className="h-full w-full object-contain opacity-60 blur-2xl"
//           />
//         </div>
//       </div>

//       {/* Header */}
//       <div className="relative z-10 border-b border-gray-700/50 bg-gradient-to-r from-gray-900/90 to-gray-900/50">
//         <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
//           <Link
//             href="/webinar"
//             className="mb-8 inline-flex items-center text-purple-400 transition-colors hover:text-purple-300"
//           >
//             <ArrowLeft className="mr-2 h-5 w-5" />
//             Back to AI Webinars
//           </Link>

//           <div className="mb-6 flex items-center gap-4">
//             <span
//               className={`rounded-full px-4 py-2 text-sm font-bold backdrop-blur-md ${badge.color} border border-gray-500/30`}
//             >
//               {badge.text}
//             </span>
//             {webinar.featured && (
//               <span className="rounded-full border border-orange-300/20 bg-gradient-to-r from-orange-500/90 to-yellow-500/90 px-4 py-2 text-sm font-bold text-white backdrop-blur-md">
//                 ⭐ Featured
//               </span>
//             )}
//             <div className="flex items-center gap-2 text-purple-300">
//               <Sparkles className="h-4 w-4" />
//               <span className="text-sm font-medium">AI-Powered Learning</span>
//             </div>
//           </div>

//           <h1 className="mb-6 bg-gradient-to-r from-[#b5a4b5] to-[#c456f3] bg-clip-text text-4xl font-bold leading-tight text-transparent md:text-6xl">
//             {webinar.title}
//           </h1>

//           <p className="mb-8 max-w-4xl text-xl leading-relaxed text-gray-300 md:text-2xl">
//             {webinar.subtitle}
//           </p>

//           <div className="flex flex-wrap items-center gap-8 text-gray-300">
//             <div className="flex items-center gap-3">
//               <Calendar className="h-6 w-6 text-[#c456f3]" />
//               <span className="text-lg">
//                 {webinar.date} at {webinar.time}
//               </span>
//             </div>
//             <div className="flex items-center gap-3">
//               <Clock className="h-6 w-6 text-[#c456f3]" />
//               <span className="text-lg">{webinar.duration}</span>
//             </div>
//             <div className="flex items-center gap-3">
//               <Users className="h-6 w-6 text-[#c456f3]" />
//               <span className="text-lg">
//                 {webinar.speakers.length} Expert Speaker
//                 {webinar.speakers.length > 1 ? "s" : ""}
//               </span>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Main Content */}
//       <div className="relative z-10 mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
//         <div className="grid grid-cols-1 gap-12 lg:grid-cols-3">
//           {/* Main Content */}
//           <div className="space-y-12 lg:col-span-2">
//             {/* Hero Image */}
//             <motion.div
//               initial={{ opacity: 0, scale: 0.95 }}
//               whileInView={{ opacity: 1, scale: 1 }}
//               transition={{ duration: 0.6 }}
//               viewport={{ once: true }}
//               className="relative"
//             >
//               <div className="absolute inset-0 rounded-3xl bg-gradient-to-t from-purple-600/20 via-transparent to-transparent" />
//               <img
//                 src={webinar.image}
//                 alt={webinar.title}
//                 className="h-96 w-full rounded-3xl object-cover shadow-2xl"
//               />
//               <div className="absolute left-6 top-6">
//                 <div className="flex items-center gap-2 rounded-full bg-black/50 px-4 py-2 backdrop-blur-md">
//                   <Brain className="h-5 w-5 text-purple-400" />
//                   <span className="font-semibold text-white">
//                     AI Innovation
//                   </span>
//                 </div>
//               </div>
//             </motion.div>

//             {/* About Section */}
//             <motion.div
//               initial={{ opacity: 0, y: 30 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.6 }}
//               viewport={{ once: true }}
//               className="rounded-2xl border border-gray-700/50 bg-gradient-to-br from-gray-900/80 to-gray-800/40 p-8 backdrop-blur-sm"
//             >
//               <div className="mb-6 flex items-center gap-3">
//                 <Zap className="h-6 w-6 text-[#c456f3]" />
//                 <h2 className="text-2xl font-bold text-white">
//                   About This AI Webinar
//                 </h2>
//               </div>
//               <p className="text-lg leading-relaxed text-gray-300">
//                 {webinar.description}
//               </p>
//             </motion.div>

//             {/* Learning Outcomes */}
//             <motion.div
//               initial={{ opacity: 0, y: 30 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.6, delay: 0.2 }}
//               viewport={{ once: true }}
//               className="rounded-2xl border border-gray-700/50 bg-gradient-to-br from-gray-900/80 to-gray-800/40 p-8 backdrop-blur-sm"
//             >
//               <div className="mb-6 flex items-center gap-3">
//                 <Brain className="h-6 w-6 text-[#c456f3]" />
//                 <h2 className="text-2xl font-bold text-white">
//                   What You&#39;ll Learn
//                 </h2>
//               </div>
//               <ul className="space-y-4">
//                 {webinar.learningOutcomes.map((outcome, index) => (
//                   <motion.li
//                     key={index}
//                     initial={{ opacity: 0, x: -20 }}
//                     whileInView={{ opacity: 1, x: 0 }}
//                     transition={{ duration: 0.5, delay: index * 0.1 }}
//                     viewport={{ once: true }}
//                     className="flex items-start gap-4"
//                   >
//                     <CheckCircle className="mt-1 h-6 w-6 flex-shrink-0 text-[#c456f3]" />
//                     <span className="leading-relaxed text-gray-300">
//                       {outcome}
//                     </span>
//                   </motion.li>
//                 ))}
//               </ul>
//             </motion.div>

//             {/* Key Topics */}
//             <motion.div
//               initial={{ opacity: 0, y: 30 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.6, delay: 0.4 }}
//               viewport={{ once: true }}
//               className="rounded-2xl border border-gray-700/50 bg-gradient-to-br from-gray-900/80 to-gray-800/40 p-8 backdrop-blur-sm"
//             >
//               <div className="mb-6 flex items-center gap-3">
//                 <Sparkles className="h-6 w-6 text-[#c456f3]" />
//                 <h2 className="text-2xl font-bold text-white">
//                   Key Topics Covered
//                 </h2>
//               </div>
//               <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
//                 {webinar.topics.map((topic, index) => (
//                   <motion.div
//                     key={index}
//                     initial={{ opacity: 0, scale: 0.9 }}
//                     whileInView={{ opacity: 1, scale: 1 }}
//                     transition={{ duration: 0.5, delay: index * 0.1 }}
//                     viewport={{ once: true }}
//                     className="rounded-xl border border-purple-500/30 bg-gradient-to-r from-purple-600/20 to-blue-600/20 p-4"
//                   >
//                     <span className="font-medium text-white">{topic}</span>
//                   </motion.div>
//                 ))}
//               </div>
//             </motion.div>
//           </div>

//           {/* Sidebar */}
//           <div className="space-y-8">
//             {/* Registration Card */}
//             <motion.div
//               initial={{ opacity: 0, x: 30 }}
//               whileInView={{ opacity: 1, x: 0 }}
//               transition={{ duration: 0.6 }}
//               viewport={{ once: true }}
//               className="sticky top-8 rounded-3xl border border-purple-500/30 bg-gradient-to-br from-slate-800/80 to-purple-900/40 p-8 backdrop-blur-sm"
//             >
//               <div className="mb-8 text-center">
//                 <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-r from-purple-600 to-blue-600">
//                   <Brain className="h-8 w-8 text-white" />
//                 </div>
//                 <h3 className="mb-2 text-2xl font-bold text-white">
//                   Book a 30-minute demo
//                 </h3>
//                 <p className="text-slate-300">
//                   Explore how our agentic AI can automate your workflows and
//                   boost profitability.
//                 </p>
//               </div>

//               {/* Benefits List */}
//               <div className="mb-8 space-y-3">
//                 {[
//                   "Get answers to all your questions",
//                   "Discuss pricing & project roadmap",
//                   "See how AI Agents work in real time",
//                   "Learn AgentFlow manages all your agentic workflows",
//                   "Uncover the best AI use cases for your business",
//                 ].map((benefit, index) => (
//                   <div key={index} className="flex items-center gap-3">
//                     <CheckCircle className="h-5 w-5 flex-shrink-0 text-green-400" />
//                     <span className="text-sm text-slate-300">{benefit}</span>
//                   </div>
//                 ))}
//               </div>

//               {/* Demo Form */}
//               <form onSubmit={handleSubmit} className="space-y-4">
//                 <div className="grid grid-cols-2 gap-3">
//                   <div className="relative">
//                     <User className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 transform text-slate-400" />
//                     <input
//                       type="text"
//                       name="firstName"
//                       placeholder="First name *"
//                       value={formData.firstName}
//                       onChange={handleInputChange}
//                       className="w-full rounded-xl border border-slate-600 bg-slate-900/50 py-3 pl-10 pr-4 text-white placeholder-slate-400 transition-all focus:border-transparent focus:ring-2 focus:ring-purple-500"
//                       required
//                     />
//                   </div>
//                   <div className="relative">
//                     <User className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 transform text-slate-400" />
//                     <input
//                       type="text"
//                       name="lastName"
//                       placeholder="Last name *"
//                       value={formData.lastName}
//                       onChange={handleInputChange}
//                       className="w-full rounded-xl border border-slate-600 bg-slate-900/50 py-3 pl-10 pr-4 text-white placeholder-slate-400 transition-all focus:border-transparent focus:ring-2 focus:ring-purple-500"
//                       required
//                     />
//                   </div>
//                 </div>

//                 <div className="relative">
//                   <Building2 className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 transform text-slate-400" />
//                   <input
//                     type="text"
//                     name="companyName"
//                     placeholder="Company Name *"
//                     value={formData.companyName}
//                     onChange={handleInputChange}
//                     className="w-full rounded-xl border border-slate-600 bg-slate-900/50 py-3 pl-10 pr-4 text-white placeholder-slate-400 transition-all focus:border-transparent focus:ring-2 focus:ring-purple-500"
//                     required
//                   />
//                 </div>

//                 <div className="relative">
//                   <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 transform text-slate-400" />
//                   <input
//                     type="email"
//                     name="businessEmail"
//                     placeholder="Business Email *"
//                     value={formData.businessEmail}
//                     onChange={handleInputChange}
//                     className="w-full rounded-xl border border-slate-600 bg-slate-900/50 py-3 pl-10 pr-4 text-white placeholder-slate-400 transition-all focus:border-transparent focus:ring-2 focus:ring-purple-500"
//                     required
//                   />
//                 </div>

//                 <div className="relative">
//                   <MessageSquare className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
//                   <textarea
//                     name="useCase"
//                     placeholder="Use Case(s)"
//                     value={formData.useCase}
//                     onChange={handleInputChange}
//                     rows={3}
//                     className="w-full resize-none rounded-xl border border-slate-600 bg-slate-900/50 py-3 pl-10 pr-4 text-white placeholder-slate-400 transition-all focus:border-transparent focus:ring-2 focus:ring-purple-500"
//                   />
//                 </div>

//                 <button
//                   type="submit"
//                   className="w-full rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 py-4 text-lg font-bold text-white shadow-lg transition-all duration-300 hover:scale-105 hover:from-purple-500 hover:to-blue-500 hover:shadow-xl"
//                 >
//                   Book Demo
//                 </button>
//               </form>
//             </motion.div>

//             {/* Speakers */}
//             <motion.div
//               initial={{ opacity: 0, x: 30 }}
//               whileInView={{ opacity: 1, x: 0 }}
//               transition={{ duration: 0.6, delay: 0.2 }}
//               viewport={{ once: true }}
//               className="rounded-2xl border border-gray-700/50 bg-gradient-to-br from-gray-900/80 to-gray-800/40 p-8 backdrop-blur-sm"
//             >
//               <h3 className="mb-6 flex items-center gap-3 text-xl font-bold text-white">
//                 <Users className="h-6 w-6 text-[#c456f3]" />
//                 Expert Speakers
//               </h3>
//               <div className="space-y-6">
//                 {webinar.speakers.map((speaker, index) => (
//                   <motion.div
//                     key={index}
//                     initial={{ opacity: 0, y: 20 }}
//                     whileInView={{ opacity: 1, y: 0 }}
//                     transition={{ duration: 0.5, delay: index * 0.1 }}
//                     viewport={{ once: true }}
//                     className="flex items-start gap-4"
//                   >
//                     <img
//                       src={speaker.avatar}
//                       alt={speaker.name}
//                       className="h-16 w-16 rounded-full border-2 border-purple-400 object-cover"
//                     />
//                     <div>
//                       <div className="text-lg font-bold text-white">
//                         {speaker.name}
//                       </div>
//                       <div className="mb-2 text-sm text-purple-300">
//                         {speaker.title}
//                       </div>
//                       <p className="text-sm leading-relaxed text-slate-400">
//                         {speaker.bio}
//                       </p>
//                     </div>
//                   </motion.div>
//                 ))}
//               </div>
//             </motion.div>
//           </div>
//         </div>
//       </div>

//       {/* CTA Section */}
//       <div className="relative z-10 border-t border-purple-500/20 bg-gradient-to-r from-purple-900/30 to-blue-900/30">
//         <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
//           <motion.div
//             initial={{ opacity: 0, y: 30 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.6 }}
//             viewport={{ once: true }}
//             className="text-center"
//           >
//             <h2 className="mb-6 text-3xl font-bold text-white md:text-4xl">
//               Ready to Transform Your Business with AI?
//             </h2>
//             <p className="mx-auto mb-8 max-w-3xl text-xl text-slate-300">
//               Join thousands of professionals who are already leveraging AI to
//               drive innovation and growth.
//             </p>
//             <div className="flex flex-col justify-center gap-4 sm:flex-row">
//               <button className="rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 px-8 py-4 text-lg font-bold text-white transition-all duration-300 hover:scale-105 hover:from-purple-500 hover:to-blue-500">
//                 {webinar.status === "upcoming"
//                   ? "Register Now"
//                   : webinar.status === "live"
//                     ? "Join Live"
//                     : "Watch Recording"}
//               </button>
//               <button className="rounded-xl border-2 border-purple-500 px-8 py-4 text-lg font-bold text-purple-300 transition-all duration-300 hover:bg-purple-500 hover:text-white">
//                 Schedule Demo
//               </button>
//             </div>
//           </motion.div>
//         </div>
//       </div>

//       {/* Contact Section */}
//       <div className="relative z-10">
//         <ContactSection />
//       </div>
//     </div>
//   );
// }

"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
	Calendar,
	Clock,
	Users,
	ArrowLeft,
	Sparkles,
	Brain,
	Zap,
	CheckCircle,
	User,
	Building2,
	Mail,
	MessageSquare,
} from "lucide-react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import ContactSection from "@/components/homepage/contact-section";

export default function WebinarDetailPage({ params }) {
	const t = useTranslations();
	const data = t.raw("Webinars");
	const [formData, setFormData] = useState({
		firstName: "",
		lastName: "",
		companyName: "",
		businessEmail: "",
		useCase: "",
	});

	const webinar = data.webinars.find((w) => w.slug === params.slug);

	if (!webinar) {
		return (
			<div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#040711]">
				<div className="text-center">
					<h1 className="mb-4 text-3xl font-bold text-white">
						{data.notFound}
					</h1>
					<Link
						href="/webinar"
						className="text-purple-400 hover:text-purple-300"
					>
						{data.backToWebinars}
					</Link>
				</div>
			</div>
		);
	}

	const getStatusBadge = (status) => {
		const badges = {
			upcoming: {
				text: data.status.upcoming,
				color: "bg-gradient-to-r from-blue-500 to-purple-600 text-white",
			},
			live: {
				text: data.status.live,
				color:
					"bg-gradient-to-r from-red-500 to-pink-600 text-white animate-pulse",
			},
			completed: {
				text: data.status.completed,
				color: "bg-gradient-to-r from-green-500 to-emerald-600 text-white",
			},
		};
		return badges[status] || badges.upcoming;
	};

	const badge = getStatusBadge(webinar.status);

	const handleInputChange = (e) => {
		setFormData({ ...formData, [e.target.name]: e.target.value });
	};

	const handleSubmit = (e) => {
		e.preventDefault();
		console.log("Form submitted:", formData);
		// Handle form submission
	};

	return (
		<div
			className="relative min-h-screen overflow-hidden bg-[#040711]"
			dir={t("locale") === "ar" ? "rtl" : "ltr"}
		>
			{/* Glowing Circle Gradient Overlay */}
			<div className="pointer-events-none absolute inset-0 z-0 flex items-center justify-center">
				<div className="relative h-[900px] w-[900px]">
					<img
						src="/assets/home/circle-gradient.png"
						alt="Circle Gradient"
						className="h-full w-full object-contain opacity-60 blur-2xl"
					/>
				</div>
			</div>

			{/* Header */}
			<div className="relative z-10 border-b border-gray-700/50 bg-gradient-to-r from-gray-900/90 to-gray-900/50">
				<div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
					<Link
						href="/webinar"
						className="mb-8 inline-flex items-center text-purple-400 transition-colors hover:text-purple-300"
					>
						<ArrowLeft className="mr-2 h-5 w-5" />
						{data.backToWebinars}
					</Link>

					<div className="mb-6 flex items-center gap-4">
						<span
							className={`rounded-full px-4 py-2 text-sm font-bold backdrop-blur-md ${badge.color} border border-gray-500/30`}
						>
							{badge.text}
						</span>
						{webinar.featured && (
							<span className="rounded-full border border-orange-300/20 bg-gradient-to-r from-orange-500/90 to-yellow-500/90 px-4 py-2 text-sm font-bold text-white backdrop-blur-md">
								⭐ {data.featuredBadge}
							</span>
						)}
						<div className="flex items-center gap-2 text-purple-300">
							<Sparkles className="h-4 w-4" />
							<span className="text-sm font-medium">{data.aiLearning}</span>
						</div>
					</div>

					<h1 className="mb-6 bg-gradient-to-r from-[#b5a4b5] to-[#c456f3] bg-clip-text text-4xl font-bold leading-tight text-transparent md:text-6xl">
						{webinar.title}
					</h1>

					<p className="mb-8 max-w-4xl text-xl leading-relaxed text-gray-300 md:text-2xl">
						{webinar.subtitle}
					</p>

					<div className="flex flex-wrap items-center gap-8 text-gray-300">
						<div className="flex items-center gap-3">
							<Calendar className="h-6 w-6 text-[#c456f3]" />
							<span className="text-lg">
								{webinar.date} at {webinar.time}
							</span>
						</div>
						<div className="flex items-center gap-3">
							<Clock className="h-6 w-6 text-[#c456f3]" />
							<span className="text-lg">{webinar.duration}</span>
						</div>
						<div className="flex items-center gap-3">
							<Users className="h-6 w-6 text-[#c456f3]" />
							<span className="text-lg">
								{webinar.speakers.length} {data.speaker}
								{webinar.speakers.length > 1 ? "s" : ""}
							</span>
						</div>
					</div>
				</div>
			</div>

			{/* Main Content */}
			<div className="relative z-10 mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
				<div className="grid grid-cols-1 gap-12 lg:grid-cols-3">
					{/* Main Content */}
					<div className="space-y-12 lg:col-span-2">
						{/* Hero Image */}
						<motion.div
							initial={{ opacity: 0, scale: 0.95 }}
							whileInView={{ opacity: 1, scale: 1 }}
							transition={{ duration: 0.6 }}
							viewport={{ once: true }}
							className="relative"
						>
							<div className="absolute inset-0 rounded-3xl bg-gradient-to-t from-purple-600/20 via-transparent to-transparent" />
							<img
								src={webinar.image}
								alt={webinar.title}
								className="h-96 w-full rounded-3xl object-cover shadow-2xl"
							/>
							<div className="absolute left-6 top-6">
								<div className="flex items-center gap-2 rounded-full bg-black/50 px-4 py-2 backdrop-blur-md">
									<Brain className="h-5 w-5 text-purple-400" />
									<span className="font-semibold text-white">
										{data.aiInnovation}
									</span>
								</div>
							</div>
						</motion.div>

						{/* About Section */}
						<motion.div
							initial={{ opacity: 0, y: 30 }}
							whileInView={{ opacity: 1, y: 0 }}
							transition={{ duration: 0.6 }}
							viewport={{ once: true }}
							className="rounded-2xl border border-gray-700/50 bg-gradient-to-br from-gray-900/80 to-gray-800/40 p-8 backdrop-blur-sm"
						>
							<div className="mb-6 flex items-center gap-3">
								<Zap className="h-6 w-6 text-[#c456f3]" />
								<h2 className="text-2xl font-bold text-white">
									{data.aboutTitle}
								</h2>
							</div>
							<p className="text-lg leading-relaxed text-gray-300">
								{webinar.description}
							</p>
						</motion.div>

						{/* Learning Outcomes */}
						<motion.div
							initial={{ opacity: 0, y: 30 }}
							whileInView={{ opacity: 1, y: 0 }}
							transition={{ duration: 0.6, delay: 0.2 }}
							viewport={{ once: true }}
							className="rounded-2xl border border-gray-700/50 bg-gradient-to-br from-gray-900/80 to-gray-800/40 p-8 backdrop-blur-sm"
						>
							<div className="mb-6 flex items-center gap-3">
								<Brain className="h-6 w-6 text-[#c456f3]" />
								<h2 className="text-2xl font-bold text-white">
									{data.learningTitle}
								</h2>
							</div>
							<ul className="space-y-4">
								{webinar.learningOutcomes.map((outcome, index) => (
									<motion.li
										key={index}
										initial={{ opacity: 0, x: -20 }}
										whileInView={{ opacity: 1, x: 0 }}
										transition={{ duration: 0.5, delay: index * 0.1 }}
										viewport={{ once: true }}
										className="flex items-start gap-4"
									>
										<CheckCircle className="mt-1 h-6 w-6 flex-shrink-0 text-[#c456f3]" />
										<span className="leading-relaxed text-gray-300">
											{outcome}
										</span>
									</motion.li>
								))}
							</ul>
						</motion.div>

						{/* Key Topics */}
						<motion.div
							initial={{ opacity: 0, y: 30 }}
							whileInView={{ opacity: 1, y: 0 }}
							transition={{ duration: 0.6, delay: 0.4 }}
							viewport={{ once: true }}
							className="rounded-2xl border border-gray-700/50 bg-gradient-to-br from-gray-900/80 to-gray-800/40 p-8 backdrop-blur-sm"
						>
							<div className="mb-6 flex items-center gap-3">
								<Sparkles className="h-6 w-6 text-[#c456f3]" />
								<h2 className="text-2xl font-bold text-white">
									{data.keyTopicsTitle}
								</h2>
							</div>
							<div className="grid grid-cols-1 gap-4 md:grid-cols-2">
								{webinar.topics.map((topic, index) => (
									<motion.div
										key={index}
										initial={{ opacity: 0, scale: 0.9 }}
										whileInView={{ opacity: 1, scale: 1 }}
										transition={{ duration: 0.5, delay: index * 0.1 }}
										viewport={{ once: true }}
										className="rounded-xl border border-purple-500/30 bg-gradient-to-r from-purple-600/20 to-blue-600/20 p-4"
									>
										<span className="font-medium text-white">{topic}</span>
									</motion.div>
								))}
							</div>
						</motion.div>
					</div>

					{/* Sidebar */}
					<div className="space-y-8">
						{/* Registration Card */}
						<motion.div
							initial={{ opacity: 0, x: 30 }}
							whileInView={{ opacity: 1, x: 0 }}
							transition={{ duration: 0.6 }}
							viewport={{ once: true }}
							className="sticky top-8 rounded-3xl border border-purple-500/30 bg-gradient-to-br from-slate-800/80 to-purple-900/40 p-8 backdrop-blur-sm"
						>
							<div className="mb-8 text-center">
								<div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-r from-purple-600 to-blue-600">
									<Brain className="h-8 w-8 text-white" />
								</div>
								<h3 className="mb-2 text-2xl font-bold text-white">
									{data.demoTitle}
								</h3>
								<p className="text-slate-300">{data.demoDescription}</p>
							</div>

							{/* Benefits List */}
							<div className="mb-8 space-y-3">
								{data.demoBenefits.map((benefit, index) => (
									<div key={index} className="flex items-center gap-3">
										<CheckCircle className="h-5 w-5 flex-shrink-0 text-green-400" />
										<span className="text-sm text-slate-300">{benefit}</span>
									</div>
								))}
							</div>

							{/* Demo Form */}
							<form onSubmit={handleSubmit} className="space-y-4">
								<div className="grid grid-cols-2 gap-3">
									<div className="relative">
										<User className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 transform text-slate-400" />
										<input
											type="text"
											name="firstName"
											placeholder={data.form.firstName}
											value={formData.firstName}
											onChange={handleInputChange}
											className="w-full rounded-xl border border-slate-600 bg-slate-900/50 py-3 pl-10 pr-4 text-white placeholder-slate-400 transition-all focus:border-transparent focus:ring-2 focus:ring-purple-500"
											required
										/>
									</div>
									<div className="relative">
										<User className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 transform text-slate-400" />
										<input
											type="text"
											name="lastName"
											placeholder={data.form.lastName}
											value={formData.lastName}
											onChange={handleInputChange}
											className="w-full rounded-xl border border-slate-600 bg-slate-900/50 py-3 pl-10 pr-4 text-white placeholder-slate-400 transition-all focus:border-transparent focus:ring-2 focus:ring-purple-500"
											required
										/>
									</div>
								</div>

								<div className="relative">
									<Building2 className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 transform text-slate-400" />
									<input
										type="text"
										name="companyName"
										placeholder={data.form.companyName}
										value={formData.companyName}
										onChange={handleInputChange}
										className="w-full rounded-xl border border-slate-600 bg-slate-900/50 py-3 pl-10 pr-4 text-white placeholder-slate-400 transition-all focus:border-transparent focus:ring-2 focus:ring-purple-500"
										required
									/>
								</div>

								<div className="relative">
									<Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 transform text-slate-400" />
									<input
										type="email"
										name="businessEmail"
										placeholder={data.form.businessEmail}
										value={formData.businessEmail}
										onChange={handleInputChange}
										className="w-full rounded-xl border border-slate-600 bg-slate-900/50 py-3 pl-10 pr-4 text-white placeholder-slate-400 transition-all focus:border-transparent focus:ring-2 focus:ring-purple-500"
										required
									/>
								</div>

								<div className="relative">
									<MessageSquare className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
									<textarea
										name="useCase"
										placeholder={data.form.useCase}
										value={formData.useCase}
										onChange={handleInputChange}
										rows={3}
										className="w-full resize-none rounded-xl border border-slate-600 bg-slate-900/50 py-3 pl-10 pr-4 text-white placeholder-slate-400 transition-all focus:border-transparent focus:ring-2 focus:ring-purple-500"
									/>
								</div>

								<button
									type="submit"
									className="w-full rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 py-4 text-lg font-bold text-white shadow-lg transition-all duration-300 hover:scale-105 hover:from-purple-500 hover:to-blue-500 hover:shadow-xl"
								>
									{data.demoButton}
								</button>
							</form>
						</motion.div>

						{/* Speakers */}
						<motion.div
							initial={{ opacity: 0, x: 30 }}
							whileInView={{ opacity: 1, x: 0 }}
							transition={{ duration: 0.6, delay: 0.2 }}
							viewport={{ once: true }}
							className="rounded-2xl border border-gray-700/50 bg-gradient-to-br from-gray-900/80 to-gray-800/40 p-8 backdrop-blur-sm"
						>
							<h3 className="mb-6 flex items-center gap-3 text-xl font-bold text-white">
								<Users className="h-6 w-6 text-[#c456f3]" />
								{data.speakersTitle}
							</h3>
							<div className="space-y-6">
								{webinar.speakers.map((speaker, index) => (
									<motion.div
										key={index}
										initial={{ opacity: 0, y: 20 }}
										whileInView={{ opacity: 1, y: 0 }}
										transition={{ duration: 0.5, delay: index * 0.1 }}
										viewport={{ once: true }}
										className="flex items-start gap-4"
									>
										<img
											src={speaker.avatar}
											alt={speaker.name}
											className="h-16 w-16 rounded-full border-2 border-purple-400 object-cover"
										/>
										<div>
											<div className="text-lg font-bold text-white">
												{speaker.name}
											</div>
											<div className="mb-2 text-sm text-purple-300">
												{speaker.title}
											</div>
											<p className="text-sm leading-relaxed text-slate-400">
												{speaker.bio}
											</p>
										</div>
									</motion.div>
								))}
							</div>
						</motion.div>
					</div>
				</div>
			</div>

			{/* CTA Section */}
			<div className="relative z-10 border-t border-purple-500/20 bg-gradient-to-r from-purple-900/30 to-blue-900/30">
				<div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
					<motion.div
						initial={{ opacity: 0, y: 30 }}
						whileInView={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.6 }}
						viewport={{ once: true }}
						className="text-center"
					>
						<h2 className="mb-6 text-3xl font-bold text-white md:text-4xl">
							{data.cta.title}
						</h2>
						<p className="mx-auto mb-8 max-w-3xl text-xl text-slate-300">
							{data.cta.description}
						</p>
						<div className="flex flex-col justify-center gap-4 sm:flex-row">
							<button className="rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 px-8 py-4 text-lg font-bold text-white transition-all duration-300 hover:scale-105 hover:from-purple-500 hover:to-blue-500">
								{webinar.status === "upcoming"
									? data.cta.register
									: webinar.status === "live"
										? data.cta.join
										: data.cta.watch}
							</button>
							<button className="rounded-xl border-2 border-purple-500 px-8 py-4 text-lg font-bold text-purple-300 transition-all duration-300 hover:bg-purple-500 hover:text-white">
								{data.cta.schedule}
							</button>
						</div>
					</motion.div>
				</div>
			</div>

			{/* Contact Section */}
			<div className="relative z-10">{/* <ContactSection /> */}</div>
		</div>
	);
}
