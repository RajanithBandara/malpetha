'use client';

import React from 'react';
import { StepProps } from './types';
import StepHeader from "@/components/register-components/StepHeader";

const SchoolInfoStep: React.FC<StepProps> = ({ formData, handleChange }) => {
    const provinces = ['Central', 'Western', 'Southern', 'Northern', 'Eastern'];
    const zones = ['Zone 1', 'Zone 2', 'Zone 3'];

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
                    <label className="block text-sm font-semibold text-gray-700">School Name</label>
                    <input
                        type="text"
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all duration-200 bg-white/50"
                        value={formData.schoolName}
                        onChange={(e) => handleChange('schoolName', e.target.value)}
                        placeholder="Enter your school name"
                    />
                </div>
                <div className="space-y-2">
                    <label className="block text-sm font-semibold text-gray-700">School Phone</label>
                    <input
                        type="tel"
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all duration-200 bg-white/50"
                        value={formData.schoolPhone}
                        onChange={(e) => handleChange('schoolPhone', e.target.value)}
                        placeholder="School contact number"
                    />
                </div>
                <div className="space-y-2">
                    <label className="block text-sm font-semibold text-gray-700">Principal Phone</label>
                    <input
                        type="tel"
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all duration-200 bg-white/50"
                        value={formData.principalPhone}
                        onChange={(e) => handleChange('principalPhone', e.target.value)}
                        placeholder="Principal's contact number"
                    />
                </div>
                <div className="space-y-2">
                    <label className="block text-sm font-semibold text-gray-700">MIC Phone</label>
                    <input
                        type="tel"
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all duration-200 bg-white/50"
                        value={formData.micPhone}
                        onChange={(e) => handleChange('micPhone', e.target.value)}
                        placeholder="MIC contact number"
                    />
                </div>
                <div className="space-y-2">
                    <label className="block text-sm font-semibold text-gray-700">Province</label>
                    <select
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all duration-200 bg-white/50"
                        value={formData.province}
                        onChange={(e) => handleChange('province', e.target.value)}
                    >
                        <option value="">Select Province</option>
                        {provinces.map(p => <option key={p} value={p}>{p}</option>)}
                    </select>
                </div>
                <div className="space-y-2">
                    <label className="block text-sm font-semibold text-gray-700">Zone</label>
                    <select
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all duration-200 bg-white/50"
                        value={formData.zone}
                        onChange={(e) => handleChange('zone', e.target.value)}
                    >
                        <option value="">Select Zone</option>
                        {zones.map(z => <option key={z} value={z}>{z}</option>)}
                    </select>
                </div>
            </div>
        </div>
    );
};

export default SchoolInfoStep;