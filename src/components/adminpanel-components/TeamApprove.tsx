'use client';

import React, { useState, useEffect } from 'react';
import { FormData } from '@/components/register-components/types';

interface Registration extends FormData {
    _id: string;
    sessionId: string;
    submittedAt: string;
}

function TeamApprove() {
    const [registrations, setRegistrations] = useState<Registration[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        fetchRegistrations();
    }, []);

    const fetchRegistrations = async () => {
        try {
            setLoading(true);
            const response = await fetch('/api/form-retrieve');

            if (!response.ok) {
                throw new Error('Failed to fetch registrations');
            }

            const data = await response.json();
            setRegistrations(data.registrations || []);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'An error occurred');
        } finally {
            setLoading(false);
        }
    };

    const approveTeam = async (registrationId: string) => {
        try {
            const response = await fetch('/api/approval-data', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ registrationId }),
            });

            if (!response.ok) {
                throw new Error('Failed to approve team');
            }

            // Refresh the list after approval
            fetchRegistrations();
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to approve team');
        }
    };

    const rejectTeam = async (registrationId: string) => {
        try {
            const response = await fetch('/api/reject-data', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ registrationId }),
            });

            if (!response.ok) {
                throw new Error('Failed to reject team');
            }

            // Refresh the list after rejection
            fetchRegistrations();
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to reject team');
        }
    };

    if (loading) {
        return (
            <div className="flex justify-center items-center min-h-screen">
                <div className="text-lg">Loading registrations...</div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="flex justify-center items-center min-h-screen">
                <div className="text-red-500 text-lg">Error: {error}</div>
            </div>
        );
    }

    return (
        <div className="container mx-auto px-4 py-8">
            <h1 className="text-3xl font-bold mb-8 text-center">Team Approval Dashboard</h1>

            {registrations.length === 0 ? (
                <div className="text-center text-gray-500 text-lg">
                    No registrations found.
                </div>
            ) : (
                <div className="grid gap-6">
                    {registrations.map((registration) => (
                        <div key={registration._id} className="bg-white rounded-lg shadow-md p-6 border">
                            <div className="grid md:grid-cols-2 gap-4 mb-4">
                                <div>
                                    <h2 className="text-xl font-semibold text-blue-600 mb-2">
                                        {registration.schoolName}
                                    </h2>
                                    <p><strong>Province:</strong> {registration.province}</p>
                                    <p><strong>School Phone:</strong> {registration.schoolPhone}</p>
                                    <p><strong>Email:</strong> {registration.emailAdress}</p>
                                    <p><strong>Principal Phone:</strong> {registration.principalPhone}</p>
                                </div>

                                <div>
                                    <p><strong>Submitted:</strong> {new Date(registration.submittedAt).toLocaleDateString()}</p>
                                    <p><strong>Session ID:</strong> {registration.sessionId}</p>
                                </div>
                            </div>

                            <div className="grid md:grid-cols-3 gap-4 mb-4">
                                <div>
                                    <h3 className="font-semibold text-gray-700 mb-2">Students ({registration.students.length})</h3>
                                    <div className="max-h-32 overflow-y-auto">
                                        {registration.students.map((student, index) => (
                                            <div key={index} className="text-sm text-gray-600 mb-1">
                                                {student.name} - Grade {student.grade}
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                <div>
                                    <h3 className="font-semibold text-gray-700 mb-2">Teachers ({registration.teachers.length})</h3>
                                    <div className="max-h-32 overflow-y-auto">
                                        {registration.teachers.map((teacher, index) => (
                                            <div key={index} className="text-sm text-gray-600 mb-1">
                                                {teacher.name}
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                <div>
                                    <h3 className="font-semibold text-gray-700 mb-2">Categories</h3>
                                    <div className="text-sm text-gray-600">
                                        <p>Singers: {registration.singers.length}</p>
                                        <p>Student Players: {registration.studentInstrumentPlayers.length}</p>
                                        <p>Teacher Players: {registration.teacherInstrumentPlayers.length}</p>
                                    </div>
                                </div>
                            </div>

                            {registration.review && (
                                <div className="mb-4">
                                    <h3 className="font-semibold text-gray-700 mb-2">Review Notes</h3>
                                    <p className="text-sm text-gray-600 bg-gray-50 p-3 rounded">
                                        {registration.review}
                                    </p>
                                </div>
                            )}

                            <div className="flex gap-2 justify-end">
                                <button
                                    onClick={() => rejectTeam(registration._id)}
                                    className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 transition-colors"
                                >
                                    Reject
                                </button>
                                <button
                                    onClick={() => approveTeam(registration._id)}
                                    className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600 transition-colors"
                                >
                                    Approve
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default TeamApprove;