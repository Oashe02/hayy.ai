"use client"

import { motion } from "framer-motion"
import { AuroraBackground } from "../ui/aurora-background"

export default function MobileAppSection() {
    return (
        <AuroraBackground className="min-h-screen">
            <div className="relative z-10 w-full max-w-7xl mx-auto px-4 py-16">
                <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[80vh]">
                    {/* Left Content */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        className="space-y-8"
                    >
                        <div className="space-y-6">
                            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white leading-tight">
                                Your AI Real Estate Partner —{" "}
                                <span className="bg-gradient-to-r from-teal-600 to-blue-600 bg-clip-text text-transparent">
                                    Now in Your Pocket
                                </span>
                            </h1>

                            <p className="text-xl text-gray-600 dark:text-gray-300 leading-relaxed max-w-lg">
                                Search smarter, connect faster, and manage listings on the go with the Hayy.AI app.
                            </p>
                        </div>

                        {/* App Store Buttons */}
                        <div className="flex flex-col sm:flex-row gap-4">
                            <motion.a href="#" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="inline-block">
                                <div className="bg-black rounded-lg px-8 py-4 flex items-center space-x-4 hover:bg-gray-800 transition-colors">
                                    <div className="w-10 h-10 flex items-center justify-center">
                                        {/* Official Google Play SVG with color */}
                                        <svg className="w-8 h-8" viewBox="0 0 512 512">
                                            <polygon fill="#34A853" points="47,0 447,256 47,512" />
                                            <polygon fill="#4285F4" points="47,0 447,256 47,512 256,256" />
                                            <polygon fill="#FBBC05" points="447,256 47,512 256,256" />
                                            <polygon fill="#EA4335" points="47,0 256,256 447,256" />
                                        </svg>
                                    </div>
                                    <div className="text-left">
                                        <div className="text-sm text-gray-300">GET IT ON</div>
                                        <div className="text-xl font-semibold text-white">Google Play</div>
                                    </div>
                                </div>
                            </motion.a>

                            <motion.a href="#" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="inline-block">
                                <div className="bg-black rounded-lg px-8 py-4 flex items-center space-x-4 hover:bg-gray-800 transition-colors">
                                    <div className="w-10 h-10 flex items-center justify-center">
                                        <svg className="w-8 h-8 text-white" viewBox="0 0 24 24" fill="currentColor">
                                            <path d="M18.71,19.5C17.88,20.74 17,21.95 15.66,21.97C14.32,22 13.89,21.18 12.37,21.18C10.84,21.18 10.37,21.95 9.1,22C7.79,22.05 6.8,20.68 5.96,19.47C4.25,17 2.94,12.45 4.7,9.39C5.57,7.87 7.13,6.91 8.82,6.88C10.1,6.86 11.32,7.75 12.11,7.75C12.89,7.75 14.37,6.68 15.92,6.84C16.57,6.87 18.39,7.1 19.56,8.82C19.47,8.88 17.39,10.1 17.41,12.63C17.44,15.65 20.06,16.66 20.09,16.67C20.06,16.74 19.67,18.11 18.71,19.5M13,3.5C13.73,2.67 14.94,2.04 15.94,2C16.07,3.17 15.6,4.35 14.9,5.19C14.21,6.04 13.07,6.7 11.95,6.61C11.8,5.46 12.36,4.26 13,3.5Z" />
                                        </svg>
                                    </div>
                                    <div className="text-left">
                                        <div className="text-sm text-gray-300">Download on the</div>
                                        <div className="text-xl font-semibold text-white">App Store</div>
                                    </div>
                                </div>
                            </motion.a>
                        </div>
                    </motion.div>

                    {/* Right Content - Phone Mockup */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="relative flex justify-center items-center"
                    >
                        <div className="absolute inset-0 flex items-center justify-center">
                            {/* Half-circle "bull" background - covers 90% of phone height */}
                            <div
                                className="absolute bottom-0 left-1/2 transform -translate-x-1/2 bg-teal-400 rounded-t-full"
                                style={{
                                    width: "480px", // increased width for better coverage
                                    height: "522px", // keep height as is
                                    zIndex: 0,
                                }}
                            ></div>
                            {/* Dotted Pattern */}
                            {/* <div className="absolute top-0 right-0 w-32 h-32 opacity-30">
        <div className="grid grid-cols-8 gap-2 h-full">
            {Array.from({ length: 64 }).map((_, i) => (
                <div key={i} className="w-1 h-1 bg-gray-400 dark:bg-gray-600 rounded-full"></div>
            ))}
        </div>
    </div> */}

                        </div>

                        {/* Phone Mockup */}
                        <div className="relative z-10">
                            <motion.div
                                initial={{ y: 20 }}
                                animate={{ y: 0 }}
                                transition={{ duration: 1, delay: 0.5, repeat: Number.POSITIVE_INFINITY, repeatType: "reverse" }}
                                className="relative"
                            >
                                {/* Phone Frame */}
                                <div className="relative w-72 h-[580px] bg-gray-900 rounded-[3rem] p-2 shadow-2xl">
                                    {/* Screen */}
                                    <div className="w-full h-full bg-black rounded-[2.5rem] relative overflow-hidden">
                                        {/* Notch */}
                                        <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-32 h-6 bg-gray-900 rounded-b-2xl z-10"></div>

                                        {/* Screen Content */}
                                        <div className="absolute inset-0 bg-gradient-to-br from-gray-900 to-black">
                                            {/* Status Bar */}
                                            <div className="flex justify-between items-center px-6 pt-8 pb-4 text-white text-sm">
                                                <span>9:41</span>
                                                <div className="flex space-x-1">
                                                    <div className="w-4 h-2 bg-white rounded-sm"></div>
                                                    <div className="w-4 h-2 bg-white rounded-sm"></div>
                                                    <div className="w-4 h-2 bg-white rounded-sm"></div>
                                                </div>
                                            </div>

                                            {/* App Interface Preview */}
                                            <div className="px-6 space-y-4">
                                                <div className="h-8 bg-gradient-to-r from-teal-500 to-blue-500 rounded-lg opacity-80"></div>
                                                <div className="space-y-2">
                                                    <div className="h-4 bg-gray-700 rounded w-3/4"></div>
                                                    <div className="h-4 bg-gray-700 rounded w-1/2"></div>
                                                </div>
                                                <div className="grid grid-cols-2 gap-3">
                                                    <div className="h-20 bg-gray-800 rounded-lg"></div>
                                                    <div className="h-20 bg-gray-800 rounded-lg"></div>
                                                </div>
                                                <div className="space-y-2">
                                                    <div className="h-3 bg-gray-700 rounded w-full"></div>
                                                    <div className="h-3 bg-gray-700 rounded w-4/5"></div>
                                                    <div className="h-3 bg-gray-700 rounded w-3/5"></div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Phone Shadow */}
                                <div className="absolute inset-0 bg-black/20 rounded-[3rem] blur-xl transform translate-y-8 -z-10"></div>
                            </motion.div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </AuroraBackground>
    )
}
