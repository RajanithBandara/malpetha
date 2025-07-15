'use client';

import React, { useState, useEffect } from 'react';
import { StepProps } from './types';
import StepHeader from "@/components/register-components/StepHeader";

const InstrumentsStep: React.FC<StepProps> = ({ formData, handleArrayChange }) => {
    const [maxStudentPlayers, setMaxStudentPlayers] = useState(8);
    const [errors, setErrors] = useState<Record<string, Record<number, Record<string, string>>>>({
        studentInstrumentPlayers: {},
        teacherInstrumentPlayers: {},
    });
    const [touched, setTouched] = useState<Record<string, Record<number, Record<string, boolean>>>>({
        studentInstrumentPlayers: {},
        teacherInstrumentPlayers: {},
    });

    // Initialize with minimum players
    useEffect(() => {
        // Ensure we have at least 8 student instrument players initialized
        const currentStudentLength = formData.studentInstrumentPlayers.length;
        if (currentStudentLength < 8) {
            for (let i = currentStudentLength; i < 8; i++) {
                handleArrayChange('studentInstrumentPlayers', i, null, '');
            }
        }

        // Ensure we have exactly 3 teacher instrument players initialized
        const currentTeacherLength = formData.teacherInstrumentPlayers.length;
        if (currentTeacherLength < 3) {
            for (let i = currentTeacherLength; i < 3; i++) {
                handleArrayChange('teacherInstrumentPlayers', i, null, '');
            }
        }
    }, [formData.studentInstrumentPlayers.length, formData.teacherInstrumentPlayers.length, handleArrayChange]);

    const validateField = (value: string, fieldName: string): string => {
        if (!value?.trim()) {
            return `${fieldName} is required`;
        }
        return "";
    };

    const handleBlur = (field: string, index: number, subField: string) => {
        // Mark field as touched
        setTouched(prev => ({
            ...prev,
            [field]: {
                ...(prev[field] || {}),
                [index]: {
                    ...(prev[field]?.[index] || {}),
                    [subField]: true
                }
            }
        }));

        // Get the value for validation
        const playerString = (formData[field as keyof typeof formData] as string[])[index] || '';
        let value = '';

        // Parse the combined string to get name or instrument
        if (subField === 'name') {
            value = playerString.split(' - ')[0] || '';
        } else if (subField === 'instrument') {
            value = playerString.split(' - ')[1] || '';
        }

        // Validate the field
        const errorMessage = validateField(value, subField === 'name' ? 'Player name' : 'Instrument');

        setErrors(prev => ({
            ...prev,
            [field]: {
                ...(prev[field] || {}),
                [index]: {
                    ...(prev[field]?.[index] || {}),
                    [subField]: errorMessage
                }
            }
        }));
    };

    const handlePlayerChange = (field: string, i: number, subField: string | null, value: string) => {
        // Get the current combined value
        const currentValue = (formData[field as keyof typeof formData] as string[])[i] || '';
        let name = currentValue.split(' - ')[0] || '';
        let instrument = currentValue.split(' - ')[1] || '';

        // Update the appropriate part
        if (subField === 'name') {
            name = value;
        } else if (subField === 'instrument') {
            instrument = value;
        }

        // Combine name and instrument
        const combinedValue = name + (instrument ? ` - ${instrument}` : '');

        // Use the parent component's handleArrayChange to update the form data
        handleArrayChange(field, i, null, combinedValue);
    };

    const addMorePlayers = (field: string, count: number) => {
        if (field === 'studentInstrumentPlayers' && maxStudentPlayers < 20) {
            const newMax = Math.min(maxStudentPlayers + count, 20);
            setMaxStudentPlayers(newMax);

            // Add empty entries as needed
            for (let i = formData.studentInstrumentPlayers.length; i < newMax; i++) {
                handleArrayChange('studentInstrumentPlayers', i, null, '');
            }
        }
    };

    const getColorByField = (field: string) => {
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
            default: return {
                bg: 'from-gray-50 to-gray-100',
                border: 'border-gray-200',
                button: 'bg-gray-100 hover:bg-gray-200 text-gray-700',
                circle: 'bg-gray-500',
                ring: 'focus:ring-gray-500'
            };
        }
    };

    const renderSection = (
        title: string,
        field: 'studentInstrumentPlayers' | 'teacherInstrumentPlayers',
        icon: string,
        max: number
    ) => {
        const colors = getColorByField(field);
        const addCount = 4;
        const isRequired = (i: number) => i < (field === 'studentInstrumentPlayers' ? 2 : 1);
        const maxAllowed = field === 'studentInstrumentPlayers' ? 20 : 3;
        const showAddButton = field === 'studentInstrumentPlayers' && max < maxAllowed;

        return (
            <div className="space-y-4">
                <div className="flex items-center gap-3 mb-3">
                    <span className="text-xl">{icon}</span>
                    <div>
                        <h3 className="text-lg font-semibold text-gray-800">{title}</h3>
                        <p className="text-sm text-gray-600">
                            {field === 'studentInstrumentPlayers'
                                ? `Maximum ${maxAllowed} participants (showing ${max})`
                                : `Fixed at ${maxAllowed} participants`
                            }
                        </p>
                    </div>
                </div>

                <div className="grid grid-cols-1 gap-3">
                    {Array.from({length: max}).map((_, i) => {
                        // Parse the current combined value
                        const combinedValue = (formData[field] as string[])[i] || '';
                        const [name = '', instrument = ''] = combinedValue.split(' - ');

                        return (
                            <div key={i} className={`bg-gradient-to-r ${colors.bg} p-4 rounded-xl border ${colors.border}`}>
                                <div className="flex items-center gap-2 mb-3">
                                    <span className={`w-6 h-6 ${colors.circle} text-white rounded-full flex items-center justify-center text-xs font-bold`}>
                                        {i + 1}
                                    </span>
                                    <span className="text-sm font-semibold text-gray-700">
                                        {field === 'studentInstrumentPlayers' ? 'Student' : 'Teacher'} Instrument Player {i + 1}
                                        {isRequired(i) && <span className="text-red-500 ml-1">*</span>}
                                    </span>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                    <div>
                                        <label className="block text-xs font-medium text-gray-600 mb-1">
                                            Player Name {isRequired(i) && <span className="text-red-500">*</span>}
                                        </label>
                                        <input
                                            type="text"
                                            placeholder="Player name"
                                            className={`w-full px-3 py-2 border ${
                                                touched[field]?.[i]?.name && errors[field]?.[i]?.name
                                                    ? 'border-red-300 focus:ring-red-500'
                                                    : `border-gray-300 ${colors.ring}`
                                            } rounded-lg focus:outline-none focus:ring-2 focus:border-transparent text-sm bg-white/70`}
                                            value={name || ''}
                                            onChange={(e) => {
                                                handlePlayerChange(field, i, 'name', e.target.value);
                                                if (touched[field]?.[i]?.name) {
                                                    const errorMsg = validateField(e.target.value, 'Player name');
                                                    setErrors(prev => ({
                                                        ...prev,
                                                        [field]: {
                                                            ...prev[field],
                                                            [i]: {
                                                                ...(prev[field]?.[i] || {}),
                                                                name: errorMsg
                                                            }
                                                        }
                                                    }));
                                                }
                                            }}
                                            onBlur={() => handleBlur(field, i, 'name')}
                                            required={isRequired(i)}
                                        />
                                        {touched[field]?.[i]?.name && errors[field]?.[i]?.name && (
                                            <p className="text-red-500 text-xs mt-1">{errors[field][i].name}</p>
                                        )}
                                    </div>

                                    <div>
                                        <label className="block text-xs font-medium text-gray-600 mb-1">
                                            Instrument {isRequired(i) && <span className="text-red-500">*</span>}
                                        </label>
                                        <input
                                            type="text"
                                            placeholder="Instrument"
                                            className={`w-full px-3 py-2 border ${
                                                touched[field]?.[i]?.instrument && errors[field]?.[i]?.instrument
                                                    ? 'border-red-300 focus:ring-red-500'
                                                    : `border-gray-300 ${colors.ring}`
                                            } rounded-lg focus:outline-none focus:ring-2 focus:border-transparent text-sm bg-white/70`}
                                            value={instrument || ''}
                                            onChange={(e) => {
                                                handlePlayerChange(field, i, 'instrument', e.target.value);
                                                if (touched[field]?.[i]?.instrument) {
                                                    const errorMsg = validateField(e.target.value, 'Instrument');
                                                    setErrors(prev => ({
                                                        ...prev,
                                                        [field]: {
                                                            ...prev[field],
                                                            [i]: {
                                                                ...(prev[field]?.[i] || {}),
                                                                instrument: errorMsg
                                                            }
                                                        }
                                                    }));
                                                }
                                            }}
                                            onBlur={() => handleBlur(field, i, 'instrument')}
                                            required={isRequired(i)}
                                        />
                                        {touched[field]?.[i]?.instrument && errors[field]?.[i]?.instrument && (
                                            <p className="text-red-500 text-xs mt-1">{errors[field][i].instrument}</p>
                                        )}
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>

                {showAddButton && (
                    <div className="flex justify-center">
                        <button
                            type="button"
                            onClick={() => addMorePlayers(field, addCount)}
                            className={`px-4 py-2 ${colors.button} rounded-lg transition-all duration-200 flex items-center gap-2`}
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                                <path d="M8 0a1 1 0 0 1 1 1v6h6a1 1 0 1 1 0 2H9v6a1 1 0 1 1-2 0V9H1a1 1 0 0 1 0-2h6V1a1 1 0 0 1 1-1z"/>
                            </svg>
                            Add {addCount} More {title.split(' ').slice(-1)[0]}
                        </button>
                    </div>
                )}
            </div>
        );
    };

    return (
        <div className="space-y-8 animate-fade-in">
            <StepHeader
                icon="🎵"
                title="Instruments & Special Roles"
                description="Add instrument players and their instruments"
                iconBgColor="bg-gradient-to-r from-purple-500 to-indigo-500"
            />

            <div className="grid grid-cols-1 gap-8">
                {renderSection("Student Instrument Players", "studentInstrumentPlayers", "🎸", maxStudentPlayers)}
                {renderSection("Teacher Instrument Players", "teacherInstrumentPlayers", "🎹", 3)}
            </div>
        </div>
    );
};

export default InstrumentsStep;