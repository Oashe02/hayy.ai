


"use client";
import CTA from "@/components/CTA/cta";
import {
  CardBody,
  CardContainer,
  CardItem,
} from "@/components/services/3d-card";
import { Boxes } from "@/components/ui/background-boxes";
import Image from "next/image";
import { FaInstagram, FaFacebookF, FaWhatsapp } from "react-icons/fa";
import ImageGallerySection from "./gallery";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import Link from "next/link";

// Define TypeScript interfaces for translation data
interface ImageData {
  src: string;
  alt: string;
}

interface GalleryItem {
  src: string;
  alt: string;
  description: string;
}

interface CoreValueItem {
  number: string;
  title: string;
  description: string;
  image: ImageData;
}

interface LeadershipTeamItem {
  name: string;
  role: string;
  bio: string;
  image: ImageData;
}

interface PlaybookItem {
  title: string;
  description: string;
  image: ImageData;
}

interface AboutUsPageData {
  hero: {
    title: string;
    subtitle: string;
    description: string;
    button: string;
    image: ImageData;
  };
  mission: {
    title: string;
    mission: {
      label: string;
      description: string;
    };
    vision: {
      label: string;
      description: string;
    };
    images: ImageData[];
  };
  coreValues: {
    title: string;
    items: CoreValueItem[];
  };
  leadershipTeam: {
    title: string;
    subtitle: string;
    description: string;
    items: LeadershipTeamItem[];
  };
  playbook: {
    title: string;
    description: string;
    items: PlaybookItem[];
  };
  imageGallery: {
    title: string;
    data: GalleryItem[];
  };
}

