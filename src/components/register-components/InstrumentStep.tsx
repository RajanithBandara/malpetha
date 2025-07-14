'use client';

import React from 'react';
import { StepProps } from './types';

import StepHeader from "@/components/register-components/StepHeader";
import FormGroup from "@/components/register-components/FormGroup";

const InstrumentsStep: React.FC<StepProps> = ({ formData, handleArrayChange }) => {
    return (
        <div className="space-y-8 animate-fade-in">
            <StepHeader
                icon="🎵"
                title="Instruments & Special Roles"
                description="Add instrument players and special role teachers"
                iconBgColor="bg-gradient-to-r from-purple-500 to-indigo-500"
            />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <FormGroup
                    title="Student Instrument Players"
                    field="studentInstrumentPlayers"
                    count={8}
                    formData={formData}
                    handleArrayChange={handleArrayChange}
                    icon="🎸"
                />
                <FormGroup
                    title="Teacher Instrument Players"
                    field="teacherInstrumentPlayers"
                    count={8}
                    formData={formData}
                    handleArrayChange={handleArrayChange}
                    icon="🎹"
                />
                <FormGroup
                    title="Coaching Teachers"
                    field="coachingTeachers"
                    count={3}
                    formData={formData}
                    handleArrayChange={handleArrayChange}
                    icon="🏃‍♂️"
                />
                <FormGroup
                    title="Teachers in Charge"
                    field="inChargeTeachers"
                    count={3}
                    formData={formData}
                    handleArrayChange={handleArrayChange}
                    icon="👨‍💼"
                />
            </div>
        </div>
    );
};

export default InstrumentsStep;