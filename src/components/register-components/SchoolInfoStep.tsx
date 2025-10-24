'use client';

import React, { useState, useEffect } from 'react';
import { StepProps } from './types';
import StepHeader from "@/components/register-components/StepHeader";
import { validateSchoolInfo } from '@/utils/validation';
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const SchoolInfoStep: React.FC<StepProps> = ({ formData, handleChange }) => {
    const provinces = ['Central', 'Eastern', 'North Central', 'Northern', 'North Western', 'Sabaragamuwa', 'Southern', 'Uva', 'Western'];
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [touched, setTouched] = useState<Record<string, boolean>>({});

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
                iconBgColor="bg-gradient-to-r from-gray-500 to-gray-700"
            />
            <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-6">
                <p className="text-sm text-yellow-700 font-medium">
                    <span className="mr-2">ℹ️</span>
                    ලියාපදිංචි වන පාසල් සිංහල භාෂාවෙන් ලියාපදිංචි වීමට කාරුණික වන්න
                    <span className="block mt-1 text-yellow-600 text-xs">
                        (මේ වන විට ලියාපදිංචි වූ පාසල් නැවත සිංහල භාෂාවෙන් ලියාපදිංචි විය යුතු නැත)
                    </span>
                </p>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="space-y-2">
                    <Label htmlFor="schoolName" className="text-sm font-semibold text-gray-700">
                        School Name <span className="text-gray-500">*</span>
                    </Label>
                    <Input
                        id="schoolName"
                        type="text"
                        required
                        className={`${touched.schoolName && errors.schoolName ? 'border-gray-400 ring-gray-400' : ''}`}
                        value={formData.schoolName}
                        onChange={(e) => handleChange('schoolName', e.target.value)}
                        onBlur={() => handleBlur('schoolName')}
                        placeholder="Enter your school name"
                    />
                    {touched.schoolName && errors.schoolName && (
                        <p className="text-gray-700 text-xs mt-1">{errors.schoolName}</p>
                    )}
                </div>

                <div className="space-y-2">
                    <Label htmlFor="schoolPhone" className="text-sm font-semibold text-gray-700">
                        School Phone <span className="text-gray-500">*</span>
                    </Label>
                    <Input
                        id="schoolPhone"
                        type="tel"
                        required
                        className={`${touched.schoolPhone && errors.schoolPhone ? 'border-gray-400 ring-gray-400' : ''}`}
                        value={formData.schoolPhone}
                        onChange={(e) => handleChange('schoolPhone', e.target.value)}
                        onBlur={() => handleBlur('schoolPhone')}
                        placeholder="School contact number"
                    />
                    {touched.schoolPhone && errors.schoolPhone && (
                        <p className="text-gray-700 text-xs mt-1">{errors.schoolPhone}</p>
                    )}
                </div>

                <div className="space-y-2">
                    <Label htmlFor="principalPhone" className="text-sm font-semibold text-gray-700">
                        Principal Phone <span className="text-gray-500">*</span>
                    </Label>
                    <Input
                        id="principalPhone"
                        type="tel"
                        required
                        className={`${touched.principalPhone && errors.principalPhone ? 'border-gray-400 ring-gray-400' : ''}`}
                        value={formData.principalPhone}
                        onChange={(e) => handleChange('principalPhone', e.target.value)}
                        onBlur={() => handleBlur('principalPhone')}
                        placeholder="Principal's contact number"
                    />
                    {touched.principalPhone && errors.principalPhone && (
                        <p className="text-gray-700 text-xs mt-1">{errors.principalPhone}</p>
                    )}
                </div>

                <div className="space-y-2">
                    <Label htmlFor="micPhone" className="text-sm font-semibold text-gray-700">
                        MIC Phone <span className="text-gray-500">*</span>
                    </Label>
                    <Input
                        id="micPhone"
                        type="tel"
                        required
                        className={`${touched.micPhone && errors.micPhone ? 'border-gray-400 ring-gray-400' : ''}`}
                        value={formData.micPhone}
                        onChange={(e) => handleChange('micPhone', e.target.value)}
                        onBlur={() => handleBlur('micPhone')}
                        placeholder="MIC contact number"
                    />
                    {touched.micPhone && errors.micPhone && (
                        <p className="text-gray-700 text-xs mt-1">{errors.micPhone}</p>
                    )}
                </div>

                <div className="space-y-2">
                    <Label htmlFor="province" className="text-sm font-semibold text-gray-700">
                        Province <span className="text-gray-500">*</span>
                    </Label>
                    <Select
                        value={formData.province}
                        onValueChange={(value) => {
                            handleChange('province', value);
                            if (touched.province) {
                                const validationErrors = validateSchoolInfo({...formData, province: value});
                                setErrors(prev => ({...prev, province: validationErrors.province}));
                            }
                        }}
                        onOpenChange={() => !touched.province && handleBlur('province')}
                    >
                        <SelectTrigger className={`${touched.province && errors.province ? 'border-gray-400 ring-gray-400' : ''}`}>
                            <SelectValue placeholder="Select Province" />
                        </SelectTrigger>
                        <SelectContent>
                            {provinces.map(p =>
                                <SelectItem key={p} value={p}>{p}</SelectItem>
                            )}
                        </SelectContent>
                    </Select>
                    {touched.province && errors.province && (
                        <p className="text-gray-700 text-xs mt-1">{errors.province}</p>
                    )}
                </div>

                <div className="space-y-2">
                    <Label htmlFor="emailAdress" className="text-sm font-semibold text-gray-700">
                        Email Address <span className="text-gray-500">*</span>
                    </Label>
                    <Input
                        id="emailAdress"
                        type="email"
                        required
                        className={`${touched.emailAdress && errors.emailAdress ? 'border-gray-400 ring-gray-400' : ''}`}
                        value={formData.emailAdress}
                        onChange={(e) => handleChange('emailAdress', e.target.value)}
                        onBlur={() => handleBlur('emailAdress')}
                        placeholder="Contact email address"
                    />
                    {touched.emailAdress && errors.emailAdress && (
                        <p className="text-gray-700 text-xs mt-1">{errors.emailAdress}</p>
                    )}
                </div>
            </div>
        </div>
    );
};

export default SchoolInfoStep;