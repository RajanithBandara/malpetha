'use client';

import { useEffect, useRef, useState } from 'react';

interface FlowerAnimationProps {
    numFlowers?: number;
    showDuration?: number;
    className?: string;
}

const FlowerAnimation: React.FC<FlowerAnimationProps> = ({
                                                             numFlowers = 800,
                                                             showDuration = 2000,
                                                             className = ''
                                                         }) => {
    const [isVisible, setIsVisible] = useState(true);
    const loaderRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const timer = setTimeout(() => {
            setIsVisible(false);
        }, showDuration);

        return () => clearTimeout(timer);
    }, [showDuration]);

    useEffect(() => {
        if (!loaderRef.current) return;

        const createFlowers = () => {
            const loader = loaderRef.current;
            if (!loader) return;

            // Clear existing flowers
            loader.innerHTML = '';

            Array.from({ length: numFlowers }).forEach(() => {
                const flower = document.createElement('div');
                flower.classList.add('flower');

                // Random positioning and sizing
                const size = 20 + Math.random() * 20;
                Object.assign(flower.style, {
                    position: 'absolute',
                    left: `${Math.random() * 100}vw`,
                    width: `${size}px`,
                    height: `${size}px`,
                    animationDuration: `${3 + Math.random() * 5}s`,
                    animationDelay: `${Math.random() * 5}s`
                });

                loader.appendChild(flower);
            });
        };

        createFlowers();

        // Cleanup function
        return () => {
            if (loaderRef.current) {
                loaderRef.current.innerHTML = '';
            }
        };
    }, [numFlowers]);

    if (!isVisible) return null;

    return (
        <div
            ref={loaderRef}
            id="loader"
            className={`fixed inset-0 z-50 overflow-hidden ${className}`}
            style={{
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                transition: 'opacity 0.5s ease-out'
            }}
        >
            <style>{`
        .flower {
          background: radial-gradient(circle, #ff6b6b, #ee5a24);
          border-radius: 50%;
          animation: fall linear infinite;
          opacity: 0.8;
        }
        
        .flower:nth-child(odd) {
          background: radial-gradient(circle, #feca57, #ff9ff3);
        }
        
        .flower:nth-child(3n) {
          background: radial-gradient(circle, #48dbfb, #0abde3);
        }
        
        @keyframes fall {
          0% {
            transform: translateY(-100vh) rotate(0deg);
            opacity: 1;
          }
          100% {
            transform: translateY(100vh) rotate(360deg);
            opacity: 0;
          }
        }
      `}</style>
        </div>
    );
};

export default FlowerAnimation;