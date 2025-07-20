'use client';

import Image from "next/image";
import { motion } from "framer-motion";

function HomeEventDescription() {
    return (
        <section className="container mx-auto py-16 px-4 md:px-6 overflow-hidden font-poppins">
            <div className="flex flex-col md:flex-row gap-10 items-start">
                <motion.div
                    className="w-full md:w-1/2 space-y-6 pt-2"
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                >
                    <motion.div
                        className="space-y-2"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                    >
                        <h3 className="text-sm font-semibold text-primary uppercase tracking-wider">Featured</h3>
                        <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Upcoming Event</h2>
                    </motion.div>
                    <motion.p
                        className="text-lg text-gray-700 leading-relaxed"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                    >
                        Join us for our upcoming event where innovation meets creativity.
                        Network with industry professionals and gain insights into the
                        latest technological advancements.
                    </motion.p>
                    <motion.div
                        className="space-y-3 border-l-4 border-primary pl-4 py-2"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                    >
                        <p className="flex items-center gap-3">
                            <span className="font-medium text-gray-900">Date:</span>
                            <span>August 15, 2025</span>
                        </p>
                        <p className="flex items-center gap-3">
                            <span className="font-medium text-gray-900">Location:</span>
                            <span>Tech Hub, Downtown</span>
                        </p>
                        <p className="flex items-center gap-3">
                            <span className="font-medium text-gray-900">Time:</span>
                            <span>10:00 AM - 4:00 PM</span>
                        </p>
                    </motion.div>
                    <motion.button
                        className="px-6 py-3 bg-primary text-white rounded-md hover:bg-primary/90 transition-colors font-medium text-lg"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.3 }}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        Register Now
                    </motion.button>
                </motion.div>
                <motion.div
                    className="w-full md:w-1/2"
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <div className="relative aspect-[4/3] w-full rounded-xl overflow-hidden shadow-xl">
                        <Image
                            src="/descriptionimage.jpeg"
                            alt="Event Description"
                            fill
                            priority
                            className="object-cover"
                            sizes="(max-width: 768px) 100vw, 50vw"
                        />
                    </div>
                </motion.div>
            </div>
        </section>
    );
}

export default HomeEventDescription;