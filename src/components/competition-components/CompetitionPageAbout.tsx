'use client';

import {useRef} from 'react';
import {motion, useInView} from 'framer-motion';

function CompetitionPageAbout() {
    const sectionRef = useRef(null);
    const isInView = useInView(sectionRef, {once: true, amount: 0.3});

    return (
        <div className="scroll-smooth p-2 sm:p-8 font-poppins">
            <section
                ref={sectionRef}
                className="py-16 px-6 md:px-20 rounded-4xl bg-white"
            >
                <motion.div
                    initial={{opacity: 0}}
                    animate={isInView ? {opacity: 1} : {opacity: 0}}
                    transition={{duration: 0.6}}
                    className="text-center"
                >
                    <motion.h2
                        className="text-3xl font-bold mb-6 text-gray-900"
                        initial={{y: -30}}
                        animate={isInView ? {y: 0} : {y: -30}}
                        transition={{duration: 0.5, delay: 0.1}}
                    >
                        Overview
                    </motion.h2>

                    <motion.div
                        initial={{opacity: 0, y: 30}}
                        animate={isInView ? {opacity: 1, y: 0} : {opacity: 0, y: 30}}
                        transition={{duration: 0.7, delay: 0.3}}
                    >
                        <p className="max-w-3xl mx-auto text-lg text-gray-600 mb-8">
                            Alongside the main event, an Inter-School Competition will take place, bringing together talented students from schools across the Western Province. To ensure fair and credible results, the judging panel will feature distinguished music educators from leading institutions across the island.

                            Winners will not be announced on the day of the competition itself, but rather during
                            the &apos;Ma Nodath Mal Petha&apos; main event adding to the anticipation and excitement.
                        </p>
                    </motion.div>
                </motion.div>
            </section>
        </div>
    );
}

export default CompetitionPageAbout;