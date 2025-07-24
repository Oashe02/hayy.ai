// "use client";

// import React from "react";
// import { Swiper, SwiperSlide } from "swiper/react";
// import { Autoplay } from "swiper/modules";
// import { Star, Play } from "lucide-react";
// import "swiper/css";

// const TestimonialSlideshow = () => {
//   const testimonials = [
//     {
//       id: 1,
//       name: "Jan",
//       position: "Executive & CEO",
//       company: "FN-AD",
//       companyFull: "FASHIONNET ANTON DELL",
//       testimonial:
//         "The team was organized in their approach to project management. I was most satisfied by their advanced understanding and experience in AI technology and understanding of current trends and capabilities.",
//       image:
//         "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face",
//       rating: 5,
//     },
//     {
//       id: 2,
//       name: "Michael",
//       position: "Director of Innovation",
//       company: "DataCorp",
//       companyFull: "DATACORP ENTERPRISES",
//       testimonial:
//         "Working with this AI consulting team was a game-changer. They provided strategic insights that helped us leverage artificial intelligence to streamline our processes and increase efficiency by 40%.",
//       image:
//         "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face",
//       rating: 5,
//     },
//     {
//       id: 3,
//       name: "Emily",
//       position: "VP of Technology",
//       company: "InnovateLab",
//       companyFull: "INNOVATE LABORATORY",
//       testimonial:
//         "The depth of knowledge and practical approach to AI implementation impressed our entire team. They delivered solutions that are both cutting-edge and perfectly aligned with our business objectives.",
//       image:
//         "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop&crop=face",
//       rating: 5,
//     },
//   ];

//   return (
//     <div className="bg-[#fdfdfd] px-6 py-24">
//       <div className="mx-auto max-w-7xl">
//         {/* Header */}
//         <div className="mb-16 text-center">
//           <div className="mb-4 flex items-center justify-center">
//             <div className="mr-4 h-1 w-12 bg-gray-400"></div>
//             <span className="font-medium text-gray-500">
//               Why is it worth working with us?
//             </span>
//           </div>
//           <h2 className="text-5xl font-bold text-gray-800 md:text-6xl">
//             <span className="text-gray-400">
//               Hear From Our Satisfied Client
//             </span>{" "}
//             About Our AI Consulting Company
//           </h2>
//         </div>

//         {/* Testimonial Swiper */}
//         <Swiper
//           modules={[Autoplay]}
//           spaceBetween={50}
//           slidesPerView={1}
//           autoplay={{
//             delay: 5000,
//             disableOnInteraction: false,
//           }}
//           loop={true}
//           className="testimonial-swiper"
//         >
//           {testimonials.map((testimonial) => (
//             <SwiperSlide key={testimonial.id}>
//               <div className="mx-auto flex max-w-6xl flex-col items-center gap-16 lg:flex-row">
//                 {/* Left - Image */}
//                 <div className="relative flex-shrink-0">
//                   {/* Decorative Circles */}
//                   <div className="absolute -left-10 -top-10 h-36 w-36 rounded-full bg-gray-200 opacity-20"></div>
//                   <div className="absolute -bottom-8 -right-8 h-28 w-28 rounded-full bg-gray-300 opacity-30"></div>

//                   <div className="relative h-[400px] w-[400px] overflow-hidden rounded-2xl bg-gradient-to-br from-gray-100 to-gray-200 p-2">
//                     <img
//                       src={testimonial.image}
//                       alt={testimonial.name}
//                       className="h-full w-full rounded-xl object-cover"
//                     />
//                   </div>
//                 </div>

//                 {/* Right - Text Content */}
//                 <div className="flex-1 text-center lg:text-left">
//                   {/* Company Info */}
//                   <div className="mb-6">
//                     <div className="mb-2 inline-flex items-center gap-3">
//                       <div className="flex h-12 w-12 items-center justify-center rounded bg-gray-800 text-sm font-bold text-white">
//                         {testimonial.company}
//                       </div>
//                       <div>
//                         <div className="text-base font-semibold text-gray-800">
//                           {testimonial.companyFull.split(" ")[0]}
//                         </div>
//                         <div className="text-sm text-gray-600">
//                           {testimonial.companyFull
//                             .split(" ")
//                             .slice(1)
//                             .join(" ")}
//                         </div>
//                       </div>
//                     </div>
//                   </div>

//                   {/* Testimonial Text */}
//                   <blockquote className="mb-8 text-2xl font-light leading-relaxed text-gray-700 md:text-3xl">
//                     {testimonial.testimonial}
//                   </blockquote>

