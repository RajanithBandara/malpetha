'use client';

import {useEffect, useRef, useState} from 'react';
import {motion, useInView, useAnimation} from 'framer-motion';
import Image from "next/image";

function BeforeEvent() {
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
            className="relative px-4 sm:px-6 md:px-12 lg:px-20 bg-white overflow-hidden py-8 md:py-16"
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
                        splitLayout ? 'grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 lg:gap-20' : 'grid-cols-1 gap-8'
                    } items-center min-h-[auto] md:min-h-[600px]`}>

                    {/* Image Section - Always on top for mobile */}
                    <div
                        className={`relative group flex justify-center ${
                            splitLayout ? 'order-1 lg:order-1' : 'mx-auto max-w-2xl'
                        }`}
                    >
                        <div className="relative overflow-hidden rounded-xl md:rounded-3xl shadow-xl bg-white w-full max-w-2xl">
                            <div className="relative">
                                <Image
                                    src="/event-content/event-1.jpg"
                                    alt="Cultural celebration with diverse folklore and traditions"
                                    className="w-full h-auto object-cover rounded-xl md:rounded-2xl transition-transform duration-700 ease-out group-hover:scale-105"
                                    width={800}
                                    height={511}
                                    priority
                                />

                                <div
                                    className="absolute inset-0 rounded-xl md:rounded-2xl bg-gradient-to-t from-gray-900/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                                    <div
                                        className="absolute bottom-4 sm:bottom-6 left-4 sm:left-6 right-4 sm:right-6 text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                                        <h4 className="text-lg sm:text-xl font-bold mb-1 sm:mb-2">Cultural Heritage Awaits</h4>
                                        <p className="text-xs sm:text-sm opacity-90 font-medium">Journey through stories from every
                                            corner of the world</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Text Section - Always after image for mobile */}
                    <div
                        className={`space-y-6 md:space-y-8 flex flex-col justify-center ${
                            splitLayout ? 'order-2 lg:order-2' : 'mt-8 md:mt-12'
                        }`}
                    >
                        <div
                            className="bg-white rounded-xl md:rounded-3xl p-6 md:p-8 shadow-xl border relative overflow-hidden">
                            <div className="relative z-10">
                                <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 md:mb-6">
                                    Before the Curtain Unfolds
                                </h3>

                                <div className="space-y-4 md:space-y-6">
                                    <p className="leading-relaxed text-base md:text-lg">
                                        In the days leading up to <span
                                        className="font-poppins">Ma Nodath Mal Petha</span>, we will share captivating
                                        folklore from around the globe through our WhatsApp channel with students and
                                        teachers. Discover a different culture&apos;s cherished stories, songs, and
                                        traditions brought to life with engaging background details and cultural
                                        insights.
                                    </p>

                                    <p className="leading-relaxed text-base md:text-lg">
                                        From <span
                                        className="px-2 py-1 rounded-lg">mystical European tales</span> to <span
                                        className="px-2 py-1 rounded-lg">ancient Asian legends</span>, from <span
                                        className="px-2 py-1 rounded-lg">African rhythms</span> to <span
                                        className="px-2 py-1 rounded-lg">South American myths</span>, you&apos;ll get a
                                        taste
                                        of the diversity and richness that the world&apos;s folk heritage has to offer.
                                    </p>

                                    <div
                                        className="rounded-xl md:rounded-3xl p-4 md:p-6 border-l-4 relative overflow-hidden transition-all duration-300 hover:bg-gray-50"
                                    >
                                        <p className="italic text-base md:text-lg font-semibold leading-relaxed relative z-10 font-poppins">
                                            &quot;Let these stories set the stage for the magical evening that lies
                                            ahead.&quot;
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </motion.div>
        </section>
    );
}

export default BeforeEvent;