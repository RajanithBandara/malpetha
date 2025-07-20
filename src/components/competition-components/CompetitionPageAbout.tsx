'use client';

import {useRef} from 'react';
import {motion, useInView} from 'framer-motion';

function CompetitionPageAbout() {
    const sectionRef = useRef(null);
    const isInView = useInView(sectionRef, {once: true, amount: 0.3});

    return (
        <div className={"scroll-smooth p-2 sm:p-8 font-poppins"}>
            <section
                ref={sectionRef}
                className="py-16 px-6 md:px-20 bg-gradient-to-b from-white to-green-50 rounded-4xl shadows"
            >
                <motion.div
                    initial={{opacity: 0}}
                    animate={isInView ? {opacity: 1} : {opacity: 0}}
                    transition={{duration: 0.6}}
                    className="text-center"
                >
                    <motion.h2
                        className="text-3xl font-bold mb-6 text-green-700"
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
                            The competition invites students from Grades 10-13 to create original group performances
                            based
                            on Sri Lanka&apos;s rich folk traditions like <strong>keli gee</strong>, <strong>däl
                            gee</strong>, and <strong>keta ha bändi gee</strong>.
                            It offers a unique platform to blend heritage with creativity.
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
                                    className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow"
                                    variants={{
                                        hidden: {opacity: 0, y: 20},
                                        visible: {
                                            opacity: 1,
                                            y: 0,
                                            transition: {duration: 0.5}
                                        }
                                    }}
                                >
                                    <div className="text-4xl mb-4">{item.icon}</div>
                                    <h3 className="font-semibold text-green-700 text-xl mb-2">{item.title}</h3>
                                    <p className="text-gray-600">{item.desc}</p>
                                </motion.div>
                            ))}
                        </motion.div>

                        <motion.div
                            className="mt-12 pt-6 border-t border-green-100 max-w-3xl mx-auto"
                            initial={{opacity: 0}}
                            animate={isInView ? {opacity: 1} : {opacity: 0}}
                            transition={{duration: 0.5, delay: 1}}
                        >
                            <p className="text-green-700 italic">
                                &ldquo;Preserving our cultural heritage through creative expression ensures its survival
                                for generations to come.&rdquo;
                            </p>
                        </motion.div>
                    </motion.div>
                </motion.div>
            </section>
        </div>
    );
}

export default CompetitionPageAbout;