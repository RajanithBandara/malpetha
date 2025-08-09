'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useInView, useAnimation } from 'framer-motion';
import Image from "next/image";

function AfterEvent() {
    const controls = useAnimation();
    const ref = useRef(null);
    const inView = useInView(ref, { once: true });
    const [imageLoaded, setImageLoaded] = useState(false);
    const [textPhase, setTextPhase] = useState(false);
    const [splitLayout, setSplitLayout] = useState(false);

    useEffect(() => {
        if (inView) {
            controls.start('visible');
            const timer = setTimeout(() => {
                if (!imageLoaded) {
                    setImageLoaded(true);
                }
            }, 3000);
            return () => clearTimeout(timer);
        }
    }, [controls, inView, imageLoaded]);

    useEffect(() => {
        if (imageLoaded) {
            setTimeout(() => {
                setTextPhase(true);
                setTimeout(() => {
                    setSplitLayout(true);
                }, 600);
            }, 800);
        }
    }, [imageLoaded]);

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                duration: 0.8,
                staggerChildren: 0.2,
            }
        }
    };

    return (
        <section
            ref={ref}
            className="relative py-32 px-6 md:px-20 bg-white overflow-hidden"
        >
            {/* Subtle background pattern */}
            <div className="absolute inset-0 opacity-5 pointer-events-none">
                <div className="absolute top-1/4 left-1/4 w-48 h-48 bg-black rounded-full blur-3xl"></div>
                <div className="absolute bottom-1/4 right-1/4 w-48 h-48 bg-black rounded-full blur-3xl"></div>
            </div>

            <motion.div
                variants={containerVariants}
                initial="hidden"
                animate={controls}
                className="relative max-w-7xl mx-auto"
            >
                <div className="text-center mb-20">
                    <motion.h2
                        className="text-5xl md:text-7xl font-bold mb-6 relative"
                    >
                        After the Final Curtain
                    </motion.h2>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                        transition={{ duration: 0.8, delay: 1.5 }}
                        className="text-xl font-light max-w-2xl mx-auto"
                    >
                        The echoes of our cultural celebration continue to resonate
                    </motion.p>
                </div>

                <div
                    className={`grid transition-all duration-1000 ${splitLayout ? 'grid-cols-1 lg:grid-cols-2 gap-20' : 'grid-cols-1 gap-0'} items-stretch min-h-[800px]`}>
                    <motion.div
                        className={`space-y-8 flex flex-col justify-center ${splitLayout ? 'order-1 lg:order-1' : 'mt-16'}`}
                    >
                        <div
                            className="bg-white rounded-3xl p-12 shadow-xl border relative overflow-hidden">
                            <div className="relative z-10">
                                <motion.h3
                                    initial={{ opacity: 0, x: -30 }}
                                    animate={textPhase ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
                                    transition={{ duration: 1, delay: 0.3, ease: [0.4, 0.0, 0.2, 1] }}
                                    className="text-4xl md:text-5xl font-bold mb-8"
                                >
                                    Ma Nodath Mal Petha
                                    <motion.div
                                        initial={{ width: 0 }}
                                        animate={textPhase ? { width: '70%' } : { width: 0 }}
                                        transition={{ duration: 1.2, delay: 0.8, ease: [0.4, 0.0, 0.2, 1] }}
                                        className="h-1 bg-purple-600 mt-3 rounded-full"
                                    />
                                </motion.h3>

                                <div className="space-y-8">
                                    <motion.p
                                        initial={{ opacity: 0, y: 30 }}
                                        animate={textPhase ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                                        transition={{ duration: 0.8, delay: 1.2, ease: [0.4, 0.0, 0.2, 1] }}
                                        className="leading-relaxed text-xl"
                                    >
                                        Now that <span className="font-poppins">Ma Nodath Mal Petha</span> has come to a close, we invite you to revisit the magical moments shared during our celebration. Our community came together to experience a tapestry of global traditions, creating memories that will last a lifetime.
                                    </motion.p>

                                    <motion.p
                                        initial={{ opacity: 0, y: 30 }}
                                        animate={textPhase ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                                        transition={{ duration: 0.8, delay: 1.6, ease: [0.4, 0.0, 0.2, 1] }}
                                        className="leading-relaxed text-xl"
                                    >
                                        From <span className="px-2 py-1 rounded-lg">vibrant performances</span> to <span className="px-2 py-1 rounded-lg">cultural exhibitions</span>, from <span className="px-2 py-1 rounded-lg">shared stories</span> to <span className="px-2 py-1 rounded-lg">new friendships</span>, the event has strengthened our bonds and broadened our horizons.
                                    </motion.p>

                                    <motion.div
                                        initial={{ opacity: 0, y: 30 }}
                                        animate={textPhase ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                                        transition={{ duration: 0.8, delay: 2, ease: [0.4, 0.0, 0.2, 1] }}
                                        className="rounded-3xl p-8 border-l-4 relative overflow-hidden"
                                    >
                                        <p className="italic text-xl font-semibold leading-relaxed relative z-10 font-poppins">
                                            &quot;The end of our gathering marks the beginning of a deeper appreciation for the world&apos;s cultural treasures.&quot;
                                        </p>
                                    </motion.div>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Image Section */}
                    <motion.div
                        className={`relative group ${splitLayout ? 'order-2 lg:order-2' : 'mx-auto max-w-md'}`}
                    >
                        <div className="relative overflow-hidden rounded-3xl shadow-xl bg-white">
                            {!imageLoaded && (
                                <div
                                    className="absolute inset-2 bg-gradient-to-r from-purple-100 via-purple-50 to-purple-100 rounded-2xl animate-pulse">
                                    <div
                                        className="w-full h-full bg-gradient-to-r from-transparent via-white/50 to-transparent animate-shimmer"></div>
                                </div>
                            )}

                            <div className="relative" style={{ aspectRatio: '0.6665' }}>
                                <Image
                                    src="/event-content/event-2.jpg"
                                    alt="Celebration aftermath with cultural artifacts and happy participants"
                                    fill
                                    className={`object-cover rounded-2xl transition-all duration-1000 ${
                                        imageLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
                                    } group-hover:scale-105`}
                                    onLoad={() => setImageLoaded(true)}
                                />

                                <div
                                    className="absolute inset-0 rounded-2xl bg-gradient-to-t from-purple-900/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700">
                                    <div
                                        className="absolute bottom-6 left-6 right-6 text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                                        <h4 className="text-2xl font-bold mb-2">Lasting Memories Created</h4>
                                        <p className="text-sm opacity-90 font-medium">The impact of our cultural exchange continues to flourish</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </motion.div>

            <style jsx>{`
                @keyframes shimmer {
                    0% {
                        transform: translateX(-100%);
                    }
                    100% {
                        transform: translateX(100%);
                    }
                }
            `}</style>
        </section>
    );
}

export default AfterEvent;