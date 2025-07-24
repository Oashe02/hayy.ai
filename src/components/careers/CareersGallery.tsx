"use client";

import React, { useState } from "react";
import Image from "next/image";
import { CardContainer, CardBody, CardItem } from "@/components/ui/3d-card";
import { cn } from "@/lib/utils";
import { SparklesCore } from "@/components/ui/sparkles"; // Add this import
import { LayoutGrid } from "@/components/ui/layout-grid";

interface CareersGalleryProps {
	boldImageUrl: string;
	boldImageAlt: string;
	photos: {
		url: string;
		alt: string;
	}[];
  titlePart1: string;
  titlePart2: string;
  description: string; 
}

export const CareersGallery: React.FC<CareersGalleryProps> = ({
	boldImageUrl,
	boldImageAlt,
	photos,
  titlePart1,
  titlePart2,
  description,
}) => {
	const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  // Map photos to Aceternity LayoutGrid cards
  const cards = photos.map((photo, idx) => ({
    id: idx,
    thumbnail: photo.url,
    className: "aspect-[4/3] rounded-2xl overflow-hidden cursor-pointer",
    content: (
      <div className="text-white text-lg font-semibold px-2 py-1">
        {photo.alt}
      </div>
    ),
  }));

  return (
    <section className="relative bg-black px-4 py-12 overflow-hidden">
      {/* Sparkle background */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <SparklesCore
          id="careers-gallery-sparkles"
          background="#000000" // <-- set to true black
          minSize={0.7}
          maxSize={1.4}
          particleDensity={40}
          className="w-full h-full"
          particleColor="#a78bfa"
        />
      </div>
      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-3xl font-bold md:text-4xl">
            <span className="text-white">{titlePart1}</span>
            <span className="text-purple-400">{titlePart2}</span>
          </h2>
          <p className="mx-auto max-w-2xl text-gray-300">
           {description}
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Left side - Feature image with 3D effect */}
          <div className="lg:col-span-1">
            <CardContainer
              className="h-[400px] w-full lg:h-[500px]"
              containerClassName="py-0"
            >
              <CardBody className="group relative h-full w-full overflow-hidden rounded-2xl">
                <CardItem
                  translateZ="50"
                  className="h-full w-full overflow-hidden rounded-2xl"
                >
                  <div className="absolute inset-0 z-10 bg-gradient-to-r from-purple-500/20 to-pink-500/20 blur-lg transition-all duration-500"></div>
                  <div className="relative h-full w-full overflow-hidden rounded-2xl border border-purple-400/30 transition-all duration-500 hover:border-purple-300/50">
                    <Image
                      src={boldImageUrl}
                      alt={boldImageAlt}
                      fill
                      className="object-cover"
                    />
                  </div>
                </CardItem>
              </CardBody>
            </CardContainer>
          </div>

          {/* Right side - Aceternity LayoutGrid */}
          <div className="lg:col-span-2">
            <LayoutGrid cards={cards} />
          </div>
        </div>
      </div>
    </section>
  );
};
