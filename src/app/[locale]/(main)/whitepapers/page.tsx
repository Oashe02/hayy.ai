
"use client";
import { motion } from "framer-motion";
import CTA from "@/components/CTA/cta";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import React from "react";
import Image from "next/image";
import { Boxes } from "@/components/ui/background-boxes";
import { useTranslations } from "next-intl";

// Define TypeScript interfaces for translation data
interface ImageData {
  src: string;
  alt: string;
}

interface WhitepaperItem {
  title: string;
  description: string;
  file: string;
  image: ImageData;
}

interface WhitepapersPageData {
  hero: {
    badge: string;
    title: string;
    description: string;
    image: ImageData;
  };
  introduction: {
    title: string;
    description: string;
    whatAre: {
      title: string;
      description: string;
    };
    whyMatter: {
      title: string;
      description: string;
      items: string[];
    };
  };
  featured: {
    title: string;
    items: WhitepaperItem[];
  };
  commentedSection: {
    image: ImageData;
  };
}

export default function WhitepapersGuide() {
  const t = useTranslations();
  const data = t.raw("WhitepapersPage");

  return (
    <>
      <section
        className="relative flex min-h-[calc(100vh-85px)] w-full items-center justify-center bg-[#040711] px-4 text-white sm:px-8"
        dir={t("locale") === "ar" ? "rtl" : "ltr"}
      >
        <div className="absolute inset-0 z-0 overflow-hidden">
          <Boxes />
        </div>
        <div className="relative z-10 max-w-5xl text-center">
          <div className="mb-6 inline-flex items-center justify-center gap-2 rounded-full border border-[#2b2f36] bg-gray-900 px-4 py-1.5 text-sm font-medium text-purple-500">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-4 w-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 4v16m8-8H4"
              />
            </svg>
            {data.hero.badge}
          </div>
          <h2
            className="mb-4 text-4xl font-bold text-purple-500 sm:text-5xl"
            dangerouslySetInnerHTML={{
              __html: data.hero.title.replace(
                "&",
                '<span className="text-purple-500">&</span>',
              ),
            }}
          />
          <p className="mx-auto max-w-3xl text-lg text-gray-300">
            {data.hero.description}
          </p>
        </div>
      </section>

      {/* Commented Section */}
      {/* <section className="w-full bg-black px-4 sm:px-8 md:px-16 py-20">
        <div className="max-w-7xl mx-auto">
          <div className="rounded-3xl overflow-hidden">
            <img
              src={data.commentedSection.image.src}
              alt={data.commentedSection.image.alt}
              className="w-full h-auto object-cover"
            />
          </div>
        </div>
      </section> */}

      <section className="relative flex w-full flex-col items-center justify-center bg-[#040711] px-4 pt-20 sm:px-8 lg:px-20">
        <div className="relative h-[400px] w-full max-w-5xl overflow-hidden rounded-2xl shadow-xl sm:h-[450px]">
          <Image
            src={data.hero.image.src}
            alt={data.hero.image.alt}
            fill
            className="object-cover"
            priority
          />
        </div>
      </section>

      <section className="w-full bg-[#040711] px-4 py-10 text-white sm:px-8 md:px-16">
        <div className="mx-auto flex h-full max-w-6xl flex-col justify-center gap-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true }}
          >
            <h1
              className="text-3xl font-bold sm:text-4xl md:text-5xl"
              dangerouslySetInnerHTML={{
                __html: data.introduction.title.replace(
                  "Klugsys",
                  '<span className="text-purple-500">Klugsys</span>',
                ),
              }}
            />
            <p className="mx-auto max-w-3xl text-base leading-relaxed sm:text-lg md:text-xl">
              {data.introduction.description}
            </p>
          </motion.div>

          <div className="mx-auto max-w-4xl space-y-4 text-left text-base sm:text-lg">
            <div>
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                viewport={{ once: true }}
              >
                <h2 className="mb-1 text-lg font-semibold sm:text-xl">
                  {data.introduction.whatAre.title}
                </h2>
                <p
                  dangerouslySetInnerHTML={{
                    __html: data.introduction.whatAre.description.replace(
                      "<strong>Guides</strong>",
                      '<strong className="text-purple-500">Guides</strong>',
                    ),
                  }}
                />
              </motion.div>
            </div>

            <div>
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                viewport={{ once: true }}
              >
                <h2 className="mb-1 text-lg font-semibold sm:text-xl">
                  {data.introduction.whyMatter.title}
                </h2>
                <p>{data.introduction.whyMatter.description}</p>
                <ul className="ml-4 mt-2 list-inside list-disc space-y-1">
                  {data.introduction.whyMatter.items.map((item: string, index: number) => (
                    <li key={index}>{item}</li>
                  ))}
                </ul>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      <section className="w-full bg-[#040711] px-4 py-20 text-zinc-900 sm:px-8 md:px-16">
        <div className="mx-auto max-w-6xl space-y-20">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true }}
          >
            <h2
              className="mb-12 text-center text-2xl font-bold text-white sm:text-3xl md:text-4xl"
              dangerouslySetInnerHTML={{
                __html: data.featured.title.replace(
                  /<span>(.*?)<\/span>/g,
                  '<span className="text-purple-500">$1</span>',
                ),
              }}
            />
          </motion.div>

          {data.featured.items.map((item: WhitepaperItem, index: number) => (
            <div
              key={index}
              className={`flex flex-col lg:flex-row ${
                index % 2 !== 0 ? "lg:flex-row-reverse" : ""
              } transform overflow-hidden rounded-2xl bg-gray-900 text-white shadow-lg transition duration-300 hover:scale-[1.02] hover:shadow-2xl`}
            >
              <div className="group relative min-h-[250px] w-full overflow-hidden bg-black lg:w-1/3">
                <img
                  src={item.image.src}
                  alt={item.image.alt}
                  className="absolute inset-0 h-full w-full object-cover transition duration-300 group-hover:brightness-75"
                />
              </div>
              <div className="flex w-full flex-col justify-center gap-4 p-6 sm:p-8 lg:w-2/3">
                <h3 className="text-xl font-bold sm:text-2xl">{item.title}</h3>
                <p className="text-sm text-zinc-400 sm:text-base">{item.description}</p>
                
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* <CTA /> */}
    </>
  );
}