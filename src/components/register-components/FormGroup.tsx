'use client';

import React from 'react';
import { FormGroupProps } from './types';

const FormGroup: React.FC<FormGroupProps> = ({ title, field, count, formData, handleArrayChange, icon }) => {
    // Simplified color scheme for black and white
    const colorClasses = {
        purple: 'from-gray-50 to-white border-gray-200 focus:ring-black',
        indigo: 'from-gray-50 to-white border-gray-200 focus:ring-black',
        blue: 'from-gray-50 to-white border-gray-200 focus:ring-black',
        cyan: 'from-gray-50 to-white border-gray-200 focus:ring-black'
    };

    // Use a generic color scheme
    const colorScheme = 'purple';

    return (
        <div className={`bg-gradient-to-r ${colorClasses[colorScheme]} p-6 rounded-xl border`}>
            <div className="flex items-center gap-3 mb-4">
                <span className="text-xl">{icon}</span>
                <div>
                    <h3 className="text-lg font-semibold text-gray-800">{title}</h3>
                    <p className="text-sm text-gray-600">Maximum {count} participants</p>
                </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {Array.from({ length: count }).map((_, i) => (
                    <div key={i} className="relative">
                        <span className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 bg-gray-200 text-gray-700 rounded-full flex items-center justify-center text-xs font-bold">
                            {i + 1}
                        </span>
                        <input
                            type="text"
                            placeholder={`${title.split(' ').slice(-2).join(' ')} ${i + 1}`}
                            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent text-sm bg-white/70 transition-all duration-200"
                            value={(formData[field] as string[])[i]}
                            onChange={(e) => handleArrayChange(field, i, null, e.target.value)}
                        />
                    </div>
                ))}
            </div>
        </div>
    );
};

export default FormGroup;