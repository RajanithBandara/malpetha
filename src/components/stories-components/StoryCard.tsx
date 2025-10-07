'use client';

import { useState } from 'react';

interface StoryCardProps {
    id: string;
    title: string;
    category: string;
    description: string;
    coverImage: string;
    pdfPath: string;
}

function StoryCard({title, category, description, coverImage, pdfPath }: StoryCardProps) {
    const [isHovered, setIsHovered] = useState(false);

    const handleCardClick = () => {
        window.open(`${pdfPath}`, '_blank');
    };

    return (
        <div
            className="z-100 w-full max-w-md mx-auto cursor-pointer transition-all duration-300 hover:shadow-xl hover:scale-101 hover:rounded-2xl bg-white rounded-lg shadow-lg border border-gray-300 overflow-hidden"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            onClick={handleCardClick}
        >
            <div className="relative w-full h-64 overflow-hidden">
                <img
                    src={coverImage}
                    alt={title}
                    className={`w-full h-full object-cover transition-all duration-500 ${
                        isHovered ? 'scale-110 grayscale-0' : 'scale-100 md:grayscale grayscale-0'
                    }`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute bottom-7 left-4 right-4">
                    <h3 className="font-bold text-white text-2xl mb-2 drop-shadow-2xl tracking-tight font-poppins">
                        {title}
                    </h3>
                </div>
                <div className="absolute bottom-2 left-4 right-4 flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                        <span className="inline-flex items-center px-3 py-0.5 rounded-full text-xs font-medium bg-white/20 backdrop-blur-md text-white border border-white/30 shadow-lg font-poppins">
                            {category}
                        </span>
                    </div>
                    <div className="flex items-center space-x-1 text-white/80">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                    </div>
                </div>
            </div>

            <div className="p-8">
                <p className="text-gray-700 text-base leading-relaxed line-clamp-4 font-light font-poppins">
                    {description}
                </p>
            </div>

            {/* Card Footer */}
            <div className="p-8 pt-0">
                <button className="w-full bg-black hover:bg-gray-800 text-white py-4 px-8 rounded-lg transition-all duration-300 font-medium shadow-lg hover:shadow-xl border border-black/10 text-base font-poppins">
                    Read Story
                </button>
            </div>
        </div>
    );
}

export default StoryCard;
