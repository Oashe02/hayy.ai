"use client"

import { useState } from "react"
import { Swiper, SwiperSlide } from "swiper/react"
import { Navigation, Autoplay, Pagination } from "swiper/modules"
import { motion } from "framer-motion"
import Image from "next/image"
import { ChevronLeft, ChevronRight, Home, Users, Zap, Headphones } from "lucide-react"
import { AuroraBackground } from "../ui/aurora-background"
import "swiper/css"
import "swiper/css/navigation"
import "swiper/css/pagination"

interface CarouselItem {
  id: number
  title: string
  description: string
  image: string
  gradient: string
  bgColor: string
}

const carouselData: CarouselItem[] = [
  {
    id: 1,
    title: "Early Access Benefits",
    description:
      "Get exclusive access to cutting-edge AI features before anyone else. Be among the first to experience revolutionary technology.",
    image: "https://d33609liqwio9r.cloudfront.net/2025-07-23T13:52:59.329Z-smart_home.jpg",
    gradient: "from-blue-600 to-purple-600",
    bgColor: "bg-gradient-to-br from-blue-50/80 to-purple-50/80",
  },
  {
    id: 2,
    title: "6 Months Free Premium Access",
    description:
      "Enjoy full premium features with advanced integrations and unlimited usage for six months completely free.",
    image: "https://d33609liqwio9r.cloudfront.net/2025-07-23T13:53:50.561Z-home2.jpg",
    gradient: "from-green-600 to-teal-600",
    bgColor: "bg-gradient-to-br from-green-50/80 to-teal-50/80",
  },
  {
    id: 3,
    title: "Priority Onboarding & Support",
    description:
      "Get dedicated support and personalized onboarding experience with our expert team guiding you every step.",
    image: "https://d33609liqwio9r.cloudfront.net/2025-07-23T13:54:37.580Z-home3.jpg",
    gradient: "from-indigo-600 to-blue-600",
    bgColor: "bg-gradient-to-br from-indigo-50/80 to-blue-50/80",
  },
  {
    id: 4,
    title: "Exclusive Community Access",
    description: "Join our private community of early adopters and industry leaders to network and share insights.",
    image: "https://d33609liqwio9r.cloudfront.net/2025-07-23T12:40:53.149Z-agent_broker2.jpg",
    gradient: "from-purple-600 to-pink-600",
    bgColor: "bg-gradient-to-br from-purple-50/80 to-pink-50/80",
  },
]

const iconMap = {
  1: Home,
  2: Zap,
  3: Headphones,
  4: Users,
}

export default function HayyCarousel() {
  const [activeIndex, setActiveIndex] = useState(0)

  return (
    <AuroraBackground className="min-h-screen">
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 py-16">
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white mb-6">
            Join the{" "}
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Hayy.AI</span>{" "}
            Early Access Program
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
            {"We're launching with a select group of users and partners to shape the future together."}
          </p>
        </motion.div>

        {/* Carousel Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative"
        >
          <Swiper
            modules={[Navigation, Autoplay, Pagination]}
            spaceBetween={30}
            slidesPerView={1}
            navigation={{
              prevEl: ".swiper-button-prev-custom",
              nextEl: ".swiper-button-next-custom",
            }}
            pagination={{
              clickable: true,
              bulletClass: "swiper-pagination-bullet-custom",
              bulletActiveClass: "swiper-pagination-bullet-active-custom",
            }}
            autoplay={{
              delay: 4000,
              disableOnInteraction: false,
            }}
            onSlideChange={(swiper) => setActiveIndex(swiper.activeIndex)}
            breakpoints={{
              640: {
                slidesPerView: 1,
                spaceBetween: 20,
              },
              768: {
                slidesPerView: 2,
                spaceBetween: 30,
              },
              1024: {
                slidesPerView: 3,
                spaceBetween: 40,
              },
            }}
            className="pb-4"
          >
            {carouselData.map((item, index) => {
              const IconComponent = iconMap[item.id as keyof typeof iconMap]

              return (
                <SwiperSlide key={item.id}>
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className={`relative overflow-hidden rounded-3xl shadow-2xl hover:shadow-3xl transition-all duration-500 transform hover:-translate-y-2 ${item.bgColor} border border-white/30 backdrop-blur-sm h-[520px] flex flex-col`}
                  >
                    {/* Card Header with Icon */}
                    <div
                      className={`absolute top-6 left-6 p-3 rounded-2xl bg-gradient-to-r ${item.gradient} text-white shadow-lg z-10`}
                    >
                      <IconComponent className="w-8 h-8" />
                    </div>

                    {/* Image Section - Fixed Height */}
                    <div className="relative h-64 overflow-hidden flex-shrink-0">
                      <Image
                        src={item.image || "/placeholder.svg"}
                        alt={item.title}
                        fill
                        className="object-cover transition-transform duration-700 hover:scale-110"
                      />
                      <div className={`absolute inset-0 bg-gradient-to-t ${item.gradient} opacity-20`} />
                    </div>

                    {/* Content Section - Flexible Height */}
                    <div className="p-8 flex-1 flex flex-col justify-between">
                      <div>
                        <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 leading-tight line-clamp-2">
                          {item.title}
                        </h3>
                        <p className="text-gray-600 dark:text-gray-300 leading-relaxed text-base line-clamp-4">
                          {item.description}
                        </p>
                      </div>

                      {/* CTA Button - Always at bottom */}
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className={`mt-6 px-6 py-3 bg-gradient-to-r ${item.gradient} text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 w-full`}
                      >
                        Learn More
                      </motion.button>
                    </div>

                    {/* Decorative Elements */}
                    <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-white/10 to-transparent rounded-bl-full" />
                    <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-tr from-white/10 to-transparent rounded-tr-full" />
                  </motion.div>
                </SwiperSlide>
              )
            })}
          </Swiper>

          {/* Custom Navigation Buttons */}
          <button className="swiper-button-prev-custom absolute left-4 top-1/2 -translate-y-1/2 z-10 w-12 h-12 bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm rounded-full shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center text-gray-700 dark:text-gray-300 hover:text-blue-600 hover:scale-110">
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button className="swiper-button-next-custom absolute right-4 top-1/2 -translate-y-1/2 z-10 w-12 h-12 bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm rounded-full shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center text-gray-700 dark:text-gray-300 hover:text-blue-600 hover:scale-110">
            <ChevronRight className="w-6 h-6" />
          </button>
        </motion.div>

        {/* Bottom CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-16"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-12 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold text-xl rounded-2xl shadow-2xl hover:shadow-3xl transition-all duration-300"
          >
            Join Early Access Program
          </motion.button>
        </motion.div>
      </div>
    </AuroraBackground>
  )
}
