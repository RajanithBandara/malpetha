// src/components/register-components/SchoolInfoStep.tsx
'use client';

import React, { useState, useEffect } from 'react';
import { StepProps } from './types';
import StepHeader from "@/components/register-components/StepHeader";
import { validateSchoolInfo } from '@/utils/validation';

const SchoolInfoStep: React.FC<StepProps> = ({ formData, handleChange }) => {
    const provinces = ['Central', 'Western', 'Southern', 'Northern', 'Eastern'];
    const zones = ['Zone 1', 'Zone 2', 'Zone 3'];
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [touched, setTouched] = useState<Record<string, boolean>>({});

    // Validate on value change
    useEffect(() => {
        const validationErrors = validateSchoolInfo(formData);
        setErrors(validationErrors);
    }, [formData]);

    const handleBlur = (field: string) => {
        setTouched(prev => ({ ...prev, [field]: true }));
    };

    return (
        <div className="space-y-6 animate-fade-in">
            <StepHeader
                icon="🏫"
                title="School Information"
                description="Tell us about your institution"
                iconBgColor="bg-gradient-to-r from-emerald-500 to-teal-500"
            />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="space-y-2">
                    <label className="block text-sm font-semibold text-gray-700">
                        School Name <span className="text-red-500">*</span>
                    </label>
                    <input
                        type="text"
                        required
                        className={`w-full px-4 py-3 border ${touched.schoolName && errors.schoolName ? 'border-red-300 focus:ring-red-500' : 'border-gray-300 focus:ring-emerald-500'} rounded-xl focus:outline-none focus:ring-2 focus:border-transparent transition-all duration-200 bg-white/50`}
                        value={formData.schoolName}
                        onChange={(e) => handleChange('schoolName', e.target.value)}
                        onBlur={() => handleBlur('schoolName')}
                        placeholder="Enter your school name"
                    />
                    {touched.schoolName && errors.schoolName && (
                        <p className="text-red-500 text-xs mt-1">{errors.schoolName}</p>
                    )}
                </div>

                <div className="space-y-2">
                    <label className="block text-sm font-semibold text-gray-700">
                        School Phone <span className="text-red-500">*</span>
                    </label>
                    <input
                        type="tel"
                        required
                        className={`w-full px-4 py-3 border ${touched.schoolPhone && errors.schoolPhone ? 'border-red-300 focus:ring-red-500' : 'border-gray-300 focus:ring-emerald-500'} rounded-xl focus:outline-none focus:ring-2 focus:border-transparent transition-all duration-200 bg-white/50`}
                        value={formData.schoolPhone}
                        onChange={(e) => handleChange('schoolPhone', e.target.value)}
                        onBlur={() => handleBlur('schoolPhone')}
                        placeholder="School contact number"
                    />
                    {touched.schoolPhone && errors.schoolPhone && (
                        <p className="text-red-500 text-xs mt-1">{errors.schoolPhone}</p>
                    )}
                </div>

                <div className="space-y-2">
                    <label className="block text-sm font-semibold text-gray-700">
                        Principal Phone <span className="text-red-500">*</span>
                    </label>
                    <input
                        type="tel"
                        required
                        className={`w-full px-4 py-3 border ${touched.principalPhone && errors.principalPhone ? 'border-red-300 focus:ring-red-500' : 'border-gray-300 focus:ring-emerald-500'} rounded-xl focus:outline-none focus:ring-2 focus:border-transparent transition-all duration-200 bg-white/50`}
                        value={formData.principalPhone}
                        onChange={(e) => handleChange('principalPhone', e.target.value)}
                        onBlur={() => handleBlur('principalPhone')}
                        placeholder="Principal's contact number"
                    />
                    {touched.principalPhone && errors.principalPhone && (
                        <p className="text-red-500 text-xs mt-1">{errors.principalPhone}</p>
                    )}
                </div>

                <div className="space-y-2">
                    <label className="block text-sm font-semibold text-gray-700">
                        MIC Phone <span className="text-red-500">*</span>
                    </label>
                    <input
                        type="tel"
                        required
                        className={`w-full px-4 py-3 border ${touched.micPhone && errors.micPhone ? 'border-red-300 focus:ring-red-500' : 'border-gray-300 focus:ring-emerald-500'} rounded-xl focus:outline-none focus:ring-2 focus:border-transparent transition-all duration-200 bg-white/50`}
                        value={formData.micPhone}
                        onChange={(e) => handleChange('micPhone', e.target.value)}
                        onBlur={() => handleBlur('micPhone')}
                        placeholder="MIC contact number"
                    />
                    {touched.micPhone && errors.micPhone && (
                        <p className="text-red-500 text-xs mt-1">{errors.micPhone}</p>
                    )}
                </div>

                <div className="space-y-2">
                    <label className="block text-sm font-semibold text-gray-700">
                        Province <span className="text-red-500">*</span>
                    </label>
                    <select
                        required
                        className={`w-full px-4 py-3 border ${touched.province && errors.province ? 'border-red-300 focus:ring-red-500' : 'border-gray-300 focus:ring-emerald-500'} rounded-xl focus:outline-none focus:ring-2 focus:border-transparent transition-all duration-200 bg-white/50`}
                        value={formData.province}
                        onChange={(e) => handleChange('province', e.target.value)}
                        onBlur={() => handleBlur('province')}
                    >
                        <option value="">Select Province</option>
                        {provinces.map(p => <option key={p} value={p}>{p}</option>)}
                    </select>
                    {touched.province && errors.province && (
                        <p className="text-red-500 text-xs mt-1">{errors.province}</p>
                    )}
                </div>

                <div className="space-y-2">
                    <label className="block text-sm font-semibold text-gray-700">
                        Zone <span className="text-red-500">*</span>
                    </label>
                    <select
                        required
                        className={`w-full px-4 py-3 border ${touched.zone && errors.zone ? 'border-red-300 focus:ring-red-500' : 'border-gray-300 focus:ring-emerald-500'} rounded-xl focus:outline-none focus:ring-2 focus:border-transparent transition-all duration-200 bg-white/50`}
                        value={formData.zone}
                        onChange={(e) => handleChange('zone', e.target.value)}
                        onBlur={() => handleBlur('zone')}
                    >
                        <option value="">Select Zone</option>
                        {zones.map(z => <option key={z} value={z}>{z}</option>)}
                    </select>
                    {touched.zone && errors.zone && (
                        <p className="text-red-500 text-xs mt-1">{errors.zone}</p>
                    )}
                </div>
            </div>
        </div>
    );
};

export default SchoolInfoStep;