//                   {/* Author Info */}
//                   <div className="text-xl font-semibold text-gray-500">
//                     {testimonial.name}, {testimonial.position} –{" "}
//                     {testimonial.company}
//                   </div>
//                 </div>
//               </div>
//             </SwiperSlide>
//           ))}
//         </Swiper>

//         {/* Progress Dots */}
//         <div className="mt-10 flex justify-center gap-2">
//           {testimonials.map((_, index) => (
//             <div
//               key={index}
//               className="testimonial-progress-dot h-2.5 w-2.5 rounded-full bg-gray-200"
//             />
//           ))}
//         </div>
//       </div>

//       {/* Custom Style for Active Dot */}
//       <style jsx>{`
//         .testimonial-swiper
//           .swiper-slide-active
//           .testimonial-progress-dot:nth-child(1) {
//           background-color: #14b8a6;
//         }
//       `}</style>
//     </div>
//   );
// };

// export default TestimonialSlideshow;

"use client";

import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import { Star } from "lucide-react";
import "swiper/css";
import { useTranslations } from "next-intl";

const TestimonialSlideshow = () => {
	const t = useTranslations();
	const data = t.raw("TestimonialSlideshow");

	return (
		<div
			className="bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 px-6 py-24"
			dir={t("locale") === "ar" ? "rtl" : "ltr"}
			style={{ fontFamily: t("locale") === "ar" ? "Amiri, serif" : "inherit" }}
		>
			<div className="mx-auto max-w-7xl">
				<div className="mb-16 text-center">
					<div className="mb-4 flex items-center justify-center">
						<div className="mr-4 h-1 w-12 bg-gray-100"></div>
						<span className="font-medium text-gray-100">
							{data.header.subtitle}
						</span>
					</div>
					<h2 className="text-5xl font-bold text-gray-200 md:text-6xl">
						<span className="text-gray-200">{data.header.title}</span>
					</h2>
				</div>
				<Swiper
					modules={[Autoplay]}
					spaceBetween={50}
					slidesPerView={1}
					autoplay={{ delay: 5000, disableOnInteraction: false }}
					loop={true}
					className="testimonial-swiper"
				>
					{data.testimonials.map((testimonial, index) => (
						<SwiperSlide key={index}>
							<div className="mx-auto flex max-w-6xl flex-col items-center gap-16 lg:flex-row">
								<div className="relative flex-shrink-0">
									<div className="absolute -left-10 -top-10 h-36 w-36 rounded-full bg-gray-200 opacity-20"></div>
									<div className="absolute -bottom-8 -right-8 h-28 w-28 rounded-full bg-gray-300 opacity-30"></div>
									<div className="relative h-[400px] w-[400px] overflow-hidden rounded-2xl bg-gradient-to-br from-gray-100 to-gray-200 p-2">
										<img
											src={`https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face`}
											alt={data.header.imageAlt}
											className="h-full w-full rounded-xl object-cover"
										/>
									</div>
								</div>
								<div className="flex-1 text-center lg:text-left">
									<div className="mb-6">
										<div className="mb-2 inline-flex items-center gap-3">
											<div className="flex h-12 w-12 items-center justify-center rounded bg-gray-200 text-sm font-bold text-white">
												{testimonial.company}
											</div>
											<div>
												<div className="text-base font-semibold text-gray-100">
													{testimonial.companyFull.split(" ")[0]}
												</div>
												<div className="text-sm text-gray-200">
													{testimonial.companyFull
														.split(" ")
														.slice(1)
														.join(" ")}
												</div>
											</div>
										</div>
										<div className="mt-2 flex justify-center lg:justify-start">
											{Array.from({ length: testimonial.rating }, (_, i) => (
												<Star
													key={i}
													className="h-5 w-5 fill-current text-yellow-400"
												/>
											))}
										</div>
									</div>
									<blockquote className="mb-8 text-2xl font-light leading-relaxed text-gray-100 md:text-3xl">
										{testimonial.testimonial}
									</blockquote>
									<div className="text-xl font-semibold text-gray-200">
										{testimonial.name}, {testimonial.position} –{" "}
										{testimonial.company}
									</div>
								</div>
							</div>
						</SwiperSlide>
					))}
				</Swiper>
				<div className="mt-10 flex justify-center gap-2">
					{data.testimonials.map((_, index) => (
						<div
							key={index}
							className="testimonial-progress-dot h-2.5 w-2.5 rounded-full bg-gray-200"
						/>
					))}
				</div>
			</div>
			<style jsx>{`
				.testimonial-swiper
					.swiper-slide-active
					.testimonial-progress-dot:nth-child(1) {
					background-color: #14b8a6;
				}
			`}</style>
		</div>
	);
};

export default TestimonialSlideshow;
