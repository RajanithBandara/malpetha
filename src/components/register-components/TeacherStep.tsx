'use client';
import React from 'react';
import { StepProps } from './types';
import StepHeader from "@/components/register-components/StepHeader";

const TeachersStep: React.FC<StepProps> = ({ formData, handleArrayChange }) => {
    return (
        <div className="space-y-6 animate-fade-in">
            <StepHeader
                icon="👨‍🏫"
                title="Teacher Participants"
                description="Maximum 11 teachers can participate"
                iconBgColor="bg-gradient-to-r from-orange-500 to-red-500"
            />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {formData.teachers.map((teacher, i) => (
                    <div key={i} className="bg-gradient-to-r from-orange-50 to-red-50 p-4 rounded-xl border border-orange-100">
                        <div className="flex items-center gap-2 mb-3">
                            <span className="w-6 h-6 bg-orange-500 text-white rounded-full flex items-center justify-center text-xs font-bold">
                                {i + 1}
                            </span>
                            <span className="text-sm font-semibold text-gray-700">Teacher {i + 1}</span>
                        </div>
                        <div className="space-y-3">
                            <input
                                type="text"
                                placeholder="Teacher name"
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent text-sm bg-white/70"
                                value={teacher.name}
                                onChange={(e) => handleArrayChange('teachers', i, 'name', e.target.value)}
                            />
                            <input
                                type="tel"
                                placeholder="WhatsApp number"
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent text-sm bg-white/70"
                                value={teacher.whatsapp}
                                onChange={(e) => handleArrayChange('teachers', i, 'whatsapp', e.target.value)}
                            />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default TeachersStep;