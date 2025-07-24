"use client";

import { motion } from "framer-motion";
import { GlowingEffect } from "@/components/services/ui/glowing-effect";

export default function DatenschutzPage() {
    return (
        <div className="min-h-screen bg-black flex flex-col items-center justify-center px-2 py-10">
            <motion.section
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, type: "spring", bounce: 0.3 }}
                className="relative w-full max-w-5xl rounded-3xl bg-[#10131a]/90  p-0 md:p-0 overflow-hidden"
            >
                {/* Glowing Effect - clipped to border radius */}
                <div className="pointer-events-none absolute inset-0 z-0 rounded-3xl overflow-hidden">
                    <GlowingEffect
                        proximity={100}
                        spread={120}
                        blur={4}
                        movementDuration={1.5}
                        borderWidth={5}
                    />
                </div>
                <h1 className="relative z-10 text-center text-4xl md:text-5xl font-extrabold text-white tracking-tight py-8 bg-gradient-to-r from-purple-700/80 via-purple-500/60 to-purple-700/80 rounded-t-3xl shadow-md">
                    Privacy Policy
                </h1>
                <div className="relative z-10 flex flex-col gap-8 p-6 md:p-10">
                    <InfoBlock
                        title="1. Responsible Entity"
                        lines={[
                            "The responsible entity for data processing on this website is:",
                            "Klugsys UG (haftungsbeschränkt)",
                            "Am Ritzerfelder Hof 12",
                            "52134, Herzogenrath, Deutschland",
                            "Email: info@klugsys.com",
                        ]}
                    />
                    <InfoBlock
                        title="2. Collection and Processing of Personal Data"
                        lines={[
                            "We collect and process your personal data only if legally permitted or if you have consented.",
                        ]}
                    />
                    <InfoBlock
                        title="3. Contact Form"
                        lines={[
                            "If you send us inquiries via the contact form, your information including contact details provided in the form will be stored for the purpose of processing your request and for follow-up questions. We do not share this data without your consent.",
                        ]}
                    />
                    <InfoBlock
                        title="4. Cookies"
                        lines={[
                            "Our website uses cookies. Some cookies are essential, others help us improve the site. You can change your cookie settings at any time.",
                        ]}
                    />
                    <InfoBlock
                        title="5. Your Rights"
                        lines={[
                            "You have the right to access, rectification, erasure, restriction of processing, data portability, and objection. You also have the right to lodge a complaint with the relevant data protection authority.",
                        ]}
                    />
                    <InfoBlock
                        title="6. SSL/TLS Encryption"
                        lines={[
                            "This website uses SSL encryption for security and to protect the transmission of confidential content.",
                        ]}
                    />
                    <InfoBlock
                        title="7. Changes"
                        lines={[
                            "We reserve the right to modify this privacy policy to comply with current legal requirements.",
                        ]}
                    />
                    <div className="text-right text-sm text-gray-400 mt-4">
                        Last updated: 19.04.2025
                    </div>
                </div>
            </motion.section>
        </div>
    );
}

// Helper component for info blocks
function InfoBlock({ title, lines }: { title: string; lines: string[] }) {
    return (
        <div>
            <div className="font-semibold text-purple-300 mb-1 text-lg">{title}</div>
            {lines.map((line, i) => (
                <div key={i} className="text-gray-200 text-base leading-relaxed">{line}</div>
            ))}
        </div>
    );
}