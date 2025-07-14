'use client';

import React from 'react';
import { StepProps } from './types';
import StepHeader from "@/components/register-components/StepHeader";

const SingersStep: React.FC<StepProps> = ({ formData, handleArrayChange }) => {
    return (
        <div className="space-y-6 animate-fade-in">
            <StepHeader
                icon="🎤"
                title="Singing Participants"
                description="Maximum 12 singers can participate"
                iconBgColor="bg-gradient-to-r from-pink-500 to-rose-500"
            />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {formData.singers.map((singer, i) => (
                    <div key={i} className="bg-gradient-to-r from-pink-50 to-rose-50 p-4 rounded-xl border border-pink-100">
                        <div className="flex items-center gap-2 mb-3">
                            <span className="w-6 h-6 bg-pink-500 text-white rounded-full flex items-center justify-center text-xs font-bold">
                                {i + 1}
                            </span>
                            <span className="text-sm font-semibold text-gray-700">Singer {i + 1}</span>
                        </div>
                        <input
                            type="text"
                            placeholder="Singer name"
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent text-sm bg-white/70"
                            value={singer}
                            onChange={(e) => handleArrayChange('singers', i, null, e.target.value)}
                        />
                    </div>
                ))}
            </div>
        </div>
    );
};

export default SingersStep;