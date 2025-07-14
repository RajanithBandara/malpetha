'use client';

import React from 'react';

interface ProgressBarProps {
    currentStep: number;
    totalSteps: number;
}

const ProgressBar: React.FC<ProgressBarProps> = ({ currentStep, totalSteps }) => {
    const stepNames = ['School Info', 'Students', 'Teachers', 'Singers', 'Instruments', 'Review'];

    return (
        <div className="mb-8">
            <div className="flex justify-between items-center mb-4">
                {Array.from({ length: totalSteps }).map((_, index) => (
                    <div key={index + 1} className="flex flex-col items-center">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold transition-all duration-300 ${
                            currentStep >= index + 1
                                ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-lg'
                                : 'bg-gray-200 text-gray-500'
                        }`}>
                            {index + 1}
                        </div>
                        <span className="text-xs mt-1 text-gray-600 text-center">
                            {stepNames[index]}
                        </span>
                    </div>
                ))}
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                    className="bg-gradient-to-r from-emerald-500 to-teal-500 h-2 rounded-full transition-all duration-500"
                    style={{ width: `${(currentStep / totalSteps) * 100}%` }}
                ></div>
            </div>
        </div>
    );
};

export default ProgressBar;