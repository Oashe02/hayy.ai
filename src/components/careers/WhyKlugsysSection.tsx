"use client";

import React, { useRef, useState } from "react";
import { motion, useInView } from "motion/react";
import { Users, Zap, Globe, Rocket, ChevronRight } from "lucide-react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { BackgroundBeams } from "@/components/ui/background-beams";
import whyklug1 from "@/../public/assets/careers/whyklug1.webp";
import whyklug2 from "@/../public/assets/careers/whyklug2.webp";
import whyklug3 from "@/../public/assets/careers/whyklug3.webp";
import whyklug4 from "@/../public/assets/careers/whyklug4.jpg";

interface WhyKlugsysSectionProps {
	title: string;
	highlight: string;
  button: string;
	cards: {
		totalOwnership: { title: string; description: string };
		workMatters: { title: string; description: string };
		freedomToBuild: { title: string; description: string };
		globalWork: { title: string; description: string };
	};
}

export const WhyKlugsysSection: React.FC<WhyKlugsysSectionProps> = ({
	title,
	highlight,
  button,
	cards,
}) => {

  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: false, margin: "-100px" });
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  const cardsData = [
    {
      image: whyklug1,
      title: cards.totalOwnership.title,
      description: cards.totalOwnership.description,
      delay: 0.2,
      color: "from-purple-600 to-blue-600"
    },
    {
      image: whyklug2,
      title: cards.workMatters.title,
      description: cards.workMatters.description,
      delay: 0.3,
      color: "from-pink-600 to-rose-600"
    },
    {
      image: whyklug4,
      title: cards.freedomToBuild.title,
      description: cards.freedomToBuild.description,
      delay: 0.4,
      color: "from-blue-600 to-cyan-600"
    },
    {
      image: whyklug3,
      title: cards.globalWork.title,
      description: cards.globalWork.description,
      delay: 0.5,
      color: "from-violet-600 to-purple-600"
    }
  ];

  return (
    <section 
      ref={sectionRef}
      className="relative overflow-hidden bg-black py-24 px-4 md:py-32"
    >
      {/* Aceternity-style animated background */}
      <BackgroundBeams className="opacity-30" />
      
      {/* Section content */}
      <div className="relative z-10 mx-auto max-w-7xl">
        {/* Section header */}
        <div className="mx-auto max-w-3xl text-center mb-16">
          <motion.h2
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-purple-500 mt-4 mb-6"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            {title}{" "}
            <motion.span
              initial={{ backgroundPosition: "0% 50%" }}
              animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
              className="bg-white bg-clip-text text-transparent bg-size-200"
            >
              {highlight}
            </motion.span>
          </motion.h2>
        </div>

        {/* Enhanced 3D Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {cardsData.map((card, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50, rotateX: 10 }}
              animate={isInView ? 
                { opacity: 1, y: 0, rotateX: 0 } : 
                { opacity: 0, y: 50, rotateX: 10 }
              }
              transition={{ 
                duration: 0.7, 
                delay: card.delay,
                type: "spring",
                stiffness: 100
              }}
              whileHover={{ 
                y: -15,
                transition: { duration: 0.3 }
              }}
              onHoverStart={() => setHoveredCard(index)}
              onHoverEnd={() => setHoveredCard(null)}
              style={{ perspective: 1000 }}
              className="relative group"
            >
              {/* Card background with gradient border */}
              <div className={cn(
                "absolute inset-0 rounded-2xl bg-gradient-to-r",
                card.color,
                "opacity-0 group-hover:opacity-100 blur transition-opacity duration-500"
              )} />

              {/* Card content */}
              <div className="relative bg-[#24395766] rounded-2xl p-0 shadow-xl border border-gray-100 h-full flex flex-col justify-between transition-all duration-300 group-hover:shadow-2xl z-[400]">
                {/* Image on top */}
                <div className="w-full h-40 flex items-center justify-center rounded-t-2xl overflow-hidden border-b border-gray-800">
                  <Image
                    src={card.image}
                    alt={card.title}
                    width={200}
                    height={120}
                    className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105"
                    priority
                  />
                </div>
                {/* Text content */}
                <div className="p-6 flex flex-col flex-1">
                  <h3 className="text-lg font-bold text-white mb-2">{card.title}</h3>
                  <p className="text-gray-300 text-sm mb-4">{card.description}</p>
                  <motion.div 
                    className="mt-auto flex items-center text-sm font-medium text-purple-400 cursor-pointer"
                    animate={hoveredCard === index ? 
                      { x: 5 } : 
                      { x: 0 }
                    }
                    transition={{ duration: 0.2 }}
                  >
                    <span>{button}</span>
                    <ChevronRight className="ml-1 h-4 w-4" />
                  </motion.div>
                </div>
                {/* Animated corner accent */}
                <motion.div
                  className="absolute bottom-0 right-0 w-8 h-8 bg-purple-500 rounded-tl-xl rounded-br-xl"
                  initial={{ scale: 0 }}
                  animate={hoveredCard === index ? 
                    { scale: 1, rotate: 90 } : 
                    { scale: 0 }
                  }
                  transition={{ duration: 0.3 }}
                />
              </div>
              
              {/* 3D Floating Elements */}
              <div className="absolute -top-3 -right-3 z-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <motion.div
                  className={cn(
                    "w-6 h-6 rounded-full bg-gradient-to-r",
                    card.color
                  )}
                  animate={hoveredCard === index ? 
                    { y: [0, -10, 0], opacity: [0, 1, 0] } : 
                    { opacity: 0 }
                  }
                  transition={{ 
                    duration: 2,
                    repeat: Infinity,
                    repeatType: "loop" 
                  }}
                />
              </div>
              
              <div className="absolute -bottom-3 -left-3 z-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <motion.div
                  className={cn(
                    "w-4 h-4 rounded-full bg-gradient-to-r",
                    card.color
                  )}
                  animate={hoveredCard === index ? 
                    { y: [0, 10, 0], opacity: [0, 1, 0] } : 
                    { opacity: 0 }
                  }
                  transition={{ 
                    duration: 2, 
                    delay: 0.3,
                    repeat: Infinity,
                    repeatType: "loop" 
                  }}
                />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom line accent */}
        <motion.div 
          className="mx-auto mt-16 h-1 rounded-full bg-purple-500"
          initial={{ width: 0, opacity: 0 }}
          animate={isInView ? { width: "150px", opacity: 1 } : { width: 0, opacity: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
        />
      </div>
    </section>
  );
};

