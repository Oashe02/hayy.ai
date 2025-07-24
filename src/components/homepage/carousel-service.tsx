// "use client";

// import { Card, CardContent } from "@/components/ui/card";
// import { useState, useRef, useEffect } from "react";
// import { ArrowUp, ArrowDown } from "lucide-react";
// import Image from "next/image";

// const capabilities = [
//   {
//     title: "Custom AI Agent Development",
//     description:
//       "Design and build bespoke, autonomous agents for unique operational challenges, specializing in multi-agent systems and complex workflow automation.",
//   },
//   {
//     title: "Generative AI & LLM Integration:",
//     description:
//       "Leverage state-of-the-art large language models and Generative AI (fine-tuning, RAG) to equip agents with advanced reasoning, natural language understanding, and content-generation capabilities.",
//   },
//   {
//     title: "Full Stack Development & Enterprise Software",
//     description: "Comprehensive development of scalable web,",
//   },
//   {
//     title: "Cloud Infrastructure & DevOps",
//     description:
//       "Build robust, scalable cloud infrastructure with automated deployment pipelines and monitoring solutions.",
//   },
//   {
//     title: "Data Analytics & Machine Learning",
//     description:
//       "Transform raw data into actionable insights using advanced analytics and machine learning algorithms.",
//   },
//   {
//     title: "Cybersecurity Solutions",
//     description:
//       "Implement comprehensive security measures to protect your digital assets and ensure compliance.",
//   },
// ];

// export default function CaraouselService() {
//   const [currentIndex, setCurrentIndex] = useState(1); // Start with middle card
//   const touchStartY = useRef<number | null>(null);
//   const lastScrollTime = useRef<number>(0);
//   const SCROLL_DEBOUNCE = 300; // ms
//   const arrowAreaRef = useRef<HTMLDivElement>(null);
//   const cardsAreaRef = useRef<HTMLDivElement>(null);

//   useEffect(() => {
//     const preventScroll = (e: WheelEvent | TouchEvent) => {
//       e.preventDefault();
//     };
//     const arrowEl = arrowAreaRef.current;
//     const cardsEl = cardsAreaRef.current;
//     if (arrowEl) {
//       arrowEl.addEventListener("wheel", preventScroll, { passive: false });
//       arrowEl.addEventListener("touchmove", preventScroll, { passive: false });
//     }
//     if (cardsEl) {
//       cardsEl.addEventListener("wheel", preventScroll, { passive: false });
//       cardsEl.addEventListener("touchmove", preventScroll, { passive: false });
//     }
//     return () => {
//       if (arrowEl) {
//         arrowEl.removeEventListener("wheel", preventScroll);
//         arrowEl.removeEventListener("touchmove", preventScroll);
//       }
//       if (cardsEl) {
//         cardsEl.removeEventListener("wheel", preventScroll);
//         cardsEl.removeEventListener("touchmove", preventScroll);
//       }
//     };
//   }, []);

//   const getVisibleCards = () => {
//     const total = capabilities.length;
//     const prevIndex = (currentIndex - 1 + total) % total;
//     const nextIndex = (currentIndex + 1) % total;
//     return [
//       { ...capabilities[prevIndex], position: "top", index: prevIndex },
//       { ...capabilities[currentIndex], position: "middle", index: currentIndex },
//       { ...capabilities[nextIndex], position: "bottom", index: nextIndex },
//     ];
//   };

//   const visibleCards = getVisibleCards();

//   const scrollUp = () => {
//     setCurrentIndex((prev) => (prev - 1 + capabilities.length) % capabilities.length);
//   };

//   const scrollDown = () => {
//     setCurrentIndex((prev) => (prev + 1) % capabilities.length);
//   };

//   return (
//     <div className="min-h-screen w-full bg-white p-8">
//       <div className="mx-auto grid max-w-7xl items-start gap-20 lg:grid-cols-2 h-screen overflow-hidden">
//         {/* Left Content */}
//         <div className="space-y-8 pt-8">
//           <div>
//             <h1 className="mb-8 bg-gradient-to-r from-[#767376] to-[#c456f3] bg-clip-text text-5xl font-bold leading-tight text-transparent">
//               Our Core
//               <br />
//               Capabilities
//             </h1>
//             <p className="max-w-md text-lg leading-relaxed text-gray-600">
//               We offer an end-to-end suite of services focused on developing
//               and deploying high impact technology solutions. Our approach is
//               grounded in deep technical expertise and a relentless focus on
//               your strategic goals.
//             </p>
//           </div>
//         </div>

