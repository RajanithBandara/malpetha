'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';

function CompetitionRulesDownload() {
    const [isHovering, setIsHovering] = useState(false);

    return (
        <motion.div
            className="flex flex-col items-center justify-center p-6 bg-gray-50 rounded-xl font-poppins"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
        >
            <motion.h2
                className="text-3xl font-bold mb-6 text-gray-900"
                initial={{ scale: 0.9 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.5 }}
            >
                Download Competition Rules
            </motion.h2>

            <motion.div
                className="relative"
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 400, damping: 10 }}
                onHoverStart={() => setIsHovering(true)}
                onHoverEnd={() => setIsHovering(false)}
            >
                <a
                    href="https://drive.google.com/file/d/1yGSZn4s9pNRHDrhtwE3tbBltOQKYzCKm/view?usp=sharing"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-black text-white px-8 py-4 rounded-lg flex items-center gap-3 shadow-md group"
                >
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth={1.5}
                        stroke="currentColor"
                        className="w-5 h-5 group-hover:translate-y-1 transition-transform duration-300"
                    >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5M16.5 12 12 16.5m0 0L7.5 12m4.5 4.5V3" />
                    </svg>
                    Download Rules PDF
                </a>

                <motion.div
                    className="absolute inset-0 bg-white rounded-lg -z-10"
                    animate={{
                        x: isHovering ? 5 : 0,
                        y: isHovering ? 5 : 0
                    }}
                    transition={{ duration: 0.2 }}
                />
            </motion.div>

            <motion.p
                className="mt-6 text-sm text-gray-600 max-w-md text-center"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5, duration: 0.5 }}
            >
                Please review all competition guidelines before submitting your entry
            </motion.p>
        </motion.div>
    );
}

export default CompetitionRulesDownload;
