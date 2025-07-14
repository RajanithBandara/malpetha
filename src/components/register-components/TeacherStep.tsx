'use client';
import React, { useState } from 'react';
import { StepProps } from './types';
import StepHeader from "@/components/register-components/StepHeader";
import { validateStudentTeacher } from '@/utils/validation';

const TeachersStep: React.FC<StepProps> = ({ formData, handleArrayChange }) => {
    const [maxTeachers, setMaxTeachers] = useState(3);
    const [errors, setErrors] = useState<Record<string, Record<string, string>>>({});
    const [touched, setTouched] = useState<Record<string, Record<string, boolean>>>({});

    const addMoreTeachers = () => {
        // Add 3 more teacher slots, up to a reasonable limit
        if (maxTeachers < 20) {
            setMaxTeachers(prev => prev + 3);

            // Extend the formData.teachers array if needed
            const currentLength = formData.teachers.length;
            if (currentLength < maxTeachers + 3) {
                // Add empty slots one by one
                for (let i = currentLength; i < maxTeachers + 3; i++) {
                    handleArrayChange('teachers', i, 'name', '');
                    handleArrayChange('teachers', i, 'whatsapp', '');
                }
            }
        }
    };

    const handleBlur = (index: number, field: string) => {
        setTouched(prev => {
            const teacherTouched = prev[index] || {};
            return {
                ...prev,
                [index]: { ...teacherTouched, [field]: true }
            };
        });

        // Validate on blur
        const teacherData = formData.teachers[index];
        const teacherErrors = validateStudentTeacher(teacherData);

        setErrors(prev => ({
            ...prev,
            [index]: teacherErrors
        }));
    };

    // Check if a field is required (first teacher is required)
    const isRequired = (index: number) => index === 0;

    return (
        <div className="space-y-6 animate-fade-in">
            <StepHeader
                icon="👨‍🏫"
                title="Teacher Participants"
                description={`Currently adding ${maxTeachers} teachers`}
                iconBgColor="bg-gradient-to-r from-orange-500 to-red-500"
            />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {formData.teachers.slice(0, maxTeachers).map((teacher, i) => (
                    <div key={i} className="bg-gradient-to-r from-orange-50 to-red-50 p-4 rounded-xl border border-orange-100">
                        <div className="flex items-center gap-2 mb-3">
                            <span className="w-6 h-6 bg-orange-500 text-white rounded-full flex items-center justify-center text-xs font-bold">
                                {i + 1}
                            </span>
                            <span className="text-sm font-semibold text-gray-700">
                                Teacher {i + 1}
                                {isRequired(i) && <span className="text-red-500 ml-1">*</span>}
                            </span>
                        </div>
                        <div className="space-y-3">
                            <div>
                                <input
                                    type="text"
                                    placeholder={`Teacher name${isRequired(i) ? ' (Required)' : ''}`}
                                    className={`w-full px-3 py-2 border ${
                                        touched[i]?.name && errors[i]?.name
                                            ? 'border-red-300 focus:ring-red-500'
                                            : 'border-gray-300 focus:ring-orange-500'
                                    } rounded-lg focus:outline-none focus:ring-2 focus:border-transparent text-sm bg-white/70`}
                                    value={teacher?.name || ''}
                                    onChange={(e) => {
                                        handleArrayChange('teachers', i, 'name', e.target.value);
                                        // Validate on change if already touched
                                        if (touched[i]?.name) {
                                            const teacherData = {
                                                ...formData.teachers[i],
                                                name: e.target.value
                                            };
                                            const teacherErrors = validateStudentTeacher(teacherData);
                                            setErrors(prev => ({
                                                ...prev,
                                                [i]: { ...prev[i], name: teacherErrors.name }
                                            }));
                                        }
                                    }}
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
                                    placeholder={`WhatsApp number${isRequired(i) ? ' (Required)' : ''}`}
                                    className={`w-full px-3 py-2 border ${
                                        touched[i]?.whatsapp && errors[i]?.whatsapp
                                            ? 'border-red-300 focus:ring-red-500'
                                            : 'border-gray-300 focus:ring-orange-500'
                                    } rounded-lg focus:outline-none focus:ring-2 focus:border-transparent text-sm bg-white/70`}
                                    value={teacher?.whatsapp || ''}
                                    onChange={(e) => {
                                        handleArrayChange('teachers', i, 'whatsapp', e.target.value);
                                        // Validate on change if already touched
                                        if (touched[i]?.whatsapp) {
                                            const teacherData = {
                                                ...formData.teachers[i],
                                                whatsapp: e.target.value
                                            };
                                            const teacherErrors = validateStudentTeacher(teacherData);
                                            setErrors(prev => ({
                                                ...prev,
                                                [i]: { ...prev[i], whatsapp: teacherErrors.whatsapp }
                                            }));
                                        }
                                    }}
                                    onBlur={() => handleBlur(i, 'whatsapp')}
                                    required={isRequired(i)}
                                />
                                {touched[i]?.whatsapp && errors[i]?.whatsapp && (
                                    <p className="text-red-500 text-xs mt-1">{errors[i].whatsapp}</p>
                                )}
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <div className="flex justify-center mt-4">
                <button
                    type="button"
                    onClick={addMoreTeachers}
                    className="px-4 py-2 bg-orange-100 hover:bg-orange-200 text-orange-700 rounded-lg transition-all duration-200 flex items-center gap-2"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                        <path d="M8 0a1 1 0 0 1 1 1v6h6a1 1 0 1 1 0 2H9v6a1 1 0 1 1-2 0V9H1a1 1 0 0 1 0-2h6V1a1 1 0 0 1 1-1z"/>
                    </svg>
                    Add 3 More Teachers
                </button>
            </div>
        </div>
    );
};

export default TeachersStep;