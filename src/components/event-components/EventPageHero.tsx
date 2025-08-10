'use client';

import Image from 'next/image';
import { useState } from 'react';

function EventPageHero() {
    const [imageLoaded, setImageLoaded] = useState(false);

    return (
        <div className="p-10">
            <section className="relative w-full max-w-[1200px] mx-auto">
                <div className="aspect-[16/9] relative rounded-3xl overflow-hidden shadow-xl">
                    {!imageLoaded && (
                        <div className="absolute inset-0 bg-gray-200 animate-pulse" />
                    )}

                    <Image
                        src="/event-content/event-hero.jpg"
                        alt="Event hero image"
                        fill
                        priority
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 85vw, 1200px"
                        className={`object-cover object-center transition-opacity duration-500 ${
                            imageLoaded ? 'opacity-100' : 'opacity-0'
                        }`}
                        onLoad={() => setImageLoaded(true)}
                    />
                </div>
            </section>
        </div>
    );
}

export default EventPageHero;