'use client';

import { Particles } from "@/components/magicui/particles";
import { TypingAnimation } from "@/components/magicui/typing-animation";
import Image from "next/image";
import { useEffect, useState } from "react";

function RegisterOpeningSoon() {
    const [showLogo, setShowLogo] = useState(false);
    const [showText, setShowText] = useState(false);
    useEffect(() => {
        setShowLogo(true);

        const textTimer = setTimeout(() => {
            setShowText(true);
        }, 1800);

        return () => {
            clearTimeout(textTimer);
        };
    }, []);

    return (
        <>
            <div className="relative flex flex-col items-center justify-center min-h-screen bg-gradient-to-b from-white to-gray-100 text-black font-poppins px-4 overflow-hidden">
                <div
                    className={`mb-8 transition-all duration-1500 ease-out ${
                        showLogo
                            ? 'opacity-100 transform scale-70 md:scale-90 transition-all ease-in-out translate-y-[-6]'
                            : 'opacity-0 transform scale-150'
                    }`}
                    style={{}}
                >
                    <Image
                        src="/malpethalogo.png"
                        alt="Malpetha Logo"
                        width={300}
                        height={300}
                        className="object-contain drop-shadow-md"
                        priority
                    />
                </div>

                <div
                    className={`absolute mb-6 text-2xl sm:text-xl md:text-3xl lg:text-4xl font-bold tracking-wide text-center transition-all duration-1000 ${
                    showText                        
                            ? 'opacity-100 transform translate-y-16'
                            : 'opacity-0 transform translate-y-4'
                    }`}
                >
                    {showText && (
                        <TypingAnimation startOnView={true}>
                            Registration Opens Soon
                        </TypingAnimation>
                    )}
                </div>
            </div>

            <Particles
                className="absolute inset-0 z-0 pointer-events-none"
                quantity={250}
                ease={100}
                color={"#000000"}
                refresh
                size={0.9}
            />
        </>
    );
}

export default RegisterOpeningSoon;