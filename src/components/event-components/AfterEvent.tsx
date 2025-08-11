'use client';

import {useEffect, useRef, useState} from 'react';
import {motion, useInView, useAnimation} from 'framer-motion';
import Image from "next/image";

function AfterEvent() {
    const controls = useAnimation();
    const ref = useRef(null);
    const inView = useInView(ref, {once: true});
    const [splitLayout, setSplitLayout] = useState(false);

    useEffect(() => {
        if (inView) {
            controls.start('visible');
            // Directly set the final layout state after a delay
            setTimeout(() => {
                setSplitLayout(true);
            }, 300);
        }
    }, [controls, inView]);
    return (
        <section
            ref={ref}
            className="relative bg-white overflow-hidden pt-0 md:top-[-100px] px-4 sm:px-6 md:px-12 lg:px-20 font-poppins"
        >
            <div className="absolute inset-0 opacity-5 pointer-events-none">
                <div className="absolute top-1/4 left-1/4 w-32 md:w-48 h-32 md:h-48 bg-black rounded-full blur-3xl"></div>
                <div className="absolute bottom-1/4 right-1/4 w-32 md:w-48 h-32 md:h-48 bg-black rounded-full blur-3xl"></div>
            </div>

            <motion.div
                initial="hidden"
                animate={controls}
                className="relative max-w-7xl mx-auto"
            >
                <div
                    className={`grid transition-all duration-500 ease-out ${
                        splitLayout ? 'grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 lg:gap-16' : 'grid-cols-1 gap-8'
                    } items-center min-h-[auto] md:min-h-[700px]`}>

                    {/* Image Section - Always on top for mobile */}
                    <div
                        className={`relative group flex justify-center ${
                            splitLayout ? 'order-1 lg:order-2 w-full' : 'mx-auto max-w-6xl'
                        }`}
                    >
                        <div className="relative overflow-hidden rounded-xl md:rounded-3xl shadow-2xl bg-white w-full max-w-6xl mx-auto">
                            <div className="relative w-full" style={{aspectRatio: '16/9'}}>
                                <Image
                                    src="/event-content/event-2.jpg"
                                    alt="Cultural celebration with diverse folklore and traditions"
                                    className="w-full h-full object-cover rounded-xl md:rounded-2xl transition-transform duration-700 ease-out group-hover:scale-105"
                                    width={1600}
                                    height={900}
                                    priority
                                    quality={90}
                                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                />

                                <div
                                    className="absolute inset-0 rounded-xl md:rounded-3xl bg-gradient-to-t from-gray-900/80 via-gray-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700">
                                    <div
                                        className="absolute bottom-4 sm:bottom-8 left-4 sm:left-8 right-4 sm:right-8 text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                                        <h4 className="text-lg sm:text-xl font-bold mb-1 sm:mb-2">When Distant Melodies Bloom </h4>
                                        <p className="text-xs sm:text-sm opacity-90 font-medium">An Evening Where Foreign Folk Songs Come Alive </p>
                                    </div>
                                </div>

                                <div className="absolute inset-0 rounded-xl md:rounded-3xl ring-1 ring-black/5"></div>
                            </div>
                        </div>
                    </div>

                    {/* Text Section - Always after image for mobile */}
                    <div
                        className={`space-y-6 md:space-y-8 flex flex-col justify-center ${
                            splitLayout ? 'order-2 lg:order-1' : 'mt-8 md:mt-12'
                        }`}
                    >
                        <div
                            className="bg-white rounded-xl md:rounded-3xl p-6 md:p-8 shadow-xl border relative overflow-hidden">
                            <div className="relative z-10">
                                <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 md:mb-6">
                                    When the Stage Comes Alive
                                </h3>

                                <div className="space-y-4 md:space-y-6">
                                    <p className="leading-relaxed text-base md:text-lg space-y-2 md:space-y-4">
                                        <span className="block">
                                            The event evening is devoted to discovering the world&apos;s folk traditions through their original voices. Enjoy a curated collection of celebrated folk songs from across the globe, played in their authentic form, while Sinhala translations of the lyrics are displayed on the screen.
                                        </span>

                                        <span className="block mt-2 md:mt-4">
                                            Each song will be introduced with engaging background stories and cultural context, offering insight into its origins, history, and significance. This combination of music, translation, and storytelling allows audiences to understand the emotions, narratives, and heritage behind every melody without losing the charm of the original performance.
                                        </span>

                                         <div
                                        className="rounded-xl md:rounded-3xl p-4 md:p-6 border-l-4 relative overflow-hidden transition-all duration-300 hover:bg-gray-50"
                                    >
                                        <p className="italic text-base md:text-lg font-semibold leading-relaxed relative z-10 font-poppins">
                                            &quot;Whether you love world music, enjoy global cultures, or seek inspiration, join us on a journey across borders through song, story, and shared humanity. &quot;
                                        </p>
                                    </div>
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </motion.div>
        </section>
    );
}

export default AfterEvent;
