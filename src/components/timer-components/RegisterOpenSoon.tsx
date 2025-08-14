'use client';

import { Particles } from "@/components/magicui/particles";
import { TypingAnimation } from "@/components/magicui/typing-animation";

function RegisterOpeningSoon() {
    return (
        <>
            <div className="relative flex items-center justify-center min-h-screen bg-white text-black font-poppins px-4">
                <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold tracking-wide text-center">
                    <TypingAnimation startOnView={true}>
                        Stay Tuned for Something Amazing!!
                    </TypingAnimation>
                    <TypingAnimation startOnView={true} delay={3000}>
                        Registration Opens Soon
                    </TypingAnimation>
                </h1>
            </div>
            <Particles
                className="absolute inset-0 z-0"
                quantity={200}
                ease={80}
                color={"#000000"}
                refresh
                size={0.8}
            />
        </>
    );
}

export default RegisterOpeningSoon;