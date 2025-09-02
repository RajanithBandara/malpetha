
'use client';

import React, { useState, useEffect } from 'react';
import { Users, Clock, User, Mail, Phone, School, MapPin, Eye, Calendar, CheckCircle, XCircle, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/carddefault';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription } from '@/components/ui/alert';

interface FormData {
    schoolName: string;
    province: string;
    emailAdress: string;
    schoolPhone: string;
    principalPhone: string;
    micPhone: string;
    students: Array<{
        name: string;
        grade: string;
        whatsapp: string;
        birthDate: string;
    }>;
    teachers: Array<{
        name: string;
        whatsapp: string;
        idNumber: string;
    }>;
    singers: string[];
    studentInstrumentPlayers: string[];
    teacherInstrumentPlayers: string[];
    coachingTeachers: string[];
    coachingTeacherswhatsappNumber: string[];
    coachingTeachersidNumber: string[];
    inChargeTeachers: string[];
    inChargeTeachersidNumber: string[];
    review?: string;
}

interface Registration extends FormData {
    _id: string;
    sessionId: string;
    submittedAt: string;
    review?: 'approved' | 'not approved';
    allocatedTimeSlot?: {
        date: string;
        startTime: string;
        endTime: string;
        allocatedAt: string;
        allocatedBy: string;
    };
}

interface TimeSlot {
    date: string;
    startTime: string;
    endTime: string;
}

function TeamApprove() {
    const [registrations, setRegistrations] = useState<Registration[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [selectedRegistration, setSelectedRegistration] = useState<Registration | null>(null);
    const [timeSlot, setTimeSlot] = useState<TimeSlot>({
        date: '',
        startTime: '',
        endTime: ''
    });
    const [showTimeSlotModal, setShowTimeSlotModal] = useState(false);
    const [showDetailsModal, setShowDetailsModal] = useState(false);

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

            await fetchRegistrations();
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

            await fetchRegistrations();
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to reject team');
        }
    };

    const openTimeSlotModal = (registration: Registration) => {
        setSelectedRegistration(registration);
        setShowTimeSlotModal(true);
    };

    const openDetailsModal = (registration: Registration) => {
        setSelectedRegistration(registration);
        setShowDetailsModal(true);
    };


    const timeAllocation = async () => {
        try {
            if (!selectedRegistration || !timeSlot.date || !timeSlot.startTime || !timeSlot.endTime) {
                setError('Please fill in all time slot fields');
                return;
            }

            const response = await fetch('/api/time-allocation', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    registrationId: selectedRegistration._id,
                    timeSlot: {
                        date: timeSlot.date,
                        startTime: timeSlot.startTime,
                        endTime: timeSlot.endTime
                    }
                }),
            });

            if (!response.ok) {
                throw new Error('Failed to allocate time slot');
            }
            await response.json();
