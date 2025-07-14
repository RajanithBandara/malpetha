'use client';

import React, { useState } from 'react';
import { StepProps } from './types';
import StepHeader from "@/components/register-components/StepHeader";

const StudentsStep: React.FC<StepProps> = ({ formData, handleArrayChange }) => {
    const [maxStudents, setMaxStudents] = useState(12);

    const addMoreStudents = () => {
        if (maxStudents < 20) {
            setMaxStudents(prev => prev + 5);

            // Extend the formData.students array if needed
            const currentLength = formData.students.length;
            if (currentLength < maxStudents + 5) {
                // Add empty student entries one by one
                for (let i = 0; i < 5; i++) {
                    const newIndex = currentLength + i;
                    handleArrayChange('students', newIndex, 'name', '');
                    handleArrayChange('students', newIndex, 'whatsapp', '');
                }
            }
        }
    };

    return (
        <div className="space-y-6 animate-fade-in">
            <StepHeader
                icon="👥"
                title="Student Participants"
                description={`Add up to ${maxStudents} students`}
                iconBgColor="bg-gradient-to-r from-blue-500 to-purple-500"
            />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {formData.students.slice(0, maxStudents).map((student, i) => (
                    <div key={i} className="bg-gradient-to-r from-blue-50 to-purple-50 p-4 rounded-xl border border-blue-100">
                        <div className="flex items-center gap-2 mb-3">
                            <span className="w-6 h-6 bg-blue-500 text-white rounded-full flex items-center justify-center text-xs font-bold">
                                {i + 1}
                            </span>
                            <span className="text-sm font-semibold text-gray-700">Student {i + 1}</span>
                        </div>
                        <div className="space-y-3">
                            <input
                                type="text"
                                placeholder="Student name"
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm bg-white/70"
                                value={student?.name || ''}
                                onChange={(e) => handleArrayChange('students', i, 'name', e.target.value)}
                            />
                            <input
                                type="tel"
                                placeholder="WhatsApp number"
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm bg-white/70"
                                value={student?.whatsapp || ''}
                                onChange={(e) => handleArrayChange('students', i, 'whatsapp', e.target.value)}
                            />
                        </div>
                    </div>
                ))}
            </div>

            <div className="flex justify-center mt-4">
                <button
                    type="button"
                    onClick={addMoreStudents}
                    className="px-4 py-2 bg-blue-100 hover:bg-blue-200 text-blue-700 rounded-lg transition-all duration-200 flex items-center gap-2"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                        <path d="M8 0a1 1 0 0 1 1 1v6h6a1 1 0 1 1 0 2H9v6a1 1 0 1 1-2 0V9H1a1 1 0 0 1 0-2h6V1a1 1 0 0 1 1-1z"/>
                    </svg>
                    Add More Students
                </button>
            </div>
        </div>
    );
};

export default StudentsStep;