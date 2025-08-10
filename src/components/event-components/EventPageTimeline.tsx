'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

function EventPageTimeline() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, amount: 0.2 });

    const timelineItems = [
        { time: "12:00 PM", title: "Opening Ceremony", description: "Welcome address and cultural invocation" },
        { time: "12:30 PM", title: "Foreign Folk Songs Entertainment Programme", description: "Performances showcasing diverse global folk traditions" },
        { time: "3:00 PM", title: "Address by the Chief Guest", description: "Special insights from our distinguished guest" },
        { time: "3:15 PM", title: "Awards Ceremony", description: "Announcing and honoring winners of the Inter-School Competition" },
        { time: "3:30 PM", title: "Closing Remarks", description: "Final reflections and acknowledgments" }
    ];

    return (
        <section ref={ref} className="px-4 py-12 md:py-0 md:px-8 bg-white font-poppins">
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: -20 }}
                transition={{ duration: 0.6 }}
                className="text-center mb-10"
            >
                <h2 className="text-3xl font-bold text-gray-900">Event Timeline</h2>
                <p className="text-gray-600 mt-2">Join us for a day of cultural celebration</p>
                <div className="w-16 h-1 bg-gray-900 mx-auto mt-3"></div>
            </motion.div>

            <div className="max-w-3xl mx-auto">
                {timelineItems.map((item, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 10 }}
                        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
                        transition={{ duration: 0.4, delay: i * 0.1 }}
                        className="mb-6 relative"
                    >
                        <div className="flex items-start group">
                            {/* Time indicator */}
                            <div className="w-20 flex-shrink-0">
                                <div className="bg-gray-900 text-white font-bold py-1 px-2 rounded text-sm text-center">
                                    {item.time}
                                </div>
                            </div>

                            {/* Line connector */}
                            <div className="mx-3 relative flex flex-col items-center">
                                <div className="w-2.5 h-2.5 rounded-full bg-gray-900"></div>
                                {i < timelineItems.length - 1 && (
                                    <div className="w-0.5 h-full bg-gray-300 absolute top-2.5"></div>
                                )}
                            </div>

                            {/* Content */}
                            <div className="flex-1 bg-gray-50 border border-gray-200 p-4 rounded shadow-sm
                                            group-hover:shadow-md transition-shadow duration-300">
                                <h3 className="text-base font-semibold text-gray-900">{item.title}</h3>
                                <p className="text-sm text-gray-600 mt-1">{item.description}</p>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>

            <motion.div
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : { opacity: 0 }}
                transition={{ duration: 0.6, delay: 0.5 }}
                className="text-center mt-6"
            >
                <div className="inline-block p-3 border border-gray-200 rounded-full">
                    <div className="w-2 h-2 bg-gray-900 rounded-full"></div>
                </div>
                <p className="text-xs text-gray-500 italic mt-2">Event concludes at 4:00 PM</p>
            </motion.div>
            <br/>
            <br/>
        </section>
    );
}

export default EventPageTimeline;