'use client';
import React, { useState, useEffect } from 'react';
import { StepProps } from './types';
import StepHeader from "@/components/register-components/StepHeader";
import { validateStudentTeacher } from '@/utils/validation';

const TeachersStep: React.FC<StepProps> = ({ formData, handleArrayChange }) => {
    const [maxTeachers] = useState(3);
    const [maxCoachingTeachers] = useState(2);
    const [errors, setErrors] = useState<Record<string, Record<string, string>>>({});
    const [touched, setTouched] = useState<Record<string, Record<string, boolean>>>({});

    // Initialize with minimum coaching teachers
    useEffect(() => {
        // Ensure we have exactly 3 teacher participants initialized
        const currentTeacherLength = formData.teachers.length;
        if (currentTeacherLength < 3) {
            for (let i = currentTeacherLength; i < 3; i++) {
                handleArrayChange('teachers', i, 'name', '');
                handleArrayChange('teachers', i, 'whatsapp', '');
                handleArrayChange('teachers', i, 'idNumber', '');
            }
        }

        // Ensure we have exactly 2 coaching teachers initialized
        const currentCoachingTeacherLength = formData.coachingTeachers.length;
        if (currentCoachingTeacherLength < 2) {
            for (let i = currentCoachingTeacherLength; i < 2; i++) {
                handleArrayChange('coachingTeachers', i, null, '');
                handleArrayChange('coachingTeacherswhatsappNumber', i, null, '');
                handleArrayChange('coachingTeachersidNumber', i, null, '');
            }
        }
    }, [formData.teachers.length, formData.coachingTeachers.length, handleArrayChange]);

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
        <div className="space-y-8 animate-fade-in">
            <StepHeader
                icon="👨‍🏫"
                title="Teacher Participants"
                description="Add teacher participants and coaching teachers"
                iconBgColor="bg-gradient-to-r from-orange-500 to-red-500"
            />

            <div className="space-y-8">
                {/* Regular Teachers Section */}
                <div>
                    <h3 className="text-lg font-semibold text-gray-800 mb-3">Participating Teachers</h3>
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
                                    <div>
                                        <input
                                            type="text"
                                            placeholder={`ID Number${isRequired(i) ? ' (Required)' : ''}`}
                                            className={`w-full px-3 py-2 border ${
                                                touched[i]?.idNumber && errors[i]?.idNumber
                                                    ? 'border-red-300 focus:ring-red-500'
                                                    : 'border-gray-300 focus:ring-orange-500'
                                            } rounded-lg focus:outline-none focus:ring-2 focus:border-transparent text-sm bg-white/70`}
                                            value={teacher?.idNumber || ''}
                                            onChange={(e) => {
                                                handleArrayChange('teachers', i, 'idNumber', e.target.value);
                                                // Validate on change if already touched
                                                if (touched[i]?.idNumber) {
                                                    const teacherData = {
                                                        ...formData.teachers[i],
                                                        idNumber: e.target.value
                                                    };
                                                    const teacherErrors = validateStudentTeacher(teacherData);
                                                    setErrors(prev => ({
                                                        ...prev,
                                                        [i]: { ...prev[i], idNumber: teacherErrors.idNumber }
                                                    }));
                                                }
                                            }}
                                            onBlur={() => handleBlur(i, 'idNumber')}
                                            required={isRequired(i)}
                                        />
                                        {touched[i]?.idNumber && errors[i]?.idNumber && (
                                            <p className="text-red-500 text-xs mt-1">{errors[i].idNumber}</p>
                                        )}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div>
                    <h3 className="text-lg font-semibold text-gray-800 mb-3">Coaching Teachers</h3>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                        {Array.from({ length: maxCoachingTeachers }).map((_, i) => (
                            <div key={i} className="bg-gradient-to-r from-blue-50 to-cyan-50 p-4 rounded-xl border border-blue-100">
                                <div className="flex items-center gap-2 mb-3">
                                    <span className="w-6 h-6 bg-blue-500 text-white rounded-full flex items-center justify-center text-xs font-bold">
                                        {i + 1}
                                    </span>
                                    <span className="text-sm font-semibold text-gray-700">
                                        Coaching Teacher {i + 1}
                                    </span>
                                </div>
                                <div>
                                    <input
                                        type="text"
                                        placeholder="Coaching teacher name"
                                        className="w-full px-3 py-2 border border-gray-300 focus:ring-blue-500 rounded-lg focus:outline-none focus:ring-2 focus:border-transparent text-sm bg-white/70"
                                        value={formData.coachingTeachers[i] || ''}
                                        onChange={(e) => handleArrayChange('coachingTeachers', i, null, e.target.value)}
                                    />
                                </div>
                                <div className="mt-3">
                                    <input
                                        type="tel"
                                        placeholder="Coaching teacher WhatsApp number"
                                        className="w-full px-3 py-2 border border-gray-300 focus:ring-blue-500 rounded-lg focus:outline-none focus:ring-2 focus:border-transparent text-sm bg-white/70"
                                        value={formData.coachingTeacherswhatsappNumber[i] || ''}
                                        onChange={(e) => handleArrayChange('coachingTeacherswhatsappNumber', i, null, e.target.value)}
                                    />
                                </div>
                                <div className="mt-3">
                                    <input
                                        type="text"
                                        placeholder="Coaching teacher ID"
                                        className="w-full px-3 py-2 border border-gray-300 focus:ring-blue-500 rounded-lg focus:outline-none focus:ring-2 focus:border-transparent text-sm bg-white/70"
                                        value={formData.coachingTeachersidNumber[i] || ''}
                                        onChange={(e) => handleArrayChange('coachingTeachersidNumber', i, null, e.target.value)}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TeachersStep;