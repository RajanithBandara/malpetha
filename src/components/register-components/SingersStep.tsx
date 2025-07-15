// src/components/register-components/SingersStep.tsx
'use client';

import React, { useState, useEffect } from 'react';
import { StepProps } from './types';
import StepHeader from "@/components/register-components/StepHeader";
import { validateParticipantName } from '@/utils/validation';

const SingersStep: React.FC<StepProps> = ({ formData, handleArrayChange }) => {
    const [maxSingers, setMaxSingers] = useState(8);
    const [errors, setErrors] = useState<Record<number, string>>({});
    const [touched, setTouched] = useState<Record<number, boolean>>({});

    // Initialize with minimum 8 singers
    useEffect(() => {
        // Ensure we have at least 8 singer entries initialized
        const currentLength = formData.singers.length;
        if (currentLength < 8) {
            for (let i = currentLength; i < 8; i++) {
                handleArrayChange('singers', i, null, '');
            }
        }
        setMaxSingers(Math.max(8, currentLength));
    }, []);

    const addMoreSingers = () => {
        if (maxSingers < 12) {
            const newMax = Math.min(maxSingers + 4, 12);
            setMaxSingers(newMax);

            // Extend the formData.singers array if needed
            const currentLength = formData.singers.length;
            if (currentLength < newMax) {
                // Add empty slots one by one
                for (let i = currentLength; i < newMax; i++) {
                    handleArrayChange('singers', i, null, '');
                }
            }
        }
    };

    const handleBlur = (index: number) => {
        setTouched(prev => ({ ...prev, [index]: true }));

        // Validate on blur
        const singerName = formData.singers[index];
        const singerError = validateParticipantName(singerName);

        setErrors(prev => ({
            ...prev,
            [index]: singerError
        }));
    };

    // Check if a singer entry is required (first 8 singers are required)
    const isRequired = (index: number) => index < 8;

    return (
        <div className="space-y-6 animate-fade-in">
            <StepHeader
                icon="🎤"
                title="Singing Participants"
                description={`Minimum 8, maximum 12 singers (showing ${maxSingers})`}
                iconBgColor="bg-gradient-to-r from-pink-500 to-rose-500"
            />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {formData.singers.slice(0, maxSingers).map((singer, i) => (
                    <div key={i} className="bg-gradient-to-r from-pink-50 to-rose-50 p-4 rounded-xl border border-pink-100">
                        <div className="flex items-center gap-2 mb-3">
                            <span className="w-6 h-6 bg-pink-500 text-white rounded-full flex items-center justify-center text-xs font-bold">
                                {i + 1}
                            </span>
                            <span className="text-sm font-semibold text-gray-700">
                                Singer {i + 1}
                                {isRequired(i) && <span className="text-red-500 ml-1">*</span>}
                            </span>
                        </div>
                        <div>
                            <input
                                type="text"
                                placeholder={`${isRequired(i) ? '* ' : ''}Singer name`}
                                className={`w-full px-3 py-2 border ${touched[i] && errors[i] ? 'border-red-300 focus:ring-red-500' : 'border-gray-300 focus:ring-pink-500'} rounded-lg focus:outline-none focus:ring-2 focus:border-transparent text-sm bg-white/70`}
                                value={singer || ''}
                                onChange={(e) => handleArrayChange('singers', i, null, e.target.value)}
                                onBlur={() => handleBlur(i)}
                                required={isRequired(i)}
                            />
                            {touched[i] && errors[i] && (
                                <p className="text-red-500 text-xs mt-1">{errors[i]}</p>
                            )}
                        </div>
                    </div>
                ))}
            </div>

            <div className="flex justify-center mt-4">
                {maxSingers < 12 && (
                    <button
                        type="button"
                        onClick={addMoreSingers}
                        className="px-4 py-2 bg-pink-100 hover:bg-pink-200 text-pink-700 rounded-lg transition-all duration-200 flex items-center gap-2"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                            <path d="M8 0a1 1 0 0 1 1 1v6h6a1 1 0 1 1 0 2H9v6a1 1 0 1 1-2 0V9H1a1 1 0 0 1 0-2h6V1a1 1 0 0 1 1-1z"/>
                        </svg>
                        Add More Singers ({maxSingers}/12)
                    </button>
                )}
            </div>
        </div>
    );
};

export default SingersStep;