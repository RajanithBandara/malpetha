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

                        <motion.div
                            className="max-w-4xl mx-auto grid md:grid-cols-3 gap-6 mt-12"
                            initial="hidden"
                            animate={isInView ? "visible" : "hidden"}
                            variants={{
                                hidden: {opacity: 0},
                                visible: {
                                    opacity: 1,
                                    transition: {staggerChildren: 0.2}
                                }
                            }}
                        >
                            {[
                                {
                                    icon: "🎭",
                                    title: "Cultural Expression",
                                    desc: "Preserve and reimagine Sri Lanka's folk music traditions through creative performance"
                                },
                                {
                                    icon: "🎵",
                                    title: "Musical Innovation",
                                    desc: "Create new compositions that honor traditional melodies while bringing fresh perspectives"
                                },
                                {
                                    icon: "🤝",
                                    title: "Collaborative Spirit",
                                    desc: "Foster teamwork and shared cultural appreciation through group performance"
                                }
                            ].map((item, i) => (
                                <motion.div
                                    key={i}
                                    className="bg-white p-6 rounded-xl border border-gray-200 shadow-md hover:shadow-lg transition-shadow"
                                    variants={{
                                        hidden: {opacity: 0, y: 20},
                                        visible: {
                                            opacity: 1,
                                            y: 0,
                                            transition: {duration: 0.5}
                                        }
                                    }}
                                >
                                    <div className="text-4xl mb-4 opacity-80">{item.icon}</div>
                                    <h3 className="font-semibold text-gray-900 text-xl mb-2">{item.title}</h3>
                                    <p className="text-gray-600">{item.desc}</p>
                                </motion.div>
                            ))}
                        </motion.div>
                    </motion.div>
                </motion.div>
            </section>
        </div>
    );
}

export default CompetitionPageAbout;