//         {/* Right Content */}
//         <div className="relative pt-8">
//           {/* Scrollable Vertical Arrows */}
//           <div
//             ref={arrowAreaRef}
//             className="absolute top-10 z-20 -ml-28 flex flex-col items-center"
//             onWheel={(e) => {
//               e.preventDefault();
//               const now = Date.now();
//               if (now - lastScrollTime.current < SCROLL_DEBOUNCE) return;
//               lastScrollTime.current = now;
//               if (e.deltaY > 0) {
//                 setCurrentIndex((prev) => Math.min(prev + 1, capabilities.length - 1));
//               } else if (e.deltaY < 0) {
//                 setCurrentIndex((prev) => Math.max(prev - 1, 0));
//               }
//             }}
//             onTouchStart={(e) => {
//               touchStartY.current = e.touches[0].clientY;
//             }}
//             onTouchMove={e => e.preventDefault()}
//             onTouchEnd={(e) => {
//               const now = Date.now();
//               if (now - lastScrollTime.current < SCROLL_DEBOUNCE) return;
//               lastScrollTime.current = now;
//               const startY = touchStartY.current;
//               const endY = e.changedTouches[0].clientY;
//               if (startY !== null) {
//                 if (endY - startY > 30) {
//                   setCurrentIndex((prev) => Math.max(prev - 1, 0));
//                 } else if (startY - endY > 30) {
//                   setCurrentIndex((prev) => Math.min(prev + 1, capabilities.length - 1));
//                 }
//               }
//               touchStartY.current = null;
//             }}
//           >
//             {/* Vertical line */}
//             <div className="relative h-[540px] w-[2px] rounded-full bg-[#8B71FE]">
//               {/* Moving arrow button group */}
//               <div
//                 className="absolute left-1/2 flex -translate-x-1/2 flex-col items-center gap-4 transition-all duration-500"
//                 style={{
//                   top: `calc(${(currentIndex / capabilities.length) * 110}% + 20px)`,
//                   transform: "translate(-50%, -50%)",
//                 }}
//               >
//                 <button
//                   onClick={scrollUp}
//                   className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 bg-black shadow-md transition-all duration-200 hover:bg-[#252424] hover:shadow-lg"
//                 >
//                   <ArrowUp className="h-6 w-6 text-white" />
//                 </button>
//                 <button
//                   onClick={scrollDown}
//                   className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 bg-[#904AC9] shadow-md transition-all duration-200 hover:bg-[#9b71bd] hover:shadow-lg"
//                 >
//                   <ArrowDown className="h-6 w-6 text-white" />
//                 </button>
//               </div>
//             </div>
//           </div>

//           {/* Cards Section */}
//           <div
//             ref={cardsAreaRef}
//             className="relative mr-20 space-y-6"
//             key={currentIndex}
//             onWheel={(e) => {
//               e.preventDefault();
//               const now = Date.now();
//               if (now - lastScrollTime.current < SCROLL_DEBOUNCE) return;
//               lastScrollTime.current = now;
//               if (e.deltaY > 0) {
//                 setCurrentIndex((prev) => Math.min(prev + 1, capabilities.length - 1));
//               } else if (e.deltaY < 0) {
//                 setCurrentIndex((prev) => Math.max(prev - 1, 0));
//               }
//             }}
//             onTouchStart={(e) => {
//               touchStartY.current = e.touches[0].clientY;
//             }}
//             onTouchMove={e => e.preventDefault()}
//             onTouchEnd={(e) => {
//               const now = Date.now();
//               if (now - lastScrollTime.current < SCROLL_DEBOUNCE) return;
//               lastScrollTime.current = now;
//               const startY = touchStartY.current;
//               const endY = e.changedTouches[0].clientY;
//               if (startY !== null) {
//                 if (endY - startY > 30) {
//                   setCurrentIndex((prev) => Math.max(prev - 1, 0));
//                 } else if (startY - endY > 30) {
//                   setCurrentIndex((prev) => Math.min(prev + 1, capabilities.length - 1));
//                 }
//               }
//               touchStartY.current = null;
//             }}
//           >
//             {/* Gradient Image */}
//             <div className="">
//               <Image
//                 src="/assets/home/curved-gradient.png"
//                 alt="Curved Gradient"
//                 fill
//                 className="pointer-events-none absolute left-1/2 top-1/2 z-0 w-[600px]"
//                 style={{ filter: "blur(2px)" }}
//               />
//             </div>

//             {/* Cards */}
//             {visibleCards.map((card) => (
//               <div
//                 key={`${card.title}-${card.index}`}
//                 className={`transition-opacity transition-transform duration-700 [transition-timing-function:cubic-bezier(0.77,0,0.175,1)] ${
//                   card.position === "middle"
//                     ? "z-20 translate-x-24 scale-105 opacity-100"
//                     : "z-10 scale-100 opacity-95"
//                 }`}
//               >
//                 <Card className="relative h-40 w-[520px] overflow-hidden rounded-2xl border-0 bg-[#1D1D1E] text-white shadow-2xl">
//                   <CardContent className="relative z-10 p-6">
//                     <h3 className="mb-3 text-lg font-semibold leading-tight">
//                       {card.title}
//                     </h3>
//                     <p className="text-sm leading-relaxed text-gray-300">
//                       {card.description}
//                     </p>
//                   </CardContent>
//                 </Card>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }
