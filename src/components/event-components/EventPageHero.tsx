'use client';

import { useState, useEffect } from 'react';

function EventPageHero() {
    const [isLoaded, setIsLoaded] = useState(false);

    useEffect(() => {
        setIsLoaded(true);
    }, []);

    return (
        <div className="p-12">
            <section className="relative w-full h-[80vh] bg-cover bg-center flex items-center justify-center text-center rounded-3xl overflow-hidden shadow-2xl"
                     style={{ backgroundImage: `url('/cardcontent.png')` }}>
                {/* Gradient overlay for softer look */}
                <div className="absolute inset-0 bg-gradient-to-br from-black/40 via-black/30 to-black/50 z-0" />

                {/* Animated content container */}
                <div className={`relative z-10 text-white px-6 transform transition-all duration-1000 ease-out ${
                    isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
                }`}>
                    {/* Main heading with staggered animation */}
                    <h1 className={`text-4xl md:text-6xl font-bold mb-6 leading-tight transform transition-all duration-1200 ease-out ${
                        isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'
                    }`}>
                        Flower Path I Never Know
                    </h1>

                    {/* Subtitle with delayed animation */}
                    <p className={`text-lg md:text-xl max-w-2xl mx-auto leading-relaxed text-gray-100 transform transition-all duration-1400 ease-out ${
                        isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'
                    }`}>
                        Explore the untold tales, forgotten melodies, and vibrant colors of folklore from around the globe.
                    </p>

                    {/* Decorative element */}
                    <div className={`mt-8 w-24 h-1 bg-gradient-to-r from-transparent via-white to-transparent mx-auto rounded-full transform transition-all duration-1600 ease-out ${
                        isLoaded ? 'scale-x-100 opacity-70' : 'scale-x-0 opacity-0'
                    }`} />
                </div>

                {/* Floating elements for visual interest */}
                <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-white/20 rounded-full animate-pulse" />
                <div className="absolute top-1/3 right-1/3 w-3 h-3 bg-white/15 rounded-full animate-pulse delay-700" />
                <div className="absolute bottom-1/4 right-1/4 w-2 h-2 bg-white/10 rounded-full animate-pulse delay-1000" />

                {/* Soft glow effect */}
                <div className="absolute inset-0 bg-gradient-to-t from-transparent via-transparent to-white/5 pointer-events-none" />
            </section>
        </div>
    );
}

export default EventPageHero;