// "use client"

// import { useState } from "react"
// import Image from "next/image"
// import { motion, AnimatePresence } from "framer-motion"
// import { Meteors } from "../ui/meteors"
// import { cn } from "@/lib/utils"
// import { Button } from "@/components/ui/button"

// const whoItWorksData = [
//   {
//     id: "buyers-renters",
//     number: "01.",
//     title: "Buyers & Renters",
//     image: "https://d33609liqwio9r.cloudfront.net/2025-07-23T12:39:02.032Z-buyer%20(1).jpg",
//     features: [
//       "Get personalized property matches based on 50+ lifestyle signals",
//       "Search by voice, chat, or image",
//       "Get smart summaries, availability, and mortgage matches instantly",
//       "Multilingual support for global buyers",
//       "Chat with Hayy.AI like a trusted guide — 24/7",
//     ],
//     buttonText: "Learn more",
//   },
//   {
//     id: "agents-brokers",
//     number: "02.",
//     title: "Agents & Brokers",
//     image: "https://d33609liqwio9r.cloudfront.net/2025-07-23T12:40:53.149Z-agent_broker2.jpg",
//     features: [
//       "Automate lead qualification and client communication",
//       "Access real-time market insights and property data",
//       "Streamline scheduling and virtual tours",
//       "Enhance client engagement with AI-powered tools",
//       "Close deals faster with intelligent recommendations",
//     ],
//     buttonText: "Explore Agent Tools",
//   },
//   {
//     id: "developers",
//     number: "03.",
//     title: "Developers",
//     image: "https://d33609liqwio9r.cloudfront.net/2025-07-23T12:44:01.943Z-developer%20(1).jpg",
//     features: [
//       "Identify optimal development sites with AI analysis",
//       "Forecast market demand and pricing trends",
//       "Optimize project planning and resource allocation",
//       "Attract investors with data-driven insights",
//       "Showcase properties with immersive virtual experiences",
//     ],
//     buttonText: "Discover Developer Solutions",
//   },
//   {
//     id: "mortgage-brokers",
//     number: "04.",
//     title: "Mortgage Brokers",
//     image: "https://d33609liqwio9r.cloudfront.net/2025-07-23T12:31:28.209Z-mortgage-brokers%20(1).jpg",
//     features: [
//       "Match clients with the best mortgage options instantly",
//       "Automate document collection and application processing",
//       "Provide personalized financial advice with AI",
//       "Stay updated on interest rates and market changes",
//       "Improve client satisfaction with quick approvals",
//     ],
//     buttonText: "Find Mortgage Solutions",
//   },
// ]

// export default function WhoItWorksSection() {
//   const [activeStep, setActiveStep] = useState(whoItWorksData[0].id)
//   const currentStepData = whoItWorksData.find((step) => step.id === activeStep)

//   return (
//     <div className="relative flex min-h-[800px] w-full flex-col items-center justify-start overflow-hidden bg-neutral-950 py-16 text-white md:min-h-screen">
//       {/* Background Layers */}
//       <div className="absolute inset-0 w-full h-full z-0 pointer-events-none">
//         <div className="absolute inset-0 bg-neutral-950" />
//         {/* Meteors effect */}
//         <Meteors number={30} />
//       </div>

//       {/* Title */}
//       <div className="relative z-20 w-full">
//         <h2 className="mb-12 text-center text-4xl font-bold text-white md:text-5xl px-4">
//           Who Hayy.AI Works For
//         </h2>

