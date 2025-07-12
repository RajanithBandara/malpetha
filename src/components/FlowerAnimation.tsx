'use client';

import React, { useEffect, useState } from 'react';
import Image from "next/image";
import { useRouter } from 'next/navigation';
import { useLoading } from '@/context/LoadingContext';
import './FlowerAnimation.css';

const FlowerPathLoading = () => {
    const router = useRouter();
    const [progress, setProgress] = useState(0);
    const [showLoading, setShowLoading] = useState(true);
    const { setIsLoading } = useLoading();

    useEffect(() => {
        setIsLoading(true);

        const progressInterval = setInterval(() => {
            setProgress(prev => {
                if (prev >= 100) {
                    clearInterval(progressInterval);
                    return 100;
                }
                return prev + 2;
            });
        }, 60);

        const timer = setTimeout(() => {
            router.push('/home');
        }, 3000);

        return () => {
            clearInterval(progressInterval);
            clearTimeout(timer);
        };
    }, [router, setIsLoading]);

    // hide loading screen when global loading flag becomes false
    useEffect(() => {
        const checkIfHomeLoaded = () => {
            const observer = new PerformanceObserver((list) => {
                for (const entry of list.getEntries()) {
                    if (entry.name.includes('/home')) {
                        setShowLoading(false);
                    }
                }
            });
            observer.observe({ type: 'navigation', buffered: true });
        };
        checkIfHomeLoaded();
    }, []);

    if (!showLoading) return null;

    return (

        <div className="loading-wrapper">
            <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no"/>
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
                        className="logo-image"
                        style={{
                            width: '100%',
                            maxWidth: '420px',
                            height: 'auto'
                        }}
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
                    {progress >= 100 ? 'Welcome!' : 'Loading'}<span className="dots">...</span>
                </div>
                <div className="progress-container">
                    <div className="progress-bar">
                        <div
                            className="progress-fill"
                            style={{width: `${progress}%`}}
                        ></div>
                    </div>
                    <div className="progress-text">
                        {progress}% Complete
                    </div>
                </div>
            </div>
            <div className={`completion-overlay ${progress >= 100 ? 'active' : ''}`}></div>
        </div>
    );
};

export default FlowerPathLoading;
