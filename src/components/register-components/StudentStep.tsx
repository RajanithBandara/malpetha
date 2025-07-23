'use client';

import React, { useState, useEffect } from 'react';
import { StepProps } from './types';
import StepHeader from "@/components/register-components/StepHeader";
import { validateStudentTeacher } from '@/utils/validation';

const StudentsStep: React.FC<StepProps> = ({ formData, handleArrayChange }) => {
    const [visibleStudents, setVisibleStudents] = useState(10);
    const [errors, setErrors] = useState<Record<string, Record<string, string>>>({});
    const [touched, setTouched] = useState<Record<string, Record<string, boolean>>>({});

    // Ensure we have at least 10 student entries initialized
    useEffect(() => {
        const currentLength = formData.students.length;
        if (currentLength < 10) {
            for (let i = currentLength; i < 10; i++) {
                handleArrayChange('students', i, 'name', '');
                handleArrayChange('students', i, 'whatsapp', '');
                handleArrayChange('students', i, 'birthDate', '');
            }
        }
    }, []);

    const addMoreStudents = () => {
        if (visibleStudents < 20) {
            const newCount = Math.min(visibleStudents + 5, 20);

            // Initialize new student entries if needed
            for (let i = formData.students.length; i < newCount; i++) {
                handleArrayChange('students', i, 'name', '');
                handleArrayChange('students', i, 'whatsapp', '');
                handleArrayChange('students', i, 'birthDate', '');
            }

            setVisibleStudents(newCount);
        }
    };

    const handleBlur = (index: number, field: string) => {
        setTouched(prev => {
            const studentTouched = prev[index] || {};
            return {
                ...prev,
                [index]: { ...studentTouched, [field]: true }
            };
        });

        // Validate on blur
        const studentData = formData.students[index];
        const studentErrors = validateStudentTeacher(studentData);

        setErrors(prev => ({
            ...prev,
            [index]: studentErrors
        }));
    };

    // Check if a student entry is required (first 10 students are required)
    const isRequired = (index: number) => index < 10;

    return (
        <div className="space-y-6 animate-fade-in">
            <StepHeader
                icon="👥"
                title="Student Participants"
                description="Minimum 10, maximum 20 students"
                iconBgColor="bg-gradient-to-r from-blue-500 to-purple-500"
            />

            <div className="space-y-4">
                {Array.from({ length: visibleStudents }).map((_, i) => (
                    <div key={i} className="bg-gradient-to-r from-blue-50 to-purple-50 p-4 rounded-xl border border-blue-100">
                        <div className="flex items-center justify-between mb-2">
                            <div className="flex items-center gap-2">
                                <span className="w-6 h-6 bg-blue-500 text-white rounded-full flex items-center justify-center text-xs font-bold">
                                    {i + 1}
                                </span>
                                <span className="text-sm font-semibold text-gray-700">
                                    {formData.students[i]?.name ? formData.students[i].name : `Student ${i + 1}`}
                                    {isRequired(i) && <span className="text-red-500 ml-1">*</span>}
                                </span>
                            </div>
                        </div>

                        <div className="space-y-3 mt-3 pt-3 border-t border-blue-100">
                            <div>
                                <input
                                    type="text"
                                    placeholder={`${isRequired(i) ? '* ' : ''}Student name`}
                                    className={`w-full px-3 py-2 border ${touched[i]?.name && errors[i]?.name ? 'border-red-300 focus:ring-red-500' : 'border-gray-300 focus:ring-blue-500'} rounded-lg focus:outline-none focus:ring-2 focus:border-transparent text-sm bg-white/70`}
                                    value={formData.students[i]?.name || ''}
                                    onChange={(e) => handleArrayChange('students', i, 'name', e.target.value)}
                                    onBlur={() => handleBlur(i, 'name')}
                                    required={isRequired(i)}
                                />
                                {touched[i]?.name && errors[i]?.name && (
                                    <p className="text-red-500 text-xs mt-1">{errors[i].name}</p>
                                )}
                            </div>

                            <div>
                                <input
                                    type="tel"
                                    placeholder={`${isRequired(i) ? '* ' : ''}WhatsApp number`}
                                    className={`w-full px-3 py-2 border ${touched[i]?.whatsapp && errors[i]?.whatsapp ? 'border-red-300 focus:ring-red-500' : 'border-gray-300 focus:ring-blue-500'} rounded-lg focus:outline-none focus:ring-2 focus:border-transparent text-sm bg-white/70`}
                                    value={formData.students[i]?.whatsapp || ''}
                                    onChange={(e) => handleArrayChange('students', i, 'whatsapp', e.target.value)}
                                    onBlur={() => handleBlur(i, 'whatsapp')}
                                    required={isRequired(i)}
                                />
                                {touched[i]?.whatsapp && errors[i]?.whatsapp && (
                                    <p className="text-red-500 text-xs mt-1">{errors[i].whatsapp}</p>
                                )}
                            </div>

                            <div>
                                <input
                                    type="text"
                                    placeholder={`${isRequired(i) ? '* ' : ''}Grade`}
                                    className={`w-full px-3 py-2 border ${touched[i]?.grade && errors[i]?.grade ? 'border-red-300 focus:ring-red-500' : 'border-gray-300 focus:ring-blue-500'} rounded-lg focus:outline-none focus:ring-2 focus:border-transparent text-sm bg-white/70`}
                                    value={formData.students[i]?.grade || ''}
                                    onChange={(e) => handleArrayChange('students', i, 'grade', e.target.value)}
                                    onBlur={() => handleBlur(i, 'grade')}
                                    required={isRequired(i)}
                                />
                            </div>

                            <div>
                                <input
                                    type={"text"}
                                    placeholder={`${isRequired(i) ? '* ' : ''}Grade`}
                                    className={`w-full px-3 py-2 border ${touched[i]?.grade && errors[i]?.grade ? 'border-red-300 focus:ring-red-500' : 'border-gray-300 focus:ring-blue-500'} rounded-lg focus:outline-none focus:ring-2 focus:border-transparent text-sm bg-white/70`}
                                    value={formData.students[i]?.grade || ''}
                                    onChange={(e) => handleArrayChange('students', i, 'grade', e.target.value)}
                                    onBlur={() => handleBlur(i, 'grade')}
                                    required={isRequired(i)}/>
                                {touched[i]?.grade && errors[i]?.grade && (
                                    <p className="text-red-500 text-xs mt-1">{errors[i].grade}</p>
                                )}
                            </div>

                            <div>
                                <label className="block text-xs text-gray-600 mb-1">
                                    {isRequired(i) ? '* ' : ''}Date of Birth
                                </label>
                                <input
                                    type="date"
                                    className={`w-full px-3 py-2 border ${touched[i]?.birthDate && errors[i]?.birthDate ? 'border-red-300 focus:ring-red-500' : 'border-gray-300 focus:ring-blue-500'} rounded-lg focus:outline-none focus:ring-2 focus:border-transparent text-sm bg-white/70`}
                                    value={formData.students[i]?.birthDate || ''}
                                    onChange={(e) => handleArrayChange('students', i, 'birthDate', e.target.value)}
                                    onBlur={() => handleBlur(i, 'birthDate')}
                                    required={isRequired(i)}
                                />
                                {touched[i]?.birthDate && errors[i]?.birthDate && (
                                    <p className="text-red-500 text-xs mt-1">{errors[i].birthDate}</p>
                                )}
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {visibleStudents < 20 && (
                <div className="flex justify-center mt-8 border-t pt-8 border-gray-200">
                    <button
                        type="button"
                        onClick={addMoreStudents}
                        className="px-6 py-2.5 bg-blue-100 hover:bg-blue-200 text-blue-700 rounded-lg transition-all duration-200 flex items-center gap-2 shadow-sm"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                            <path d="M8 0a1 1 0 0 1 1 1v6h6a1 1 0 1 1 0 2H9v6a1 1 0 1 1-2 0V9H1a1 1 0 0 1 0-2h6V1a1 1 0 0 1 1-1z"/>
                        </svg>
                        Add More Students ({visibleStudents}/20)
                    </button>
                </div>
            )}
        </div>
    );
};

export default StudentsStep;