//         {/* Step Navigation - Full Width */}
//         <div className="relative mb-12 flex w-full">
//           {whoItWorksData.map((step, index) => (
//             <div key={step.id} className="relative flex-1">
//               <button
//                 onClick={() => setActiveStep(step.id)}
//                 className={cn(
//                   "relative flex h-16 w-full items-center justify-center text-sm font-bold transition-all duration-300 md:h-20 md:text-base lg:text-lg",
//                   step.id === activeStep
//                     ? "bg-[#27a4d3] text-white z-20"
//                     : "bg-neutral-700 text-neutral-300 hover:bg-neutral-600 z-10"
//                 )}
//                 style={{
//                   clipPath: index === whoItWorksData.length - 1 
//                     ? "polygon(0 0, 100% 0, 100% 100%, 0 100%, 20px 50%)"
//                     : index === 0
//                     ? "polygon(0 0, calc(100% - 20px) 0, 100% 50%, calc(100% - 20px) 100%, 0 100%)"
//                     : "polygon(0 0, calc(100% - 20px) 0, 100% 50%, calc(100% - 20px) 100%, 0 100%, 20px 50%)"
//                 }}
//               >
//                 <span className="mr-2 text-xl font-bold opacity-80">{step.number}</span>
//                 <span className="whitespace-nowrap">{step.title}</span>
//               </button>
//             </div>
//           ))}
//         </div>

//         {/* Content Area - Constrained Width */}
//         <div className="w-full max-w-7xl mx-auto px-4">
//           <AnimatePresence mode="wait">
//             {currentStepData && (
//               <motion.div
//                 key={currentStepData.id}
//                 initial={{ opacity: 0, y: 20 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 exit={{ opacity: 0, y: -20 }}
//                 transition={{ duration: 0.3 }}
//                 className="grid w-full grid-cols-1 items-center gap-8 md:grid-cols-2"
//               >
//                 {/* Image */}
//                 <div className="relative h-[300px] w-full overflow-hidden rounded-lg md:h-[400px]">
//                   <Image
//                     src={currentStepData.image}
//                     alt={currentStepData.title}
//                     fill
//                     className="object-cover"
//                     priority
//                   />
//                 </div>

//                 {/* Features + Button */}
//                 <div className="space-y-6 text-left">
//                   <ul className="list-disc space-y-3 pl-5 text-lg text-neutral-300">
//                     {currentStepData.features.map((feature, idx) => (
//                       <li key={idx}>{feature}</li>
//                     ))}
//                   </ul>
//                   <Button className="rounded-full bg-[#27a4d3] px-6 py-3 text-sm font-medium text-white hover:bg-[#1e8ac7] sm:px-8 sm:text-base">
//                     {currentStepData.buttonText}
//                   </Button>
//                 </div>
//               </motion.div>
//             )}
//           </AnimatePresence>
//         </div>
//       </div>
//     </div>
//   )
// }





"use client"

import { useState } from "react"
import Image from "next/image"
import { motion, AnimatePresence } from "framer-motion"
import { Meteors } from "../ui/meteors"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

const whoItWorksData = [
  {
    id: "buyers-renters",
    number: "01.",
    title: "Buyers & Renters",
    image: "https://d33609liqwio9r.cloudfront.net/2025-07-23T12:39:02.032Z-buyer%20(1).jpg",
    features: [
      "Get personalized property matches based on 50+ lifestyle signals",
      "Search by voice, chat, or image",
      "Get smart summaries, availability, and mortgage matches instantly",
      "Multilingual support for global buyers",
      "Chat with Hayy.AI like a trusted guide — 24/7",
    ],
    buttonText: "Learn more",
  },
  {
    id: "agents-brokers",
    number: "02.",
    title: "Agents & Brokers",
    image: "https://d33609liqwio9r.cloudfront.net/2025-07-23T12:40:53.149Z-agent_broker2.jpg",
    features: [
      "Automate lead qualification and client communication",
      "Access real-time market insights and property data",
      "Streamline scheduling and virtual tours",
      "Enhance client engagement with AI-powered tools",
      "Close deals faster with intelligent recommendations",
    ],
    buttonText: "Explore Agent Tools",
  },
  {
    id: "developers",
    number: "03.",
    title: "Developers",
    image: "https://d33609liqwio9r.cloudfront.net/2025-07-23T12:44:01.943Z-developer%20(1).jpg",
    features: [
      "Identify optimal development sites with AI analysis",
      "Forecast market demand and pricing trends",
      "Optimize project planning and resource allocation",
      "Attract investors with data-driven insights",
      "Showcase properties with immersive virtual experiences",
    ],
    buttonText: "Discover Developer Solutions",
  },
  {
    id: "mortgage-brokers",
    number: "04.",
    title: "Mortgage Brokers",
    image: "https://d33609liqwio9r.cloudfront.net/2025-07-23T12:31:28.209Z-mortgage-brokers%20(1).jpg",
    features: [
      "Match clients with the best mortgage options instantly",
      "Automate document collection and application processing",
      "Provide personalized financial advice with AI",
      "Stay updated on interest rates and market changes",
      "Improve client satisfaction with quick approvals",
    ],
    buttonText: "Find Mortgage Solutions",
  },
]

