'use client';
import React, { useState, useEffect } from 'react';
import { StepProps } from './types';
import StepHeader from "@/components/register-components/StepHeader";
import { validateStudentTeacher } from '@/utils/validation';
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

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
                iconBgColor="bg-gradient-to-r from-gray-500 to-gray-700"
            />

            <div className="space-y-8">
                {/* Regular Teachers Section */}
                <div>
                    <h3 className="text-lg font-semibold text-gray-800 mb-3">Participating Teachers</h3>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                        {formData.teachers.slice(0, maxTeachers).map((teacher, i) => (
                            <Card key={i} className="border-gray-200 shadow-sm">
                                <CardHeader className="pb-2">
                                    <div className="flex items-center gap-2">
                                        <Badge variant="outline" className="w-6 h-6 bg-gray-700 text-white rounded-full flex items-center justify-center text-xs font-bold p-0">
                                            {i + 1}
                                        </Badge>
                                        <span className="text-sm font-semibold text-gray-700">
                                            Teacher {i + 1}
                                            {isRequired(i) && <span className="text-gray-700 ml-1">*</span>}
                                        </span>
                                    </div>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <div className="space-y-1.5">
                                        <Label htmlFor={`teacher-name-${i}`} className="text-xs">
                                            Name{isRequired(i) && <span className="text-gray-700 ml-1">*</span>}
                                        </Label>
                                        <Input
                                            id={`teacher-name-${i}`}
                                            placeholder={`Teacher name${isRequired(i) ? ' (Required)' : ''}`}
                                            className={`${
                                                touched[i]?.name && errors[i]?.name
                                                    ? 'border-gray-400 focus-visible:ring-gray-500'
                                                    : 'focus-visible:ring-gray-700'
                                            }`}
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
                                            <p className="text-gray-700 text-xs">{errors[i].name}</p>
                                        )}
                                    </div>

                                    <div className="space-y-1.5">
                                        <Label htmlFor={`teacher-whatsapp-${i}`} className="text-xs">
                                            WhatsApp{isRequired(i) && <span className="text-gray-700 ml-1">*</span>}
                                        </Label>
                                        <Input
                                            id={`teacher-whatsapp-${i}`}
                                            type="tel"
                                            placeholder={`WhatsApp number${isRequired(i) ? ' (Required)' : ''}`}
                                            className={`${
                                                touched[i]?.whatsapp && errors[i]?.whatsapp
                                                    ? 'border-gray-400 focus-visible:ring-gray-500'
                                                    : 'focus-visible:ring-gray-700'
                                            }`}
                                            value={teacher?.whatsapp || ''}
                                            onChange={(e) => {
                                                handleArrayChange('teachers', i, 'whatsapp', e.target.value);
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
                                            <p className="text-gray-700 text-xs">{errors[i].whatsapp}</p>
                                        )}
                                    </div>

                                    <div className="space-y-1.5">
                                        <Label htmlFor={`teacher-id-${i}`} className="text-xs">
                                            ID Number{isRequired(i) && <span className="text-gray-700 ml-1">*</span>}
                                        </Label>
                                        <Input
                                            id={`teacher-id-${i}`}
                                            placeholder={`ID Number${isRequired(i) ? ' (Required)' : ''}`}
                                            className={`${
                                                touched[i]?.idNumber && errors[i]?.idNumber
                                                    ? 'border-gray-400 focus-visible:ring-gray-500'
                                                    : 'focus-visible:ring-gray-700'
                                            }`}
                                            value={teacher?.idNumber || ''}
                                            onChange={(e) => {
                                                handleArrayChange('teachers', i, 'idNumber', e.target.value);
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
                                            <p className="text-gray-700 text-xs">{errors[i].idNumber}</p>
                                        )}
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </div>

                <div>
                    <h3 className="text-lg font-semibold text-gray-800 mb-3">Coaching Teachers</h3>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                        {Array.from({ length: maxCoachingTeachers }).map((_, i) => (
                            <Card key={i} className="border-gray-200 shadow-sm">
                                <CardHeader className="pb-2">
                                    <div className="flex items-center gap-2">
                                        <Badge variant="outline" className="w-6 h-6 bg-gray-700 text-white rounded-full flex items-center justify-center text-xs font-bold p-0">
                                            {i + 1}
                                        </Badge>
                                        <span className="text-sm font-semibold text-gray-700">
                                            Coaching Teacher {i + 1}
                                        </span>
                                    </div>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <div className="space-y-1.5">
                                        <Label htmlFor={`coach-name-${i}`} className="text-xs">Name</Label>
                                        <Input
                                            id={`coach-name-${i}`}
                                            placeholder="Coaching teacher name"
                                            className="focus-visible:ring-gray-700"
                                            value={formData.coachingTeachers[i] || ''}
                                            onChange={(e) => handleArrayChange('coachingTeachers', i, null, e.target.value)}
                                        />
                                    </div>

                                    <div className="space-y-1.5">
                                        <Label htmlFor={`coach-whatsapp-${i}`} className="text-xs">WhatsApp</Label>
                                        <Input
                                            id={`coach-whatsapp-${i}`}
                                            type="tel"
                                            placeholder="Coaching teacher WhatsApp number"
                                            className="focus-visible:ring-gray-700"
                                            value={formData.coachingTeacherswhatsappNumber[i] || ''}
                                            onChange={(e) => handleArrayChange('coachingTeacherswhatsappNumber', i, null, e.target.value)}
                                        />
                                    </div>

                                    <div className="space-y-1.5">
                                        <Label htmlFor={`coach-id-${i}`} className="text-xs">ID Number</Label>
                                        <Input
                                            id={`coach-id-${i}`}
                                            placeholder="Coaching teacher ID"
                                            className="focus-visible:ring-gray-700"
                                            value={formData.coachingTeachersidNumber[i] || ''}
                                            onChange={(e) => handleArrayChange('coachingTeachersidNumber', i, null, e.target.value)}
                                        />
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TeachersStep;