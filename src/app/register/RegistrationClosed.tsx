"use client";

import Link from "next/link";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { XCircle, Home } from "lucide-react";
import { useState, useRef } from "react";

export default function RegistrationClosed() {
    const [isHovered, setIsHovered] = useState(false);
    const cardRef = useRef<HTMLDivElement>(null);

    // Mouse tracking for card tilt
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [5, -5]), {
        stiffness: 300,
        damping: 30
    });
    const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-5, 5]), {
        stiffness: 300,
        damping: 30
    });

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!cardRef.current) return;

        const rect = cardRef.current.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;

        mouseX.set((e.clientX - centerX) / rect.width);
        mouseY.set((e.clientY - centerY) / rect.height);
    };

    const handleMouseLeave = () => {
        mouseX.set(0);
        mouseY.set(0);
        setIsHovered(false);
    };

    return (
        <div className="relative min-h-screen overflow-hidden bg-black flex items-center justify-center p-4">
            {/* Cursor-following gradient */}
            <motion.div
                className="fixed inset-0 pointer-events-none"
                animate={{
                    background: isHovered
                        ? "radial-gradient(600px circle at var(--mouse-x) var(--mouse-y), rgba(239, 68, 68, 0.08), transparent 80%)"
                        : "transparent"
                }}
                transition={{ duration: 0.3 }}
            />

            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="max-w-lg w-full"
                style={{ perspective: 1000 }}
            >
                {/* Main Card with 3D tilt */}
                <motion.div
                    ref={cardRef}
                    style={{
                        rotateX,
                        rotateY,
                        transformStyle: "preserve-3d"
                    }}
                    onMouseMove={handleMouseMove}
                    onMouseEnter={() => setIsHovered(true)}
                    onMouseLeave={handleMouseLeave}
                    whileHover={{ scale: 1.02 }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                    className="bg-zinc-950 p-8 md:p-12 rounded-3xl border border-zinc-800 cursor-default"
                >
                    {/* Icon with bounce on hover */}
                    <motion.div
                        initial={{ scale: 0, rotate: -180 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{
                            delay: 0.2,
                            duration: 0.6,
                            ease: [0.34, 1.56, 0.64, 1]
                        }}
                        className="flex justify-center mb-8"
                    >
                        <div className="relative">
                            <motion.div
                                className="absolute inset-0 bg-red-500/20 rounded-full blur-xl"
                                animate={{
                                    scale: isHovered ? [1, 1.3, 1] : [1, 1.2, 1],
                                    opacity: isHovered ? [0.3, 0.6, 0.3] : [0.3, 0.5, 0.3]
                                }}
                                transition={{
                                    duration: isHovered ? 1 : 2,
                                    repeat: Infinity,
                                    ease: "easeInOut"
                                }}
                            />
                            <motion.div
                                className="relative bg-zinc-900 p-5 rounded-full border border-zinc-700"
                                whileHover={{
                                    scale: 1.1,
                                    rotate: [0, -10, 10, -10, 0],
                                    transition: { duration: 0.5 }
                                }}
                                whileTap={{ scale: 0.95 }}
                            >
                                <XCircle className="w-10 h-10 text-zinc-300" strokeWidth={1.5} />
                            </motion.div>
                        </div>
                    </motion.div>

                    {/* Heading with character animation */}
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3, duration: 0.6 }}
                        className="text-3xl md:text-4xl font-bold mb-4 text-white text-center"
                    >
                        {"Registration Closed".split("").map((char, i) => (
                            <motion.span
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.3 + i * 0.03 }}
                                whileHover={{
                                    y: -5,
                                    color: "#e5e5e5",
                                    transition: { duration: 0.2 }
                                }}
                                className="inline-block"
                            >
                                {char === " " ? "\u00A0" : char}
                            </motion.span>
                        ))}
                    </motion.h1>

                    {/* Description with reveal animation */}
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4, duration: 0.6 }}
                        whileHover={{ scale: 1.02 }}
                        className="text-zinc-400 leading-relaxed text-center mb-10 transition-colors hover:text-zinc-300"
                    >
                        Registration for this event has ended. Thank you for your interest — we&apos;ll announce future opportunities soon.
                    </motion.p>

                    {/* Action Button with magnetic effect */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5, duration: 0.6 }}
                    >
                        <Link href="/">
                            <motion.div
                                className="group relative w-full bg-white hover:bg-zinc-100 text-black px-6 py-4 rounded-2xl transition-all duration-300 font-semibold flex items-center justify-center gap-2 overflow-hidden"
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                transition={{ type: "spring", stiffness: 400, damping: 17 }}
                            >
                                <motion.div
                                    className="absolute inset-0 bg-gradient-to-r from-zinc-50 via-white to-zinc-50"
                                    initial={{ x: "-100%" }}
                                    whileHover={{ x: "100%" }}
                                    transition={{ duration: 0.6, ease: "easeInOut" }}
                                />
                                <motion.div
                                    whileHover={{ rotate: -15, scale: 1.1 }}
                                    transition={{ type: "spring", stiffness: 300 }}
                                >
                                    <Home className="w-5 h-5 relative z-10" />
                                </motion.div>
                                <span className="relative z-10">Return to Home</span>
                            </motion.div>
                        </Link>
                    </motion.div>
                </motion.div>

                {/* Footer with fade pulse */}
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.7, duration: 0.6 }}
                    whileHover={{
                        scale: 1.05,
                        color: "#71717a"
                    }}
                    className="text-center text-zinc-600 text-sm mt-6 cursor-default transition-colors"
                >
                    Stay tuned for updates
                </motion.p>
            </motion.div>
        </div>
    );
}