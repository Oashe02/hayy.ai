"use client";

import type React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { useParams } from "next/navigation";
import { ArrowLeft, Calendar, User, Clock, Share2 } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { blogData } from "@/components/blogpage/blogdata/blogdata";
import {
	FaFacebookF,
	FaTwitter,
	FaLinkedinIn,
	FaWhatsapp,
} from "react-icons/fa";
import styles from "./blog-prose.module.css";
import ContactSection from "@/components/homepage/contact-section";

export default function BlogDetailPage() {
	const { slug } = useParams();
	const blog = blogData.find((b) => b.link.endsWith(`/${slug}`));

	if (!blog) {
		return (
			<div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-gray-900 via-purple-900/20 to-black">
				<div className="text-center">
					<h1 className="mb-4 text-4xl font-bold text-white">Blog Not Found</h1>
					<p className="mb-8 text-gray-400">
						The article you&apos;re looking for doesn&apos;t exist.
					</p>
					<Link href="/blog">
						<Button className="bg-gradient-to-r from-purple-500 to-blue-500">
							<ArrowLeft className="mr-2 h-4 w-4" />
							Back to Blog
						</Button>
					</Link>
				</div>
			</div>
		);
	}

	return (
		<div className="min-h-screen bg-[#040711]">
			<div className="mx-auto max-w-7xl px-6 py-12">
				<div className="grid grid-cols-1 gap-12 lg:grid-cols-3">
					<div className="lg:col-span-2">
						<motion.article
							initial={{ opacity: 0, y: 20 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ delay: 0.2 }}
							className="space-y-8"
						>
							<div className="space-y-6">
								<Badge
									variant="outline"
									className="border-purple-500/30 bg-purple-500/10 text-purple-300"
								>
									AI & Machine Learning
								</Badge>

								<h1 className="bg-gradient-to-r from-white to-purple-500 bg-clip-text text-4xl font-bold leading-tight text-transparent md:text-5xl lg:text-6xl">
									{blog.title}
								</h1>

								<div className="flex flex-wrap items-center gap-6 text-gray-400">
									<div className="flex items-center gap-2">
										<User className="h-4 w-4" />
										<span>{blog.author}</span>
									</div>
									<div className="flex items-center gap-2">
										<Calendar className="h-4 w-4" />
										<span>{blog.date}</span>
									</div>
									<div className="flex items-center gap-2">
										<Clock className="h-4 w-4" />8 min
									</div>
								</div>
							</div>

							<motion.div
								initial={{ opacity: 0, scale: 0.95 }}
								animate={{ opacity: 1, scale: 1 }}
								transition={{ delay: 0.3 }}
								className="relative aspect-video overflow-hidden rounded-2xl shadow-2xl"
							>
								<Image
									src={blog.image || "/placeholder.svg"}
									alt={blog.title}
									fill
									className="object-cover"
									priority
								/>
								<div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
							</motion.div>

							<motion.div
								initial={{ opacity: 0, y: 20 }}
								animate={{ opacity: 1, y: 0 }}
								transition={{ delay: 0.4 }}
								className={`prose prose-invert prose-lg max-w-none font-sans tracking-wide text-white ${styles.blogProse}`}
								dangerouslySetInnerHTML={{ __html: blog.description }}
							/>

							<motion.div
								initial={{ opacity: 0, y: 20 }}
								animate={{ opacity: 1, y: 0 }}
								transition={{ delay: 0.5 }}
								className="border-t border-gray-800 pt-8"
							>
								<div className="flex items-center justify-between">
									<div className="flex items-center gap-4">
										<div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-r from-purple-500 to-blue-500">
											<User className="h-6 w-6 text-white" />
										</div>
										<div>
											<p className="font-semibold text-white">{blog.author}</p>
											<p className="text-sm text-gray-400">Technical Writer</p>
										</div>
									</div>
									<div className="flex items-center gap-2">
										<Button
											variant="outline"
											size="sm"
											className="border-gray-700 bg-transparent text-gray-300"
											onClick={() => {
												if (navigator.share) {
													navigator.share({
														title: blog.title,
														url:
															typeof window !== "undefined"
																? window.location.href
																: "",
													});
												} else {
													window.open(
														`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(typeof window !== "undefined" ? window.location.href : "")}`,
													);
												}
											}}
										>
											<Share2 className="mr-2 h-4 w-4" />
											Share
										</Button>
										<a
											href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(typeof window !== "undefined" ? window.location.href : "")}`}
											target="_blank"
											rel="noopener noreferrer"
											aria-label="Share on Facebook"
											className="ml-2 text-gray-300 hover:text-blue-500"
										>
											<FaFacebookF className="h-5 w-5" />
										</a>
										<a
											href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(typeof window !== "undefined" ? window.location.href : "")}&text=${encodeURIComponent(blog.title)}`}
											target="_blank"
											rel="noopener noreferrer"
											aria-label="Share on Twitter"
											className="ml-2 text-gray-300 hover:text-blue-400"
										>
											<FaTwitter className="h-5 w-5" />
										</a>
										<a
											href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(typeof window !== "undefined" ? window.location.href : "")}`}
											target="_blank"
											rel="noopener noreferrer"
											aria-label="Share on LinkedIn"
											className="ml-2 text-gray-300 hover:text-blue-700"
										>
											<FaLinkedinIn className="h-5 w-5" />
										</a>
									</div>
								</div>
							</motion.div>
						</motion.article>
					</div>

					{/* Sidebar */}
					<motion.aside
						initial={{ opacity: 0, x: 20 }}
						animate={{ opacity: 1, x: 0 }}
						transition={{ delay: 0.3 }}
						className="space-y-8 lg:sticky lg:top-24 lg:self-start"
					>
						<div className="rounded-2xl border border-gray-700/50 bg-gradient-to-br from-gray-800/50 to-gray-900/50 p-6 backdrop-blur-sm">
							<h3 className="mb-6 flex items-center gap-2 text-xl font-bold text-white">
								<div className="h-2 w-2 rounded-full bg-purple-500" />
								Related Articles
							</h3>
							<div className="space-y-4">
								{blog.relatedBlogs?.map((relatedBlog, index) => {
									const relatedBlogData = blogData.find(
										(b) => b.link === relatedBlog.link,
									);
									return (
										<motion.a
											key={index}
											href={relatedBlog.link}
											initial={{ opacity: 0, y: 10 }}
											animate={{ opacity: 1, y: 0 }}
											transition={{ delay: 0.4 + index * 0.1 }}
											className="group block"
										>
											<div className="rounded-xl border border-gray-700/30 bg-gray-800/30 p-4 transition-all duration-300 hover:border-purple-500/30 hover:bg-gray-700/30">
												{relatedBlogData?.image && (
													<div className="relative mb-3 h-32 w-full overflow-hidden rounded-lg">
														<Image
															src={relatedBlogData.image}
															alt={relatedBlog.title}
															fill
															className="rounded-lg object-cover"
															sizes="(max-width: 768px) 100vw, 370px"
															priority={false}
														/>
													</div>
												)}
												<h4 className="mb-2 font-semibold text-white transition-colors group-hover:text-purple-300">
													{relatedBlog.title}
												</h4>
												<span className="text-sm text-purple-400 transition-colors group-hover:text-purple-300">
													Read more →
												</span>
											</div>
										</motion.a>
									);
								})}
							</div>
						</div>

						<div className="rounded-2xl border border-purple-500/30 bg-gradient-to-br from-purple-900/30 to-blue-900/30 p-6 backdrop-blur-sm">
							<h3 className="mb-4 text-xl font-bold text-white">
								Stay Updated
							</h3>
							<p className="mb-4 text-sm text-gray-300">
								Get the latest insights on AI, technology, and innovation
								delivered to your inbox.
							</p>
							<div className="space-y-3">
								{/* <input
									type="email"
									placeholder="Enter your email"
									className="w-full rounded-lg border border-gray-600 bg-gray-800/50 px-4 py-2 text-white placeholder-gray-400 transition-colors focus:border-purple-500 focus:outline-none"
								/> */}
								<Link href={"/contact-us"}>
									<Button className="w-full bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600">
										<FaWhatsapp className="mr-2 h-4 w-4" />
										Get A Quote
									</Button>
								</Link>
							</div>
						</div>

						<div className="rounded-2xl border border-gray-700/50 bg-gradient-to-br from-gray-800/50 to-gray-900/50 p-6 backdrop-blur-sm">
							<h3 className="mb-4 text-xl font-bold text-white">
								Table of Contents
							</h3>
							<nav className="space-y-2">
								<p className="block py-1 text-sm text-gray-300 transition-colors hover:text-purple-400">
									The Current State of Enterprise AI
								</p>
								<p className="block py-1 text-sm text-gray-300 transition-colors hover:text-purple-400">
									Key Benefits of AI Implementation
								</p>
								<p className="block py-1 text-sm text-gray-300 transition-colors hover:text-purple-400">
									Challenges and Solutions
								</p>
								<p className="block py-1 text-sm text-gray-300 transition-colors hover:text-purple-400">
									Looking Ahead
								</p>
							</nav>
						</div>
					</motion.aside>
				</div>
			</div>
			{/* <ContactSection /> */}
		</div>
	);
}
