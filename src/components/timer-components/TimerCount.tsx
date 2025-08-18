'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import {Particles} from "@/components/magicui/particles";
import ChatBot from "@/components/chatbot-components/ChatBot";

interface TimerCountProps {
    targetDate: Date;
    redirectUrl: string;
}

function TimerCount({ targetDate, redirectUrl = '/register' }: TimerCountProps) {
    const [timeLeft, setTimeLeft] = useState({
        days: 0,
        hours: 0,
        minutes: 0,
        seconds: 0
    });
    const [isExpired, setIsExpired] = useState(false);
    const router = useRouter();

    useEffect(() => {
        const calculateTimeLeft = () => {
            const difference = targetDate.getTime() - new Date().getTime();

            if (difference <= 0) {
                setIsExpired(true);
                return;
            }

            setTimeLeft({
                days: Math.floor(difference / (1000 * 60 * 60 * 24)),
                hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
                minutes: Math.floor((difference / 1000 / 60) % 60),
                seconds: Math.floor((difference / 1000) % 60)
            });
        };

        calculateTimeLeft();

        const timer = setInterval(calculateTimeLeft, 1000);

        // Redirect when timer expires
        if (isExpired) {
            setTimeout(() => {
                router.push(redirectUrl);
            }, 3000); // Redirect after 3 seconds
        }

        // Clean up interval
        return () => clearInterval(timer);
    }, [targetDate, isExpired, redirectUrl, router]);

    // Format numbers to always have two digits
    const formatNumber = (num: number): string => {
        return num < 10 ? `0${num}` : `${num}`;
    };

    return (
        <div>
            <div className="flex flex-col items-center justify-center min-h-screen bg-black text-white p-4 sm:p-6 font-poppins">
                <div className="border border-gray-800 rounded-xl p-5 sm:p-8 md:p-10 max-w-xl w-full text-center bg-black shadow-2xl">
                    <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-6 sm:mb-8 md:mb-12 tracking-tight">
                        {isExpired ? "REGISTRATION OPEN" : "REGISTRATION OPENING SOON"}
                    </h1>

                    {isExpired ? (
                        <div className="mb-8">
                            <p className="text-lg sm:text-xl text-gray-400 mb-6">Redirecting to registration page...</p>
                            <div className="animate-spin rounded-full h-10 w-10 sm:h-12 sm:w-12 md:h-14 md:w-14 border-2 border-t-white border-gray-800 mx-auto"></div>
                        </div>
                    ) : (
                        <>
                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 md:gap-6 mb-8 sm:mb-10 md:mb-12">
                                <div className="bg-black border border-gray-800 rounded-lg p-3 sm:p-4 md:p-5">
                                    <div className="text-3xl sm:text-4xl md:text-5xl font-mono font-bold">{formatNumber(timeLeft.days)}</div>
                                    <div className="text-gray-500 uppercase text-xs sm:text-sm tracking-widest mt-1 sm:mt-2">Days</div>
                                </div>
                                <div className="bg-black border border-gray-800 rounded-lg p-3 sm:p-4 md:p-5">
                                    <div className="text-3xl sm:text-4xl md:text-5xl font-mono font-bold">{formatNumber(timeLeft.hours)}</div>
                                    <div className="text-gray-500 uppercase text-xs sm:text-sm tracking-widest mt-1 sm:mt-2">Hours</div>
                                </div>
                                <div className="bg-black border border-gray-800 rounded-lg p-3 sm:p-4 md:p-5">
                                    <div className="text-3xl sm:text-4xl md:text-5xl font-mono font-bold">{formatNumber(timeLeft.minutes)}</div>
                                    <div className="text-gray-500 uppercase text-xs sm:text-sm tracking-widest mt-1 sm:mt-2">Minutes</div>
                                </div>
                                <div className="bg-black border border-gray-800 rounded-lg p-3 sm:p-4 md:p-5">
                                    <div className="text-3xl sm:text-4xl md:text-5xl font-mono font-bold">{formatNumber(timeLeft.seconds)}</div>
                                    <div className="text-gray-500 uppercase text-xs sm:text-sm tracking-widest mt-1 sm:mt-2">Seconds</div>
                                </div>
                            </div>

                            <div className="text-gray-400 mb-2 sm:mb-3 md:mb-4 text-sm sm:text-base">
                                Mark your calendar:
                            </div>
                            <p className="text-base sm:text-lg md:text-xl font-semibold mb-6 sm:mb-8">
                                {targetDate.toLocaleDateString(undefined, {
                                    weekday: 'long',
                                    year: 'numeric',
                                    month: 'long',
                                    day: 'numeric'
                                })}
                                <span className="mx-2 hidden sm:inline">|</span>
                                <span className="block sm:inline mt-1 sm:mt-0">{targetDate.toLocaleTimeString(undefined, {
                                    hour: '2-digit',
                                    minute: '2-digit'
                                })}</span>
                            </p>

                            <div className="mt-6 sm:mt-8 md:mt-10 border-t border-gray-800 pt-4 sm:pt-6">
                                <p className="text-gray-500 text-sm sm:text-base">Stay prepared. Registration will be available soon.</p>
                            </div>
                        </>
                    )}
                </div>
            </div>
            <Particles
                className="absolute inset-0 z-0 pointer-events-none"
                quantity={250}
                ease={100}
                color={"#ffffff"}
                refresh
                size={0.9}
            />
            <ChatBot/>
        </div>
    );
}

export default TimerCount;