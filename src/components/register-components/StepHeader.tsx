'use client';

import React from 'react';

interface StepHeaderProps {
    icon: string;
    title: string;
    description: string;
    iconBgColor: string;
}

const StepHeader: React.FC<StepHeaderProps> = ({ icon, title, description, iconBgColor }) => {
    return (
        <div className="flex items-center gap-3 mb-6">
            <div className={`w-12 h-12 ${iconBgColor} rounded-lg flex items-center justify-center`}>
                <span className="text-white text-xl">{icon}</span>
            </div>
            <div>
                <h2 className="text-2xl font-bold text-gray-800">{title}</h2>
                <p className="text-gray-600">{description}</p>
            </div>
        </div>
    );
};

export default StepHeader;