"use client";
import React from "react";

export default function TestimonialsSection() {
  return (
    <section className="pt-24 pb-16 mb-16 bg-black">
      <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-8">
        {/* Image on the left */}
        <img
          src="/assets/our-culture/testimonial.webp" // <-- replace with your testimonial image path
          alt="Testimonial"
          className="w-full md:w-1/2 h-80 object-cover rounded-xl"
        />
        {/* Text on the right */}
        <div className="w-full md:w-1/2">
          <h2 className="mb-4 text-3xl font-bold text-purple-400 text-center md:text-left sm:text-4xl lg:text-5xl">
            What People Say
          </h2>
          <p className="text-lg sm:text-xl text-gray-100 text-center md:text-left font-medium">
            “What surprised me most is how I was trusted to lead an AI micro-project—on day one.”
          </p>
        </div>
      </div>
    </section>
  );
}