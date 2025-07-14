'use client';

import React from 'react';
import { useRouter } from 'next/navigation';

const RegisterSuccess = () => {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-100 py-10 px-4">
      <div className="max-w-3xl mx-auto">
        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
          <div className="p-8">
            <div className="flex justify-center mb-6">
              <div className="w-20 h-20 rounded-full bg-gradient-to-r from-emerald-500 to-teal-400 flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" fill="white" viewBox="0 0 16 16">
                  <path d="M13.854 3.646a.5.5 0 0 1 0 .708l-7 7a.5.5 0 0 1-.708 0l-3.5-3.5a.5.5 0 1 1 .708-.708L6.5 10.293l6.646-6.647a.5.5 0 0 1 .708 0z"/>
                </svg>
              </div>
            </div>

            <h1 className="text-3xl font-bold text-center mb-4 text-gray-800">Registration Successful!</h1>
            <p className="text-center text-gray-600 mb-6">
              Your school has been successfully registered for participation in the event.
            </p>

            <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-6 rounded-xl border border-emerald-100 mb-8">
              <h2 className="text-lg font-semibold text-emerald-700 mb-3">What happens next?</h2>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-emerald-500 text-white rounded-full flex items-center justify-center text-xs font-bold mt-0.5">1</div>
                  <p className="text-gray-700">Our team will review your registration details</p>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-emerald-500 text-white rounded-full flex items-center justify-center text-xs font-bold mt-0.5">2</div>
                  <p className="text-gray-700">You will receive a confirmation email with event details within 48 hours</p>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-emerald-500 text-white rounded-full flex items-center justify-center text-xs font-bold mt-0.5">3</div>
                  <p className="text-gray-700">You can contact us if you need to make any changes to your registration</p>
                </li>
              </ul>
            </div>

            <div className="flex flex-col md:flex-row gap-4 justify-center">
              <button
                onClick={() => router.push('/')}
                className="px-6 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition-all duration-200 flex items-center justify-center gap-2"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                  <path d="M8 0a8 8 0 1 0 0 16A8 8 0 0 0 8 0zm3.5 7.5a.5.5 0 0 1 0 1H5.707l2.147 2.146a.5.5 0 0 1-.708.708l-3-3a.5.5 0 0 1 0-.708l3-3a.5.5 0 1 1 .708.708L5.707 7.5H11.5z"/>
                </svg>
                Return to Homepage
              </button>
              <button
                onClick={() => window.print()}
                className="px-6 py-3 bg-emerald-100 hover:bg-emerald-200 text-emerald-700 rounded-lg transition-all duration-200 flex items-center justify-center gap-2"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                  <path d="M5 1a2 2 0 0 0-2 2v1h10V3a2 2 0 0 0-2-2H5zm6 8H5a1 1 0 0 0-1 1v3a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1v-3a1 1 0 0 0-1-1z"/>
                  <path d="M0 7a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2h-1v-2a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v2H2a2 2 0 0 1-2-2V7zm2.5 1a.5.5 0 1 0 0-1 .5.5 0 0 0 0 1z"/>
                </svg>
                Print Confirmation
              </button>
            </div>

            <div className="mt-8 text-center">
              <p className="text-gray-500">
                Need help? Contact us at <a href="mailto:support@malpetha.edu" className="text-blue-600 hover:underline">support@malpetha.edu</a>
              </p>
            </div>
          </div>
        </div>

        <div className="text-center mt-6 text-gray-500 text-sm">
          &copy; {new Date().getFullYear()} Malpetha Event Registration. All rights reserved.
        </div>
      </div>
    </div>
  );
};

export default RegisterSuccess;