"use client";

import { BackgroundBeams } from "../ui/background-beams";
import Image from "next/image";
import FeatureTabs from "./feature-tabs";
import FeatureCard from "./feature-card";
import { Home, ShieldCheck, MapPin, LayoutGrid } from "lucide-react";

export default function HeroSection() {
  return (
    <div className="relative w-full bg-white">
      {/* Hero Section */}
      <div className="relative flex min-h-[calc(100vh-85px)] w-full flex-col items-center justify-center bg-neutral-950 px-4 pt-16 pb-0 overflow-hidden">
        <BackgroundBeams />

        {/* Background Image */}
        <div className="absolute right-0 top-0 bottom-0 w-[42%] z-0 hidden md:block">
          <div className="relative w-full h-[calc(100vh+120px)]">
            <Image
              src="https://d33609liqwio9r.cloudfront.net/2025-07-23T08:12:53.651Z-Rectangle%2058.png"
              alt="AI companion for real estate"
              fill
              className="object-cover object-left"
              priority
            />
          </div>
        </div>

        {/* Top Content Section */}
        <div className="relative z-10 grid w-full max-w-[1500px] px-4 sm:px-6 lg:px-12 grid-cols-1 items-center gap-20 py-12 md:grid-cols-2 md:gap-24 md:py-24">
          {/* Left Section */}
          <div className="space-y-6 text-center md:text-left md:pr-16">
            <div className="relative inline-block max-w-full md:max-w-[780px] lg:max-w-[880px] xl:max-w-[1000px]">
              <h1 className="text-4xl font-bold text-white md:text-5xl lg:text-6xl leading-tight">
                Your AI Companion for Everything Real Estate
              </h1>
              <p className="text-lg text-neutral-400 md:text-xl mt-6 leading-[1.6]">
                It's your AI companion — thinking, listening, guiding, and delivering across your entire real estate journey.
              </p>
              <div className="absolute -left-8 -top-8 h-[calc(100%+64px)] w-16 border-l-4 border-t-4 border-b-4 border-white md:-left-12 md:-top-12 md:h-[calc(100%+96px)] md:w-24" />
            </div>
            <div className="pt-12 ml-20">
              <FeatureTabs />
            </div>
          </div>

          {/* Right Section - Mobile Image Only */}
          <div className="relative md:hidden">
            <div className="relative h-[400px] w-full">
              <Image
                src="https://d33609liqwio9r.cloudfront.net/2025-07-23T08:12:53.651Z-Rectangle%2058.png"
                alt="AI companion for real estate"
                fill
                className="object-cover rounded-lg"
                priority
              />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Cards */}
      <div className="relative z-20 -mt-[120px] w-full px-4 sm:px-6 lg:px-8 pb-12">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          <FeatureCard icon={Home} title="Home inspections" />
          <FeatureCard icon={ShieldCheck} title="Property insurance" />
          <FeatureCard icon={MapPin} title="Best location" />
          <FeatureCard icon={LayoutGrid} title="Lots & land" />
        </div>
      </div>
    </div>
  );
}

