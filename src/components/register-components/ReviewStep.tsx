'use client';

import React from 'react';
import { StepProps } from './types';
import StepHeader from "@/components/register-components/StepHeader";

const ReviewStep: React.FC<StepProps> = ({ formData }) => {
    return (
        <div className="space-y-6 animate-fade-in">
            <StepHeader
                icon="📋"
                title="Review & Submit"
                description="Please review your information before submitting"
                iconBgColor="bg-gradient-to-r from-green-500 to-emerald-500"
            />

            <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-6 rounded-xl border border-green-100">
                <h3 className="text-lg font-semibold text-green-800 mb-4">Registration Summary</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                    <div><strong>School:</strong> {formData.schoolName || 'Not provided'}</div>
                    <div><strong>Province:</strong> {formData.province || 'Not selected'}</div>
                    <div><strong>Email Address:</strong> {formData.emailAdress || 'Not selected'}</div>
                    <div><strong>Students:</strong> {formData.students.filter(s => s.name.trim()).length}/20</div>
                    <div><strong>Teachers:</strong> {formData.teachers.filter(t => t.name.trim()).length}/11</div>
                    <div><strong>Singers:</strong> {formData.singers.filter(s => s.trim()).length}/12</div>
                </div>
            </div>
        </div>
    );
};

export default ReviewStep;