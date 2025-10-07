'use client';

import { useState } from 'react';

interface StoryCardProps {
    id: string;
    title: string;
    description: string;
    coverImage: string;
    pdfUrl: string;
    readTime?: string;
}

function StoryCard({title, description, coverImage, pdfUrl, readTime = "5 min read" }: StoryCardProps) {
    const [isHovered, setIsHovered] = useState(false);

    const handleCardClick = () => {
        window.open(`${pdfUrl}`, '_blank');
    };

    return (
        <div
            className="z-100 w-full max-w-md mx-auto cursor-pointer transition-all duration-300 hover:shadow-xl hover:scale-101 hover:rounded-2xl bg-white rounded-lg shadow-lg border border-gray-300 overflow-hidden"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            onClick={handleCardClick}
        >
            {/* Card Header */}
            <div className="relative w-full h-64 overflow-hidden">
                <img
                    src={coverImage}
                    alt={title}
                    className={`w-full h-full object-cover transition-all duration-500 ${
                        isHovered ? 'scale-110 grayscale-0' : 'scale-100 grayscale'
                    }`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-medium text-gray-800 border border-gray-200">
                    {readTime}
                </div>
                <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="font-bold text-white text-2xl mb-2 drop-shadow-2xl tracking-tight">
                        {title}
                    </h3>
                </div>
            </div>

            {/* Card Content */}
            <div className="p-8">
                <p className="text-gray-700 text-base leading-relaxed line-clamp-4 font-light">
                    {description}
                </p>
            </div>

            {/* Card Footer */}
            <div className="p-8 pt-0">
                <button className="w-full bg-black hover:bg-gray-800 text-white py-4 px-8 rounded-lg transition-all duration-300 font-medium shadow-lg hover:shadow-xl border border-black/10 text-base">
                    Read Story
                </button>
            </div>
        </div>
    );
}

export default StoryCard;
