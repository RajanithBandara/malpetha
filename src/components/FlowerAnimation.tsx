'use client';

import React, {useState, useEffect} from 'react';
import {useRouter} from 'next/navigation';

interface Flower {
    id: number;
    x: number;
    y: number;
    rotation: number;
    swayOffset: number;
    fallSpeed: number;
    swaySpeed: number;
    size: number;
    colors: {
        petals: string[];
        center: string;
    };
}

const FallingFlower = () => {
    const router = useRouter();
    const [flowers, setFlowers] = useState<Flower[]>([]);
    const [showText, setShowText] = useState(false);
    const [textOpacity, setTextOpacity] = useState(0);
    const [animationStarted, setAnimationStarted] = useState(false);

    const flowerColors = [
        {petals: ['bg-red-500', 'bg-red-400'], center: 'bg-yellow-300'},
        {petals: ['bg-blue-500', 'bg-blue-400'], center: 'bg-white'},
        {petals: ['bg-purple-500', 'bg-purple-400'], center: 'bg-yellow-200'},
        {petals: ['bg-pink-500', 'bg-pink-400'], center: 'bg-rose-200'},
        {petals: ['bg-orange-500', 'bg-orange-400'], center: 'bg-red-300'},
        {petals: ['bg-green-500', 'bg-green-400'], center: 'bg-lime-200'},
        {petals: ['bg-cyan-500', 'bg-cyan-400'], center: 'bg-blue-200'},
    ];

    const createFlower = (index: number): Flower => {
        const colorScheme = flowerColors[index % flowerColors.length];
        return {
            id: Date.now() + index,
            x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth - 60 : 1000),
            y: -60 - (Math.random() * 100),
            rotation: Math.random() * 360,
            swayOffset: Math.random() * 100,
            fallSpeed: 2 + Math.random() * 3,
            swaySpeed: 0.02 + Math.random() * 0.02,
            size: 0.6 + Math.random() * 0.8,
            colors: colorScheme,
        };
    };

    const startAnimation = () => {
        if (animationStarted) return;
        setAnimationStarted(true);

        const flowerCount = 50 + Math.floor(Math.random() * 11);
        const newFlowers = Array.from({length: flowerCount}, (_, i) => createFlower(i));

        setFlowers(newFlowers);
        setShowText(true);

        setTimeout(() => setTextOpacity(1), 100);
        setTimeout(() => setTextOpacity(0), 2500);
        setTimeout(() => setShowText(false), 4000);
        setTimeout(() => {
            setFlowers([]);
            setAnimationStarted(false);
            setShowText(false);
            setTextOpacity(0);
            router.push('/home');
        }, 4000);
    };

    useEffect(() => {
        if (flowers.length === 0) return;

        const interval = setInterval(() => {
            setFlowers(prev =>
                prev.map(flower => ({
                    ...flower,
                    y: flower.y + flower.fallSpeed,
                    x: flower.x + Math.sin(flower.y * flower.swaySpeed + flower.swayOffset) * 0.8,
                    rotation: flower.rotation + 2,
                }))
            );
        }, 50);

        return () => clearInterval(interval);
    }, [flowers.length]);

    useEffect(() => {
        const autoStart = setTimeout(startAnimation, 1000);
        return () => clearTimeout(autoStart);
    }, []);

    useEffect(() => {
        const interval = setInterval(startAnimation, 8000);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="relative w-full h-screen bg-gradient-to-b from-sky-300 to-green-200 overflow-hidden">
            <div className="absolute inset-0 opacity-10">
                <div className="absolute top-20 left-20 w-40 h-40 bg-white rounded-full blur-3xl"></div>
                <div className="absolute bottom-20 right-20 w-32 h-32 bg-yellow-200 rounded-full blur-2xl"></div>
            </div>

            {flowers.map(flower => (
                <div
                    key={flower.id}
                    className="absolute pointer-events-none"
                    style={{
                        left: `${flower.x}px`,
                        top: `${flower.y}px`,
                        transform: `rotate(${flower.rotation}deg) scale(${flower.size})`,
                        transition: 'none',
                    }}
                >
                    <div className="relative">
                        <div className="relative w-12 h-12">
                            <div
                                className={`absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-3 h-3 ${flower.colors.center} rounded-full z-10`}></div>

                            <div
                                className={`absolute top-0 left-1/2 transform -translate-x-1/2 w-4 h-6 ${flower.colors.petals[0]} rounded-full`}></div>
                            <div
                                className={`absolute top-1/2 right-0 transform -translate-y-1/2 w-6 h-4 ${flower.colors.petals[0]} rounded-full`}></div>
                            <div
                                className={`absolute bottom-0 left-1/2 transform -translate-x-1/2 w-4 h-6 ${flower.colors.petals[0]} rounded-full`}></div>
                            <div
                                className={`absolute top-1/2 left-0 transform -translate-y-1/2 w-6 h-4 ${flower.colors.petals[0]} rounded-full`}></div>

                            <div
                                className={`absolute top-1 right-1 w-5 h-5 ${flower.colors.petals[1]} rounded-full`}></div>
                            <div
                                className={`absolute bottom-1 right-1 w-5 h-5 ${flower.colors.petals[1]} rounded-full`}></div>
                            <div
                                className={`absolute bottom-1 left-1 w-5 h-5 ${flower.colors.petals[1]} rounded-full`}></div>
                            <div
                                className={`absolute top-1 left-1 w-5 h-5 ${flower.colors.petals[1]} rounded-full`}></div>
                        </div>
                    </div>
                </div>
            ))}

            {showText && (
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <div
                        className="text-center"
                        style={{
                            opacity: textOpacity,
                            transition: 'opacity 1.5s ease-in-out',
                        }}
                    >
                        <h1 className="text-6xl md:text-8xl font-bold text-white mb-4 drop-shadow-2xl">
                            Flower Path
                        </h1>
                        <p className="text-2xl md:text-3xl text-white font-light drop-shadow-xl">
                            I Never Know
                        </p>
                    </div>
                </div>
            )}

            <button
                onClick={startAnimation}
                className="absolute bottom-4 right-4 opacity-0 hover:opacity-20 bg-transparent text-transparent w-12 h-12 rounded-full transition-opacity duration-300"
                aria-label="Start animation"
            >
                🌸
            </button>
        </div>
    );
};

export default FallingFlower;