'use client';

import React from 'react';

interface NavigationButtonsProps {
    currentStep: number;
    totalSteps: number;
    isSubmitting: boolean;
    onPrevious: () => void;
    onNext: () => void;
    onSubmit: () => void;
}

const NavigationButtons: React.FC<NavigationButtonsProps> = ({
                                                                 currentStep,
                                                                 totalSteps,
                                                                 isSubmitting,
                                                                 onPrevious,
                                                                 onNext,
                                                                 onSubmit
                                                             }) => {
    return (
        <div className="flex justify-between pt-6">
            <button
                type="button"
                onClick={onPrevious}
                disabled={currentStep === 1}
                className="px-6 py-3 bg-gray-200 text-gray-700 rounded-xl hover:bg-gray-300 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 font-semibold"
            >
                Previous
            </button>

            {currentStep < totalSteps ? (
                <button
                    type="button"
                    onClick={onNext}
                    className="px-6 py-3 bg-black text-white rounded-xl hover:from-gray-800 hover:to-black transition-all duration-200 font-semibold shadow-lg hover:shadow-xl"
                >
                    Next Step
                </button>
            ) : (
                <button
                    type="button"
                    onClick={onSubmit}
                    disabled={isSubmitting}
                    className="px-8 py-3 bg-black text-white rounded-xl hover:from-gray-800 hover:to-black transition-all duration-200 font-semibold shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                >
                    {isSubmitting ? (
                        <>
                            <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                            Submitting...
                        </>
                    ) : (
                        <>
                            Submit Registration
                            <span className="text-lg">→</span>
                        </>
                    )}
                </button>
            )}
        </div>
    );
};

export default NavigationButtons;