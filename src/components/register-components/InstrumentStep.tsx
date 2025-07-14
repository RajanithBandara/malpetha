'use client';

import React, { useState } from 'react';
import { StepProps } from './types';
import StepHeader from "@/components/register-components/StepHeader";

type InstrumentField = 'studentInstrumentPlayers' | 'teacherInstrumentPlayers' | 'coachingTeachers' | 'inChargeTeachers';

const InstrumentsStep: React.FC<StepProps> = ({ formData, handleArrayChange }) => {
    const [maxStudentPlayers, setMaxStudentPlayers] = useState(2);
    const [maxTeacherPlayers, setMaxTeacherPlayers] = useState(2);
    const [maxCoachingTeachers, setMaxCoachingTeachers] = useState(2);
    const [maxInChargeTeachers, setMaxInChargeTeachers] = useState(2);
    const [errors, setErrors] = useState<Record<InstrumentField, Record<number, string>>>({
        studentInstrumentPlayers: {},
        teacherInstrumentPlayers: {},
        coachingTeachers: {},
        inChargeTeachers: {}
    });
    const [touched, setTouched] = useState<Record<InstrumentField, Record<number, boolean>>>({
        studentInstrumentPlayers: {},
        teacherInstrumentPlayers: {},
        coachingTeachers: {},
        inChargeTeachers: {}
    });

    // Validate name field - simple check for non-empty string
    const validateName = (value: string): string => {
        return !value.trim() ? "Name is required" : "";
    };

    const handleBlur = (field: InstrumentField, index: number) => {
        // Mark field as touched
        setTouched(prev => ({
            ...prev,
            [field]: {
                ...prev[field],
                [index]: true
            }
        }));

        // Validate on blur
        const value = (formData[field] as string[])[index];
        const errorMessage = validateName(value);

        setErrors(prev => ({
            ...prev,
            [field]: {
                ...prev[field],
                [index]: errorMessage
            }
        }));
    };

    const addMoreFields = (field: InstrumentField, count: number) => {
        switch(field) {
            case 'studentInstrumentPlayers':
                if (maxStudentPlayers < 20) {
                    setMaxStudentPlayers(prev => prev + count);
                    extendArray(field, maxStudentPlayers, count);
                }
                break;
            case 'teacherInstrumentPlayers':
                if (maxTeacherPlayers < 20) {
                    setMaxTeacherPlayers(prev => prev + count);
                    extendArray(field, maxTeacherPlayers, count);
                }
                break;
            case 'coachingTeachers':
                if (maxCoachingTeachers < 10) {
                    setMaxCoachingTeachers(prev => prev + count);
                    extendArray(field, maxCoachingTeachers, count);
                }
                break;
            case 'inChargeTeachers':
                if (maxInChargeTeachers < 10) {
                    setMaxInChargeTeachers(prev => prev + count);
                    extendArray(field, maxInChargeTeachers, count);
                }
                break;
        }
    };

    const extendArray = (field: InstrumentField, currentMax: number, addCount: number) => {
        // Safely access the field using type assertion
        const currentArray = formData[field] as string[];
        const currentLength = currentArray.length;

        if (currentLength < currentMax + addCount) {
            for (let i = currentLength; i < currentMax + addCount; i++) {
                // Cast the handleArrayChange parameters to match the expected types
                handleArrayChange(field, i, null, '');
            }
        }
    };

    const getColorByField = (field: InstrumentField) => {
        switch(field) {
            case 'studentInstrumentPlayers': return {
                bg: 'from-purple-50 to-violet-50',
                border: 'border-purple-100',
                button: 'bg-purple-100 hover:bg-purple-200 text-purple-700',
                circle: 'bg-purple-500',
                ring: 'focus:ring-purple-500'
            };
            case 'teacherInstrumentPlayers': return {
                bg: 'from-indigo-50 to-blue-50',
                border: 'border-indigo-100',
                button: 'bg-indigo-100 hover:bg-indigo-200 text-indigo-700',
                circle: 'bg-indigo-500',
                ring: 'focus:ring-indigo-500'
            };
            case 'coachingTeachers': return {
                bg: 'from-blue-50 to-sky-50',
                border: 'border-blue-100',
                button: 'bg-blue-100 hover:bg-blue-200 text-blue-700',
                circle: 'bg-blue-500',
                ring: 'focus:ring-blue-500'
            };
            case 'inChargeTeachers': return {
                bg: 'from-cyan-50 to-teal-50',
                border: 'border-cyan-100',
                button: 'bg-cyan-100 hover:bg-cyan-200 text-cyan-700',
                circle: 'bg-cyan-500',
                ring: 'focus:ring-cyan-500'
            };
            default: return {
                bg: 'from-gray-50 to-gray-100',
                border: 'border-gray-200',
                button: 'bg-gray-100 hover:bg-gray-200 text-gray-700',
                circle: 'bg-gray-500',
                ring: 'focus:ring-gray-500'
            };
        }
    };

    const renderSection = (title: string, field: InstrumentField, icon: string, max: number) => {
        const colors = getColorByField(field);
        const addCount = field.includes('Teachers') ? 2 : 4;
        // Safely access array using type assertion
        const items = formData[field] as string[];

        // Get required field status - first player/teacher in each category is required
        const isRequired = (index: number) => index === 0;

        return (
            <div className="space-y-4">
                <div className="flex items-center gap-3 mb-3">
                    <span className="text-xl">{icon}</span>
                    <div>
                        <h3 className="text-lg font-semibold text-gray-800">{title}</h3>
                        <p className="text-sm text-gray-600">Currently adding {max} participants</p>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {items.slice(0, max).map((item, i) => (
                        <div key={i} className={`bg-gradient-to-r ${colors.bg} p-4 rounded-xl border ${colors.border}`}>
                            <div className="flex items-center gap-2 mb-3">
                                <span className={`w-6 h-6 ${colors.circle} text-white rounded-full flex items-center justify-center text-xs font-bold`}>
                                    {i + 1}
                                </span>
                                <span className="text-sm font-semibold text-gray-700">
                                    {title.split(' ').slice(-2).join(' ')} {i + 1}
                                    {isRequired(i) && <span className="text-red-500 ml-1">*</span>}
                                </span>
                            </div>
                            <div>
                                <input
                                    type="text"
                                    placeholder={`${title.split(' ').slice(-1)[0]} ${i + 1}${isRequired(i) ? ' (Required)' : ''}`}
                                    className={`w-full px-3 py-2 border ${
                                        touched[field]?.[i] && errors[field]?.[i]
                                            ? 'border-red-300 focus:ring-red-500'
                                            : `border-gray-300 ${colors.ring}`
                                    } rounded-lg focus:outline-none focus:ring-2 focus:border-transparent text-sm bg-white/70`}
                                    value={item || ''}
                                    onChange={(e) => {
                                        handleArrayChange(field, i, null, e.target.value);
                                        // Validate on change if already touched
                                        if (touched[field]?.[i]) {
                                            const errorMessage = validateName(e.target.value);
                                            setErrors(prev => ({
                                                ...prev,
                                                [field]: {
                                                    ...prev[field],
                                                    [i]: errorMessage
                                                }
                                            }));
                                        }
                                    }}
                                    onBlur={() => handleBlur(field, i)}
                                    required={isRequired(i)}
                                />
                                {touched[field]?.[i] && errors[field]?.[i] && (
                                    <p className="text-red-500 text-xs mt-1">{errors[field][i]}</p>
                                )}
                            </div>
                        </div>
                    ))}
                </div>

                <div className="flex justify-center">
                    <button
                        type="button"
                        onClick={() => addMoreFields(field, addCount)}
                        className={`px-4 py-2 ${colors.button} rounded-lg transition-all duration-200 flex items-center gap-2`}
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                            <path d="M8 0a1 1 0 0 1 1 1v6h6a1 1 0 1 1 0 2H9v6a1 1 0 1 1-2 0V9H1a1 1 0 0 1 0-2h6V1a1 1 0 0 1 1-1z"/>
                        </svg>
                        Add {addCount} More {title.split(' ').slice(-1)[0]}
                    </button>
                </div>
            </div>
        );
    };

    return (
        <div className="space-y-8 animate-fade-in">
            <StepHeader
                icon="🎵"
                title="Instruments & Special Roles"
                description="Add instrument players and special role teachers"
                iconBgColor="bg-gradient-to-r from-purple-500 to-indigo-500"
            />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {renderSection("Student Instrument Players", "studentInstrumentPlayers", "🎸", maxStudentPlayers)}
                {renderSection("Teacher Instrument Players", "teacherInstrumentPlayers", "🎹", maxTeacherPlayers)}
                {renderSection("Coaching Teachers", "coachingTeachers", "🏃‍♂️", maxCoachingTeachers)}
                {renderSection("Teachers in Charge", "inChargeTeachers", "👨‍💼", maxInChargeTeachers)}
            </div>
        </div>
    );
};

export default InstrumentsStep;