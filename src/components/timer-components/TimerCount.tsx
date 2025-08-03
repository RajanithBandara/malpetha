'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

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

        // Set up interval to update the countdown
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
        <div className="flex flex-col items-center justify-center min-h-screen bg-black text-white p-4">
            <div className="border border-gray-800 rounded-xl p-10 max-w-xl w-full text-center bg-black shadow-2xl">
                <h1 className="text-4xl font-bold mb-12 tracking-tight">
                    {isExpired ? "REGISTRATION OPEN" : "REGISTRATION OPENING SOON"}
                </h1>

                {isExpired ? (
                    <div className="mb-8">
                        <p className="text-xl text-gray-400 mb-6">Redirecting to registration page...</p>
                        <div className="animate-spin rounded-full h-14 w-14 border-2 border-t-white border-gray-800 mx-auto"></div>
                    </div>
                ) : (
                    <>
                        <div className="grid grid-cols-4 gap-6 mb-12">
                            <div className="bg-black border border-gray-800 rounded-lg p-5">
                                <div className="text-5xl font-mono font-bold">{formatNumber(timeLeft.days)}</div>
                                <div className="text-gray-500 uppercase text-sm tracking-widest mt-2">Days</div>
                            </div>
                            <div className="bg-black border border-gray-800 rounded-lg p-5">
                                <div className="text-5xl font-mono font-bold">{formatNumber(timeLeft.hours)}</div>
                                <div className="text-gray-500 uppercase text-sm tracking-widest mt-2">Hours</div>
                            </div>
                            <div className="bg-black border border-gray-800 rounded-lg p-5">
                                <div className="text-5xl font-mono font-bold">{formatNumber(timeLeft.minutes)}</div>
                                <div className="text-gray-500 uppercase text-sm tracking-widest mt-2">Minutes</div>
                            </div>
                            <div className="bg-black border border-gray-800 rounded-lg p-5">
                                <div className="text-5xl font-mono font-bold">{formatNumber(timeLeft.seconds)}</div>
                                <div className="text-gray-500 uppercase text-sm tracking-widest mt-2">Seconds</div>
                            </div>
                        </div>

                        <div className="text-gray-400 mb-4">
                            Mark your calendar:
                        </div>
                        <p className="text-xl font-semibold mb-8">
                            {targetDate.toLocaleDateString(undefined, {
                                weekday: 'long',
                                year: 'numeric',
                                month: 'long',
                                day: 'numeric'
                            })}
                            <span className="mx-2">|</span>
                            {targetDate.toLocaleTimeString(undefined, {
                                hour: '2-digit',
                                minute: '2-digit'
                            })}
                        </p>

                        <div className="mt-10 border-t border-gray-800 pt-6">
                            <p className="text-gray-500">Stay prepared. Registration will be available soon.</p>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
}

export default TimerCount;