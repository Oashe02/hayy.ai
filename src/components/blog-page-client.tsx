// "use client";
// import { cn, flatBlogPost, FlattenBlog } from "@/lib/utils";
// import { useParams } from "next/navigation";
// import { useTranslations } from "next-intl";
// import { LangType } from "@/types/lang";
// import { motion } from "framer-motion";
// import { BlogCard } from "./blog-card";
// // import { Blog } from "@prisma/client";

// export default function BlogPageClient({
// 	blogs,
// 	className,
// 	take,
// }: {
// 	blogs: any[];
// 	className?: string;
// 	take: number;
// }) {
// 	const { locale }: { locale: "ar" | "en" } = useParams();
// 	const t = useTranslations();

// 	const data: LangType["BlogPage"] = t.raw("BlogPage");
// 	const posts: FlattenBlog[] = blogs.map((post: any) =>
// 		flatBlogPost({ post, locale }),
// 	);

// 	return (
// 		<div className={cn("mx-auto max-w-7xl px-4 py-8", className)}>
// 			<motion.div
// 				initial={{ opacity: 0, y: -20 }}
// 				animate={{ opacity: 1, y: 0 }}
// 				transition={{ duration: 0.5, delay: 0.2 }}
// 				className="mb-10 text-center"
// 			>
// 				<h3 className="mb-4 text-4xl font-bold text-accent-foreground md:text-5xl">
// 					{data.title}
// 				</h3>
// 				<h4 className="mx-auto max-w-2xl text-muted-foreground">
// 					{data.subTitle}
// 				</h4>
// 			</motion.div>
// 			<motion.div
// 				initial={{ opacity: 0 }}
// 				animate={{ opacity: 1 }}
// 				transition={{ duration: 0.5, delay: 0.2 }}
// 				className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-4 md:gap-6"
// 			>
// 				{posts.slice(0, take).map((post, index) => (
// 					<BlogCard key={post.id} post={post} index={index} />
// 				))}
// 			</motion.div>
// 		</div>
// 	);
// }

"use client";

import { cn, flatBlogPost, FlattenBlog } from "@/lib/utils";
import { useParams } from "next/navigation";
import { useTranslations } from "next-intl";
import { LangType } from "@/types/lang";
import { motion } from "framer-motion";
import BlogHeroSection from "../components/blogpage/BlogHeroSection";
import BlogIntroSection from "../components/blogpage/BlogIntroSection";
import ContactSection from "../components/homepage/contact-section";
import Image from "next/image";
import Link from "@/components/locale-link";
import {
	Card,
	CardHeader,
	CardContent,
	CardFooter,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function BlogPageClient({
	blogs,
	className,
	take,
}: {
	blogs: any[];
	className?: string;
	take: number;
}) {
	const { locale }: { locale: "ar" | "en" } = useParams();
	const t = useTranslations();
	const data: LangType["BlogPage"] = t.raw("BlogPage");

	const posts: FlattenBlog[] = blogs.map((post: any) =>
		flatBlogPost({ post, locale }),
	);

	return (
		<div>
			<BlogHeroSection />
			<BlogIntroSection />

			<section
				className={cn("relative z-10 mx-auto max-w-7xl px-4 py-16", className)}
			>
				<motion.div
					initial={{ opacity: 0, y: -20 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.5, delay: 0.2 }}
					className="mb-10 text-center"
				>
					<h3 className="mb-4 text-4xl font-bold text-white md:text-5xl">
						{data.title}
					</h3>
					<h4 className="mx-auto max-w-2xl text-gray-200">{data.subTitle}</h4>
				</motion.div>

				{/* Background effect */}
				<div
					className="pointer-events-none absolute left-1/2 top-1/2 z-0 flex h-[520px] w-[1200px] items-center justify-center"
					style={{ transform: "translate(-50%, -50%)" }}
				>
					<div className="relative h-full w-full">
						<div className="absolute left-1/2 top-1/2 h-60 w-60 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#8743B6] opacity-40 blur-3xl" />
					</div>
				</div>

				<motion.div
					initial={{ opacity: 0 }}
					animate={{ opacity: 1 }}
					transition={{ duration: 0.5, delay: 0.2 }}
					className="relative z-10 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3"
				>
					{posts.slice(0, take).map((post, index) => (
						<motion.div
							key={post.id}
							initial={{ opacity: 0, y: 20 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ duration: 0.3, delay: index * 0.2 }}
							className="group relative flex h-[350px] w-full flex-col justify-end overflow-hidden rounded-2xl border border-[#2f2f41] bg-[#232336] shadow-lg transition-transform duration-300 hover:scale-105"
							style={{ willChange: "transform" }}
						>
							<div className="absolute inset-0 top-0 h-1/2 w-full">
								<Image
									src={post.image || "/placeholder.svg"}
									alt={post.title}
									fill
									className="rounded-t-2xl object-cover"
									sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
								/>
								<div className="absolute inset-0 rounded-t-2xl bg-gradient-to-t from-black/70 via-transparent to-transparent" />
							</div>
							<div className="relative z-10 flex h-full flex-col justify-end p-4">
								<h3 className="mb-2 text-lg font-semibold leading-tight text-white">
									{post.title} TT
								</h3>
								{/* <p className="mb-2 line-clamp-3 text-sm text-gray-300">
									{post.shortDescription}
								</p> */}
								<Link
									href={`/blog/read/${post.slug}`}
									className="group mt-2 inline-block"
									tabIndex={-1}
								>
									<span className="relative inline-flex items-center justify-center overflow-hidden rounded-full bg-[#A855F7] px-6 py-2 text-sm font-semibold text-white shadow-lg transition-transform duration-200 group-hover:scale-105 group-hover:shadow-xl">
										<span className="relative z-10">Learn More</span>
										<span
											className="absolute left-0 top-0 h-full w-full bg-gradient-to-r from-white/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
											style={{ pointerEvents: "none" }}
										/>
									</span>
								</Link>
							</div>
						</motion.div>
					))}
				</motion.div>
			</section>

			<ContactSection />
		</div>
	);
}
