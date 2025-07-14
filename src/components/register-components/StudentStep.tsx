'use client';

import React from 'react';
import { StepProps } from './types';
import StepHeader from "@/components/register-components/StepHeader";

const StudentsStep: React.FC<StepProps> = ({ formData, handleArrayChange }) => {
    return (
        <div className="space-y-6 animate-fade-in">
            <StepHeader
                icon="👥"
                title="Student Participants"
                description="Maximum 20 students can participate"
                iconBgColor="bg-gradient-to-r from-blue-500 to-purple-500"
            />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {formData.students.map((student, i) => (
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
                                value={student.name}
                                onChange={(e) => handleArrayChange('students', i, 'name', e.target.value)}
                            />
                            <input
                                type="tel"
                                placeholder="WhatsApp number"
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm bg-white/70"
                                value={student.whatsapp}
                                onChange={(e) => handleArrayChange('students', i, 'whatsapp', e.target.value)}
                            />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default StudentsStep;