export default function WhoItWorksSection() {
  const [activeStep, setActiveStep] = useState(whoItWorksData[0].id)
  const currentStepData = whoItWorksData.find((step) => step.id === activeStep)

  return (
    <div className="relative flex min-h-[800px] w-full flex-col items-center justify-start overflow-hidden bg-neutral-950 py-16 text-white md:min-h-screen">
      {/* Background Layers */}
      <div className="absolute inset-0 w-full h-full z-0 pointer-events-none">
        <div className="absolute inset-0 bg-neutral-950" />
        <Meteors number={30} />
      </div>

      {/* Title */}
      <div className="relative z-20 w-full">
        <h2 className="mb-10 text-center text-4xl font-bold text-white md:text-5xl px-4">
          Who Hayy.AI Works For
        </h2>

        {/* Step Navigation - Full Width */}
        <div className="relative mb-0 flex w-full border-b border-neutral-800 mt-10">
          {whoItWorksData.map((step, index) => (
            <div key={step.id} className="relative flex-1">
              <button
                onClick={() => setActiveStep(step.id)}
                className={cn(
                  "relative flex h-28 w-full items-center justify-center text-base font-bold transition-all duration-300 lg:text-xl",
                  step.id === activeStep
                    ? "bg-[#27a4d3] text-white z-20 shadow-lg"
                    : "bg-[#e5e7eb] text-neutral-900 hover:bg-neutral-200 z-10"
                )}
                style={{
                  clipPath: index === 0
                    ? "polygon(0 0, calc(100% - 56px) 0, 100% 50%, calc(100% - 56px) 100%, 0 100%)"
                    : index === whoItWorksData.length - 1
                    ? "polygon(0 0, 100% 0, 100% 100%, 0 100%, 56px 50%)"
                    : "polygon(0 0, calc(100% - 56px) 0, 100% 50%, calc(100% - 56px) 100%, 0 100%, 56px 50%)"
                }}
              >
                <span className={cn(
                  "mr-2 text-2xl font-bold",
                  step.id === activeStep ? "text-white" : "text-[#27a4d3]"
                )}>{step.number}</span>
                <span className={cn(
                  "whitespace-nowrap",
                  step.id === activeStep ? "text-white" : "text-neutral-900"
                )}>{step.title}</span>
              </button>
            </div>
          ))}
        </div>

        {/* Content Area - Constrained Width */}
        <div className="w-full max-w-7xl mx-auto px-4 pt-16">
          <AnimatePresence mode="wait">
            {currentStepData && (
              <motion.div
                key={currentStepData.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                className="grid w-full grid-cols-1 gap-10 md:grid-cols-2"
              >
                {/* Image - left aligned, larger */}
                <div className="flex justify-start">
                  <div className="relative w-[400px] h-[260px] overflow-hidden rounded-lg md:w-[480px] md:h-[320px]">
                    <Image
                      src={currentStepData.image}
                      alt={currentStepData.title}
                      fill
                      className="object-cover"
                      priority
                    />
                  </div>
                </div>

                {/* Features + Button - right aligned */}
                <div className="flex flex-col justify-center space-y-8 text-left pl-8">
                  <ul className="list-disc space-y-4 pl-5 text-base text-white">
                    {currentStepData.features.map((feature, idx) => (
                      <li key={idx}>{feature}</li>
                    ))}
                  </ul>
                  <div>
                    <Button className="rounded-full bg-[#27a4d3] px-8 py-3 text-base font-semibold text-white hover:bg-[#1e8ac7] shadow-md">
                      {currentStepData.buttonText}
                    </Button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}