// Close modal and refresh registrations
            closeTimeSlotModal();
            await fetchRegistrations();

            alert('Time slot allocated successfully!');
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to allocate time slot');
            console.error('Time allocation error:', err);
        }
    };

    const closeTimeSlotModal = () => {
        setShowTimeSlotModal(false);
        setSelectedRegistration(null);
        setTimeSlot({
            date: '',
            startTime: '',
            endTime: ''
        });
    };

    const closeDetailsModal = () => {
        setShowDetailsModal(false);
        setSelectedRegistration(null);
    };

    const createEmailTemplate = () => {
        if (!selectedRegistration || !timeSlot.date || !timeSlot.startTime || !timeSlot.endTime) {
            return '';
        }

        return `Dear ${selectedRegistration.schoolName} Team,

            We are pleased to inform you that your registration for the competition has been approved. 
            
            Your team has been scheduled to participate on:
            Date: ${timeSlot.date}
            Time: ${timeSlot.startTime} - ${timeSlot.endTime}
            
            Please ensure that all team members arrive at least 30 minutes before your scheduled time.
            
            Team Details:
            - School: ${selectedRegistration.schoolName}
            - Province: ${selectedRegistration.province}
            - Number of Students: ${selectedRegistration.students.filter(student => student && student.name?.trim()).length}
            - Number of Teachers: ${selectedRegistration.teachers.filter(teacher => teacher && teacher.name?.trim()).length}
            
            If you have any questions or need to make changes to your schedule, please contact us as soon as possible.
            
            Thank you for your participation, and we look forward to seeing your team at the competition.
            
            Best regards,
            Ma Nodath Malpetha Organizing Committee`;
    };


    const copyEmailToClipboard = () => {
        const emailContent = createEmailTemplate();
        navigator.clipboard.writeText(emailContent)
            .then(() => {
                alert('Email template copied to clipboard!');
            })
            .catch(err => {
                console.error('Failed to copy:', err);
                alert('Failed to copy email template');
            });
    };

    const getStatusBadge = (registration: Registration) => {
        const status = registration.review || 'pending';
        switch (status) {
            case 'approved':
                return <Badge variant="default" className="bg-black text-white hover:bg-gray-800">Approved</Badge>;
            case 'not approved':
                return <Badge variant="destructive" className="bg-gray-600 text-white hover:bg-gray-700">Rejected</Badge>;
            default:
                return <Badge variant="outline" className="border-gray-400 text-gray-600">Pending</Badge>;
        }
    };

    const getCardStyle = (registration: Registration) => {
        const status = registration.review || 'pending';
        switch (status) {
            case 'approved':
                return 'border-black bg-white shadow-lg';
            case 'not approved':
                return 'border-gray-400 bg-gray-50 opacity-75';
            default:
                return 'border-gray-200 bg-white hover:shadow-md';
        }
    };

    if (loading) {
        return (
            <div className="flex justify-center items-center min-h-screen bg-gray-50">
                <div className="flex flex-col items-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-black"></div>
                    <div className="mt-4 text-lg text-gray-800">Loading registrations...</div>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="flex justify-center items-center min-h-screen bg-gray-50">
                <Alert className="max-w-md">
                    <AlertCircle className="h-4 w-4" />
                    <AlertDescription>Error: {error}</AlertDescription>
                </Alert>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-8">
                    <h1 className="text-4xl font-bold text-black mb-2">Team Approval Dashboard</h1>
                    <p className="text-gray-600">Review and manage team registrations</p>
                </div>

                {registrations.length === 0 ? (
                    <Card className="text-center">
                        <CardContent className="pt-8 pb-8">
                            <Users className="h-12 w-12 mx-auto text-gray-400 mb-4" />
                            <p className="text-gray-600 text-lg">No registrations found.</p>
                        </CardContent>
                    </Card>
                ) : (
                    <div className="grid gap-6">
                        {registrations.map((registration) => (
                            <Card key={registration._id} className={`transition-all duration-200 ${getCardStyle(registration)}`}>
                                <CardHeader className="border-b border-gray-100">
                                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                                        <div className="flex items-start gap-4">
                                            <div className="p-3 bg-gray-100 rounded-lg">
                                                <School className="h-6 w-6 text-black" />
                                            </div>
                                            <div>
                                                <h2 className="text-xl font-bold text-black mb-1">
                                                    {registration.schoolName}
                                                </h2>
                                                <div className="flex items-center gap-2 text-sm text-gray-600">
                                                    <MapPin className="h-4 w-4" />
                                                    <span>{registration.province}</span>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            {getStatusBadge(registration)}
                                            <Badge variant="outline" className="font-mono text-xs">
                                                {registration.sessionId}
                                            </Badge>
                                            <span className="text-sm text-gray-500">
                        {new Date(registration.submittedAt).toLocaleDateString()}
                      </span>
                                        </div>
                                    </div>
                                </CardHeader>

                                <CardContent className="pt-6">
                                    {/* Quick Stats */}
                                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
                                        <div className="text-center p-4 border border-gray-200 rounded-lg">
                                            <div className="text-2xl font-bold text-black">{registration.students.filter(student => student && student.name?.trim()).length}</div>
                                            <div className="text-sm text-gray-600">Students</div>
                                        </div>
                                        <div className="text-center p-4 border border-gray-200 rounded-lg">
                                            <div className="text-2xl font-bold text-black">{registration.teachers.filter(teacher => teacher && teacher.name?.trim()).length}</div>
                                            <div className="text-sm text-gray-600">Teachers</div>
                                        </div>
                                        <div className="text-center p-4 border border-gray-200 rounded-lg">
                                            <div className="text-2xl font-bold text-black">{registration.singers.filter(singer => singer.trim()).length}</div>
                                            <div className="text-sm text-gray-600">Singers</div>
                                        </div>
                                        <div className="text-center p-4 border border-gray-200 rounded-lg">
                                            <div className="text-2xl font-bold text-black">
                                                {registration.studentInstrumentPlayers.filter(player => player.trim()).length + registration.teacherInstrumentPlayers.filter(player => player.trim()).length}
                                            </div>
                                            <div className="text-sm text-gray-600">Players</div>
                                        </div>
                                    </div>

                                    {/* Contact Info */}
                                    <div className="grid md:grid-cols-2 gap-4 mb-6">
                                        <div className="space-y-2">
                                            <div className="flex items-center gap-2 text-sm">
                                                <Mail className="h-4 w-4 text-gray-500" />
                                                <span className="text-gray-700">{registration.emailAdress}</span>
                                            </div>
                                            <div className="flex items-center gap-2 text-sm">
                                                <Phone className="h-4 w-4 text-gray-500" />
                                                <span className="text-gray-700">School: {registration.schoolPhone}</span>
                                            </div>
                                        </div>
                                        <div className="space-y-2">
                                            <div className="flex items-center gap-2 text-sm">
                                                <User className="h-4 w-4 text-gray-500" />
                                                <span className="text-gray-700">Principal: {registration.principalPhone}</span>
                                            </div>
                                            <div className="flex items-center gap-2 text-sm">
                                                <Clock className="h-4 w-4 text-gray-500" />
                                                <span className="text-gray-700">
                          Submitted: {new Date(registration.submittedAt).toLocaleString()}
                        </span>
                                            </div>
                                        </div>
                                    </div>

                                    {registration.review && (
                                        <div className="mb-6 p-4 bg-gray-100 rounded-lg border">
                                            <h3 className="font-semibold text-black mb-2">Review Notes</h3>
                                            <p className="text-sm text-gray-700">{registration.review}</p>
                                        </div>
                                    )}

                                    {/* Action Buttons */}
                                    <div className="flex flex-col sm:flex-row gap-3 justify-end">
                                        <Button
                                            variant="outline"
                                            onClick={() => openDetailsModal(registration)}
                                            className="flex items-center gap-2"
                                        >
                                            <Eye className="h-4 w-4" />
                                            View Full Details
                                        </Button>

                                        {registration.review !== 'not approved' && (
                                            <Button
                                                variant="outline"
                                                onClick={() => rejectTeam(registration._id)}
                                                className="flex items-center gap-2 border-gray-400 text-gray-600 hover:bg-gray-100"
                                            >
                                                <XCircle className="h-4 w-4" />
                                                Reject
                                            </Button>
                                        )}

                                        {registration.review !== 'approved' && (
                                            <>
                                                <Button
                                                    variant="outline"
                                                    onClick={() => openTimeSlotModal(registration)}
                                                    className="flex items-center gap-2"
                                                >
                                                    <Calendar className="h-4 w-4" />
                                                    Assign Time Slot
                                                </Button>

                                                <Button
                                                    // onClick={() => approveTeam(registration._id)}
                                                    onClick = {() => openTimeSlotModal(registration)}
                                                    className="flex items-center gap-2 bg-black text-white hover:bg-gray-800"
                                                >
                                                    <CheckCircle className="h-4 w-4" />
                                                    Approve
                                                </Button>
                                            </>
                                        )}
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                )}

                {/* Full Details Modal */}
                <Dialog open={showDetailsModal} onOpenChange={setShowDetailsModal}>
                    <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto">
                        <DialogHeader>
                            <DialogTitle className="text-2xl font-bold text-black">
                                {selectedRegistration?.schoolName} - Complete Team Details
                            </DialogTitle>
                        </DialogHeader>

                        {selectedRegistration && (
                            <div className="space-y-8">
                                {/* School Information */}
                                <div>
                                    <h3 className="text-lg font-semibold text-black mb-4 flex items-center gap-2">
                                        <School className="h-5 w-5" />
                                        School Information
                                    </h3>
                                    <Card>
                                        <CardContent className="pt-6">
                                            <div className="grid md:grid-cols-2 gap-6">
                                                <div className="space-y-3">
                                                    <div>
                                                        <Label className="text-sm font-medium text-gray-600">School Name</Label>
                                                        <p className="text-black font-medium">{selectedRegistration.schoolName}</p>
                                                    </div>
                                                    <div>
                                                        <Label className="text-sm font-medium text-gray-600">Province</Label>
                                                        <p className="text-black">{selectedRegistration.province}</p>
                                                    </div>
                                                    <div>
                                                        <Label className="text-sm font-medium text-gray-600">School Phone</Label>
                                                        <p className="text-black">{selectedRegistration.schoolPhone}</p>
                                                    </div>
                                                    <div>
                                                        <Label className="text-sm font-medium text-gray-600">Mic Phone</Label>
                                                        <p className="text-black">{selectedRegistration.micPhone}</p>
                                                    </div>
                                                </div>
                                                <div className="space-y-3">
                                                    <div>
                                                        <Label className="text-sm font-medium text-gray-600">Email Address</Label>
                                                        <p className="text-black">{selectedRegistration.emailAdress}</p>
                                                    </div>
                                                    <div>
                                                        <Label className="text-sm font-medium text-gray-600">Principal Phone</Label>
                                                        <p className="text-black">{selectedRegistration.principalPhone}</p>
                                                    </div>
                                                    <div>
                                                        <Label className="text-sm font-medium text-gray-600">Session ID</Label>
                                                        <p className="text-black font-mono text-sm">{selectedRegistration.sessionId}</p>
                                                    </div>
                                                </div>
                                            </div>
                                        </CardContent>
                                    </Card>
                                </div>

                                {/* Students */}
                                <div>
                                    <h3 className="text-lg font-semibold text-black mb-4 flex items-center gap-2">
                                        <Users className="h-5 w-5" />
                                        Students ({selectedRegistration.students.filter(student => student && student.name?.trim()).length})
                                    </h3>
                                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                                        {selectedRegistration.students.filter(student => student && student.name?.trim()).map((student, index) => (
                                            <Card key={index} className="border-gray-200">
                                                <CardContent className="pt-4">
                                                    <div className="font-medium text-black">{student.name}</div>
                                                    <div className="text-sm text-gray-600">Grade {student.grade}</div>
                                                    <div className="text-xs text-gray-500 mt-1">{student.whatsapp}</div>
                                                    <div className="text-xs text-gray-500">{student.birthDate}</div>
                                                </CardContent>
                                            </Card>
                                        ))}
                                    </div>
                                </div>

                                {/* Teachers */}
                                <div>
                                    <h3 className="text-lg font-semibold text-black mb-4 flex items-center gap-2">
                                        <User className="h-5 w-5" />
                                        Teachers ({selectedRegistration.teachers.filter(teacher => teacher && teacher.name?.trim()).length})
                                    </h3>
                                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                                        {selectedRegistration.teachers.filter(teacher => teacher && teacher.name?.trim()).map((teacher, index) => (
                                            <Card key={index} className="border-gray-300">
                                                <CardContent className="pt-4">
                                                    <div className="font-medium text-black">{teacher.name}</div>
                                                    <div className="text-sm text-gray-600">Teacher</div>
                                                    <div className="text-xs text-gray-500 mt-1">{teacher.whatsapp}</div>
                                                    <div className="text-xs text-gray-500">ID: {teacher.idNumber}</div>
                                                </CardContent>
                                            </Card>
                                        ))}
                                    </div>
                                </div>

                                {/* Singers */}
                                <div>
                                    <h3 className="text-lg font-semibold text-black mb-4 flex items-center gap-2">
                                        <Users className="h-5 w-5" />
                                        Singers ({selectedRegistration.singers.filter(singer => singer.trim()).length})
                                    </h3>
                                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                                        {selectedRegistration.singers.filter(singer => singer.trim()).map((singer, index) => (
                                            <Card key={index} className="border-gray-200">
                                                <CardContent className="pt-4">
                                                    <div className="font-medium text-black">{singer}</div>
                                                    <div className="text-sm text-gray-600">Singer</div>
                                                </CardContent>
                                            </Card>
                                        ))}
                                    </div>
                                </div>

                                {/* Student Instrument Players */}
                                <div>
                                    <h3 className="text-lg font-semibold text-black mb-4 flex items-center gap-2">
                                        <Users className="h-5 w-5" />
                                        Student Instrument Players ({selectedRegistration.studentInstrumentPlayers.filter(player => player.trim()).length})
                                    </h3>
                                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                                        {selectedRegistration.studentInstrumentPlayers.filter(player => player.trim()).map((player, index) => (
                                            <Card key={index} className="border-gray-200">
                                                <CardContent className="pt-4">
                                                    <div className="font-medium text-black">{player}</div>
                                                    <div className="text-sm text-gray-600">Student Player</div>
                                                </CardContent>
                                            </Card>
                                        ))}
                                    </div>
                                </div>

                                {/* Teacher Instrument Players */}
                                <div>
                                    <h3 className="text-lg font-semibold text-black mb-4 flex items-center gap-2">
                                        <User className="h-5 w-5" />
                                        Teacher Instrument Players ({selectedRegistration.teacherInstrumentPlayers.filter(player => player.trim()).length})
                                    </h3>
                                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                                        {selectedRegistration.teacherInstrumentPlayers.filter(player => player.trim()).map((player, index) => (
                                            <Card key={index} className="border-gray-300">
                                                <CardContent className="pt-4">
                                                    <div className="font-medium text-black">{player}</div>
                                                    <div className="text-sm text-gray-600">Teacher Player</div>
                                                </CardContent>
                                            </Card>
                                        ))}
                                    </div>
                                </div>

                                {/* Coaching Teachers */}
                                <div>
                                    <h3 className="text-lg font-semibold text-black mb-4 flex items-center gap-2">
                                        <User className="h-5 w-5" />
                                        Coaching Teachers ({selectedRegistration.coachingTeachers.filter(teacher => teacher.trim()).length})
                                    </h3>
                                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                                        {selectedRegistration.coachingTeachers.filter(coaching => coaching.trim()).map((teacher, index) => (
                                            <Card key={index} className="border-gray-300">
                                                <CardContent className="pt-4">
                                                    <div className="font-medium text-black">{teacher}</div>
                                                    <div className="text-sm text-gray-600">Coaching Teacher</div>
                                                    <div className="text-xs text-gray-500 mt-1">
                                                        WhatsApp: {selectedRegistration.coachingTeacherswhatsappNumber[index] || 'N/A'}
                                                    </div>
                                                    <div className="text-xs text-gray-500">
                                                        ID: {selectedRegistration.coachingTeachersidNumber[index] || 'N/A'}
                                                    </div>
                                                </CardContent>
                                            </Card>
                                        ))}
                                    </div>
                                </div>

                                {/* In Charge Teachers */}
                                <div>
                                    <h3 className="text-lg font-semibold text-black mb-4 flex items-center gap-2">
                                        <User className="h-5 w-5" />
                                        In Charge Teachers ({selectedRegistration.inChargeTeachers.length})
                                    </h3>
                                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                                        {selectedRegistration.inChargeTeachers.map((teacher, index) => (
                                            <Card key={index} className="border-gray-300">
                                                <CardContent className="pt-4">
                                                    <div className="font-medium text-black">{teacher}</div>
                                                    <div className="text-sm text-gray-600">In Charge Teacher</div>
                                                    <div className="text-xs text-gray-500 mt-1">
                                                        ID: {selectedRegistration.inChargeTeachersidNumber[index] || 'N/A'}
                                                    </div>
                                                </CardContent>
                                            </Card>
                                        ))}
                                    </div>
                                </div>

                                {/* Review Notes */}
                                {selectedRegistration.review && (
                                    <div>
                                        <h3 className="text-lg font-semibold text-black mb-4">Review Notes</h3>
                                        <Card>
                                            <CardContent className="pt-6">
                                                <p className="text-gray-700">{selectedRegistration.review}</p>
                                            </CardContent>
                                        </Card>
                                    </div>
                                )}

                                {/* Action Buttons in Modal */}
                                <div className="flex flex-col sm:flex-row gap-3 justify-end pt-6 border-t border-gray-200">
                                    <Button
                                        variant="outline"
                                        onClick={() => {
                                            closeDetailsModal();
                                            rejectTeam(selectedRegistration._id);
                                        }}
                                        className="flex items-center gap-2 border-gray-400 text-gray-600 hover:bg-gray-100"
                                    >
                                        <XCircle className="h-4 w-4" />
                                        Reject Team
                                    </Button>
                                    <Button
                                        variant="outline"
                                        onClick={() => {
                                            closeDetailsModal();
                                            openTimeSlotModal(selectedRegistration);
                                        }}
                                        className="flex items-center gap-2"
                                    >
                                        <Calendar className="h-4 w-4" />
                                        Assign Time Slot
                                    </Button>
                                    <Button
                                        onClick={() => {
                                            closeDetailsModal();
                                            approveTeam(selectedRegistration._id);
                                        }}
                                        className="flex items-center gap-2 bg-black text-white hover:bg-gray-800"
                                    >
                                        <CheckCircle className="h-4 w-4" />
                                        Approve Team
                                    </Button>
                                </div>
                            </div>
                        )}
                    </DialogContent>
                </Dialog>

                {/* Time Slot Modal */}
                <Dialog open={showTimeSlotModal} onOpenChange={setShowTimeSlotModal}>
                    <DialogContent className="max-w-md">
                        <DialogHeader>
                            <DialogTitle className="text-xl font-bold text-black">Assign Time Slot</DialogTitle>
                        </DialogHeader>

                        {selectedRegistration && (
                            <div className="space-y-4">
                                <p className="text-gray-600">
                                    Create an email template for {selectedRegistration.schoolName} with competition time slot.
                                </p>

                                <div className="space-y-4">
                                    <div>
                                        <Label htmlFor="date">Date</Label>
                                        <Input
                                            id="date"
                                            type="date"
                                            value={timeSlot.date}
                                            onChange={(e) => setTimeSlot({...timeSlot, date: e.target.value})}
                                        />
                                    </div>

                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <Label htmlFor="startTime">Start Time</Label>
                                            <Input
                                                id="startTime"
                                                type="time"
                                                value={timeSlot.startTime}
                                                onChange={(e) => setTimeSlot({...timeSlot, startTime: e.target.value})}
                                            />
                                        </div>
                                        <div>
                                            <Label htmlFor="endTime">End Time</Label>
                                            <Input
                                                id="endTime"
                                                type="time"
                                                value={timeSlot.endTime}
                                                onChange={(e) => setTimeSlot({...timeSlot, endTime: e.target.value})}
                                            />
                                        </div>
                                    </div>

                                    <div className="flex justify-end gap-3 mt-6">
                                        <Button variant="outline" onClick={closeTimeSlotModal}>
                                            Cancel
                                        </Button>
                                        <Button
                                            onClick={copyEmailToClipboard}
                                            disabled={!timeSlot.date || !timeSlot.startTime || !timeSlot.endTime}
                                            className="bg-black text-white hover:bg-gray-800"
                                        >
                                            Generate & Copy Email
                                        </Button>
                                        <Button
                                            onClick={timeAllocation}
                                            disabled={!timeSlot.date || !timeSlot.startTime || !timeSlot.endTime}
                                            className="bg-black text-white hover:bg-gray-800"
                                        >
                                            Allocate Time Slot
                                        </Button>
                                    </div>
                                </div>
                            </div>
                        )}
                    </DialogContent>
                </Dialog>
            </div>
        </div>
    );
}

export default TeamApprove;