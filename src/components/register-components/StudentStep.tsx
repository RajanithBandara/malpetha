'use client';

import React, { useState, useEffect } from 'react';
import { StepProps } from './types';
import StepHeader from "@/components/register-components/StepHeader";
import { validateStudentTeacher } from '@/utils/validation';
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { PlusCircle } from "lucide-react";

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
    }, [formData.students.length, handleArrayChange]);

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
                iconBgColor="bg-gradient-to-r from-gray-300 to-gray-400"
            />

            <div className="space-y-4">
                {Array.from({ length: visibleStudents }).map((_, i) => (
                    <Card key={i} className="border-gray-200 shadow-sm">
                        <CardHeader className="pb-2 pt-4 px-4">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                    <Badge variant="outline" className="h-6 w-6 rounded-full p-0 flex items-center justify-center bg-gray-700 text-white border-0">
                                        <span className="text-xs font-medium">{i + 1}</span>
                                    </Badge>
                                    <span className="text-sm font-semibold text-gray-700">
                                        {formData.students[i]?.name ? formData.students[i].name : `Student ${i + 1}`}
                                        {isRequired(i) && <span className="text-gray-700 ml-1">*</span>}
                                    </span>
                                </div>
                            </div>
                        </CardHeader>

                        <CardContent className="space-y-4 pt-4 border-t border-gray-100">
                            <div className="space-y-2">
                                <Label htmlFor={`student-name-${i}`} className="text-xs text-gray-600">
                                    {isRequired(i) && <span className="text-gray-700 mr-1">*</span>}
                                    Student name
                                </Label>
                                <Input
                                    id={`student-name-${i}`}
                                    placeholder="Student name"
                                    className={
                                        touched[i]?.name && errors[i]?.name
                                            ? "focus:ring-gray-500 border-gray-400"
                                            : ""
                                    }
                                    value={formData.students[i]?.name || ''}
                                    onChange={(e) => handleArrayChange('students', i, 'name', e.target.value)}
                                    onBlur={() => handleBlur(i, 'name')}
                                    required={isRequired(i)}
                                />
                                {touched[i]?.name && errors[i]?.name && (
                                    <p className="text-gray-700 text-xs">{errors[i].name}</p>
                                )}
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor={`student-whatsapp-${i}`} className="text-xs text-gray-600">
                                    {isRequired(i) && <span className="text-gray-700 mr-1">*</span>}
                                    WhatsApp number
                                </Label>
                                <Input
                                    id={`student-whatsapp-${i}`}
                                    type="tel"
                                    placeholder="WhatsApp number"
                                    className={
                                        touched[i]?.whatsapp && errors[i]?.whatsapp
                                            ? "focus:ring-gray-500 border-gray-400"
                                            : ""
                                    }
                                    value={formData.students[i]?.whatsapp || ''}
                                    onChange={(e) => handleArrayChange('students', i, 'whatsapp', e.target.value)}
                                    onBlur={() => handleBlur(i, 'whatsapp')}
                                    required={isRequired(i)}
                                />
                                {touched[i]?.whatsapp && errors[i]?.whatsapp && (
                                    <p className="text-gray-700 text-xs">{errors[i].whatsapp}</p>
                                )}
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor={`student-grade-${i}`} className="text-xs text-gray-600">
                                    {isRequired(i) && <span className="text-gray-700 mr-1">*</span>}
                                    Grade
                                </Label>
                                <Input
                                    id={`student-grade-${i}`}
                                    placeholder="Grade"
                                    className={
                                        touched[i]?.grade && errors[i]?.grade
                                            ? "focus:ring-gray-500 border-gray-400"
                                            : ""
                                    }
                                    value={formData.students[i]?.grade || ''}
                                    onChange={(e) => handleArrayChange('students', i, 'grade', e.target.value)}
                                    onBlur={() => handleBlur(i, 'grade')}
                                    required={isRequired(i)}
                                />
                                {touched[i]?.grade && errors[i]?.grade && (
                                    <p className="text-gray-700 text-xs">{errors[i].grade}</p>
                                )}
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor={`student-dob-${i}`} className="text-xs text-gray-600">
                                    {isRequired(i) && <span className="text-gray-700 mr-1">*</span>}
                                    Date of Birth
                                </Label>
                                <Input
                                    id={`student-dob-${i}`}
                                    type="date"
                                    className={
                                        touched[i]?.birthDate && errors[i]?.birthDate
                                            ? "focus:ring-gray-500 border-gray-400"
                                            : ""
                                    }
                                    value={formData.students[i]?.birthDate || ''}
                                    onChange={(e) => handleArrayChange('students', i, 'birthDate', e.target.value)}
                                    onBlur={() => handleBlur(i, 'birthDate')}
                                    required={isRequired(i)}
                                />
                                {touched[i]?.birthDate && errors[i]?.birthDate && (
                                    <p className="text-gray-700 text-xs">{errors[i].birthDate}</p>
                                )}
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>

            {visibleStudents < 20 && (
                <div className="flex justify-center mt-8 border-t pt-8 border-gray-200">
                    <Button
                        variant="outline"
                        onClick={addMoreStudents}
                        className="bg-gray-100 hover:bg-gray-200 text-gray-700 border-gray-200"
                    >
                        <PlusCircle className="mr-2 h-4 w-4" />
                        Add More Students ({visibleStudents}/20)
                    </Button>
                </div>
            )}
        </div>
    );
};

export default StudentsStep;