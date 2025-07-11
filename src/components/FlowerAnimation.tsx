'use client';

import React, { useEffect, useState } from 'react';
import Image from "next/image";
import { useRouter } from 'next/navigation';
import './FlowerAnimation.css';

const FlowerPathLoading = () => {
    const router = useRouter();
    const [progress, setProgress] = useState(0);
    const [isLoaded, setIsLoaded] = useState(false);

    useEffect(() => {
        // Simulate loading progress
        const progressInterval = setInterval(() => {
            setProgress(prev => {
                if (prev >= 100) {
                    clearInterval(progressInterval);
                    return 100;
                }
                return prev + 2;
            });
        }, 60);

        // Auto-redirect after 3 seconds
        const redirectTimer = setTimeout(() => {
            setIsLoaded(true);
            setTimeout(() => {
                router.push('/home');
            }, 500);
        }, 3000);

        return () => {
            clearInterval(progressInterval);
            clearTimeout(redirectTimer);
        };
    }, [router]);

    return (
        <div className="loading-wrapper">

            {/* Floating petals background */}
            {[...Array(9)].map((_, i) => (
                <div key={i} className="floating-petal"></div>
            ))}

            <div className="loading-container">
                <div className="logo-container">
                    <Image
                        src="/malpethalogo.png"
                        alt="Malpetha Logo"
                        width={420}
                        height={420}
                        priority
                    />
                </div>

                <div className="flower-path">
                    {[...Array(5)].map((_, i) => (
                        <div key={i} className="flower">
                            {[...Array(5)].map((_, j) => (
                                <div key={j} className="petal"></div>
                            ))}
                            <div className="flower-center"></div>
                        </div>
                    ))}
                </div>

                <div className="loading-text">
                    {isLoaded ? 'Welcome!' : 'Loading'}<span className="dots">...</span>
                </div>

                <div className="progress-container">
                    <div className="progress-bar">
                        <div
                            className="progress-fill"
                            style={{ width: `${progress}%` }}
                        ></div>
                    </div>
                    <div className="progress-text">
                        {progress}% Complete
                    </div>
                </div>
            </div>

            <div className={`completion-overlay ${isLoaded ? 'active' : ''}`}></div>
        </div>
    );
};

export default FlowerPathLoading;