export default function About() {
  const t = useTranslations();
  const data: AboutUsPageData = t.raw("AboutUsMain");

  const images = data.imageGallery.data.map((item: GalleryItem) => ({
    src: item.src,
    alt: item.alt,
    description: item.description,
  }));

  return (
    <>
      <section
        className="relative flex min-h-[calc(100vh-85px)] items-center justify-center overflow-hidden bg-black px-4 py-8 text-white"
        dir={t("locale") === "ar" ? "rtl" : "ltr"}
      >
        {/* Background Animation Layer */}
        <Boxes />

        {/* Radial Mask Overlay */}
        <div className="pointer-events-none absolute inset-0 z-0 h-full w-full [mask-image:radial-gradient(transparent,white)]" />

        {/* Content Section: Image + Text */}
        <div className="relative z-20 mx-auto flex max-w-7xl flex-col items-center justify-center gap-6 lg:flex-row">
          {/* Text Section */}
          <div className="w-full space-y-4 text-left lg:w-1/2">
            <h1 className="text-2xl font-bold leading-tight sm:text-3xl md:text-4xl">
              {data.hero.title}
            </h1>
            <h2
              className="text-xl font-semibold text-purple-500 sm:text-2xl md:text-3xl"
              dangerouslySetInnerHTML={{
                __html: data.hero.subtitle.replace(
                  "–",
                  '<br className="hidden sm:block" />',
                ),
              }}
            />
            <div className="space-y-3 text-sm text-white sm:text-base md:text-lg">
              <p>{data.hero.description}</p>
              <div className="flex flex-col items-center justify-center gap-4 pt-2 sm:flex-row md:justify-start">
                <Link href="/contact-us">
                  <Button className="rounded-full bg-white px-6 py-3 text-sm font-medium text-black transition hover:bg-gray-100 sm:text-base">
                    {data.hero.button}
                  </Button>
                </Link>
              </div>
            </div>
          </div>

          {/* Image Section */}
          <div className="w-full lg:w-1/2 lg:pl-4">
            <div className="relative h-[280px] sm:h-[360px] lg:h-[420px]">
              <Image
                src={data.hero.image.src}
                alt={data.hero.image.alt}
                width={500}
                height={500}
                className="h-full w-full object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#040711]">
        {/* Mission & Vision Section */}
        <section className="px-4 py-16 text-white sm:px-6">
          <div className="mx-auto flex max-w-5xl flex-col items-start gap-8 lg:flex-row">
            {/* Left: Card with Mission & Vision */}
            <div className="flex min-w-0 flex-1 flex-col gap-6">
              <h1
                className="mb-4 text-3xl font-bold sm:text-5xl"
                dangerouslySetInnerHTML={{
                  __html: data.mission.title.replace(
                    /<span>(.*?)<\/span>/g,
                    '<span className="text-purple-400">$1</span>',
                  ),
                }}
              />
              <div className="flex w-full flex-col gap-8 rounded-2xl bg-gray-900 p-6 shadow-lg sm:p-10">
                <div className="w-[80%]">
                  {/* Mission */}
                  <div>
                    <div className="mb-2 flex items-center gap-2">
                      <svg
                        width="22"
                        height="22"
                        fill="none"
                        viewBox="0 0 24 24"
                        className="text-gray-200"
                      >
                        <path
                          d="M12 2C6.48 2 2 6.48 2 12c0 5.52 4.48 10 10 10s10-4.48 10-10C22 6.48 17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8 0-4.41 3.59-8 8-8s8 3.59 8 8c0 4.41-3.59 8-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z"
                          fill="currentColor"
                        />
                      </svg>
                      <span className="text-xl font-semibold">{data.mission.mission.label}:</span>
                    </div>
                    <p className="text-sm leading-relaxed text-gray-200 sm:text-base">
                      {data.mission.mission.description}
                    </p>
                  </div>
                  {/* Vision */}
                  <div>
                    <div className="mb-2 mt-6 flex items-center gap-2">
                      <svg
                        width="22"
                        height="22"
                        fill="none"
                        viewBox="0 0 24 24"
                        className="text-gray-200"
                      >
                        <path
                          d="M12 2C6.48 2 2 6.48 2 12c0 5.52 4.48 10 10 10s10-4.48 10-10C22 6.48 17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8 0-4.41 3.59-8 8-8s8 3.59 8 8c0 4.41-3.59 8-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z"
                          fill="currentColor"
                        />
                      </svg>
                      <span className="text-xl font-semibold">{data.mission.vision.label}:</span>
                    </div>
                    <p className="text-sm leading-relaxed text-gray-200 sm:text-base">
                      {data.mission.vision.description}
                    </p>
                  </div>
                </div>
              </div>
            </div>
            {/* Right: Images stacked */}
            <div className="mt-8 flex w-full flex-col items-center gap-7 lg:mt-0 lg:w-auto">
              <div className="w-74 -ml-32 hidden h-64 items-center justify-center overflow-hidden rounded-xl bg-gray-900 sm:flex sm:h-72 sm:w-96">
                <CardContainer className="inter-var">
                  <CardBody className="group/card relative rounded-xl border-none bg-gray-900 p-8">
                    <CardItem translateZ="100" className="mt-auto w-full">
                      <Image
                        src={data.mission.images[0].src}
                        alt={data.mission.images[0].alt}
                        width={500}
                        height={500}
                        className="h-full w-full rounded-xl object-cover"
                      />
                    </CardItem>
                  </CardBody>
                </CardContainer>
              </div>
              <div className="mx-auto mt-2 flex h-36 w-36 items-center justify-center overflow-hidden rounded-2xl shadow-xl sm:h-52 sm:w-52">
                <Image
                  src={data.mission.images[1].src}
                  alt={data.mission.images[1].alt}
                  width={256}
                  height={192}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Core Values Section */}
        <section className="px-4 py-16 text-white sm:px-6 md:px-10">
          <div className="mx-auto max-w-5xl">
            <h1
              className="mb-10 text-3xl font-bold sm:mb-14 sm:text-4xl md:mb-16 md:text-5xl"
              dangerouslySetInnerHTML={{
                __html: data.coreValues.title.replace(
                  "Values",
                  '<span className="text-purple-400">Values</span>',
                ),
              }}
            />
            <div className="flex flex-col gap-16 sm:gap-20">
              {data.coreValues.items.map((item: CoreValueItem, index: number) => (
                <div
                  key={index}
                  className={`flex flex-col items-center gap-8 ${
                    index % 2 === 1 ? "md:flex-row-reverse" : "md:flex-row"
                  } md:gap-10 lg:gap-16`}
                >
                  <div className="w-full flex-1">
                    <div className="mb-2 flex items-center">
                      <span className="mr-2 text-2xl font-bold text-purple-400 sm:text-3xl">
                        {item.number} |
                      </span>
                      <span className="text-xl font-bold sm:text-2xl md:text-3xl">
                        {item.title}
                      </span>
                    </div>
                    <p className="max-w-xl text-sm text-gray-300 sm:text-base md:text-lg">
                      {item.description}
                    </p>
                  </div>
                  <div className="mt-6 flex w-full flex-1 justify-center md:mt-0">
                    <Image
                      src={item.image.src}
                      alt={item.image.alt}
                      width={500}
                      height={500}
                      className="w-108 h-72 rounded-xl bg-white/5 object-cover shadow-lg sm:h-40 sm:w-[32.4rem] md:h-48 md:w-[36rem]"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Leadership Team Section */}
        <section className="px-4 py-20 text-white sm:px-8">
          <div className="mx-auto max-w-6xl text-center">
            <div className="text-md mb-2 text-gray-400">{data.leadershipTeam.subtitle}</div>
            <h2
              className="mb-6 text-3xl font-bold sm:text-5xl"
              dangerouslySetInnerHTML={{
                __html: data.leadershipTeam.title.replace(
                  "Team",
                  '<span className="text-purple-400">Team</span>',
                ),
              }}
            />
            <p className="mx-auto mb-12 max-w-3xl text-base text-gray-300 sm:text-lg">
              {data.leadershipTeam.description}
            </p>
            <div className="grid min-h-[480px] grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-3">
              {data.leadershipTeam.items.map((item: LeadershipTeamItem, index: number) => (
                <div
                  key={index}
                  className="flex h-full flex-col items-center justify-start px-2 py-4"
                >
                  <img
                    src={item.image.src}
                    alt={item.image.alt}
                    className="mb-4 h-60 w-60 object-cover"
                  />
                  <div className="mb-1 text-center text-2xl font-bold sm:text-2xl">
                    {item.name}
                  </div>
                  <div className="mb-4 text-center text-lg font-semibold text-gray-300 sm:text-xl">
                    {item.role}
                  </div>
                  <div className="text-center text-white">{item.bio}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* KLUGSYS Playbook Section */}
        <section className="overflow-x-hidden px-4 py-20 text-white sm:px-8">
          <div className="mx-auto max-w-7xl">
            <h2
              className="mb-6 text-left text-3xl font-bold sm:text-5xl"
              dangerouslySetInnerHTML={{
                __html: data.playbook.title.replace(
                  "KLUGSYS",
                  '<span className="text-purple-400">KLUGSYS</span>',
                ),
              }}
            />
            <p className="mb-12 max-w-4xl text-left text-base text-gray-300 sm:text-lg">
              {data.playbook.description}
            </p>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-10">
              {data.playbook.items.map((item: PlaybookItem, index: number) => (
                <div
                  key={index}
                  className="mx-auto flex w-full max-w-full flex-col overflow-hidden rounded-xl bg-gray-900 transition-all duration-300 hover:-translate-y-1 hover:bg-gray-700 hover:shadow-2xl md:flex-row"
                >
                  <div className="flex h-32 w-full items-center justify-center bg-[#232323] md:aspect-square md:h-auto md:w-1/3">
                    <img
                      src={item.image.src}
                      alt={item.image.alt}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="flex w-full flex-col justify-between p-6 md:w-2/3">
                    <div>
                      <div className="mb-2 text-lg font-bold">{item.title}</div>
                      <div className="mb-4 text-sm text-gray-300">{item.description}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Image Gallery Section (Commented Out) */}
        {/* <ImageGallerySection title={data.imageGallery.title} images={images} /> */}

        {/* CTA Section (Commented Out) */}
        {/* <CTA /> */}
      </section>
    </>
  );
}