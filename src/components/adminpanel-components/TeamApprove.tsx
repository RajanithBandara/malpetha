'use client';

import React, { useState, useEffect } from 'react';
import { Search, Eye, Check, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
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
    const [filteredRegistrations, setFilteredRegistrations] = useState<Registration[]>([]);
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
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState<'all' | 'approved' | 'not approved' | 'pending'>('all');

    useEffect(() => {
        fetchRegistrations();
    }, []);

    useEffect(() => {
        filterRegistrations();
    }, [registrations, searchTerm, statusFilter]);

    const filterRegistrations = () => {
        let filtered = registrations;

        if (searchTerm) {
            filtered = filtered.filter(reg =>
                reg.schoolName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                reg.province.toLowerCase().includes(searchTerm.toLowerCase())
            );
        }

        if (statusFilter !== 'all') {
            filtered = filtered.filter(reg => {
                const status = reg.review || 'pending';
                return status === statusFilter;
            });
        }

        setFilteredRegistrations(filtered);
    };

    const fetchRegistrations = async () => {
        try {
            setLoading(true);
            const response = await fetch('/api/form-retrieve');
            if (!response.ok) throw new Error('Failed to fetch registrations');
            const data = await response.json();
            setRegistrations(data.registrations || []);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'An error occurred');
        } finally {
            setLoading(false);
        }
    };
    const rejectTeam = async (registrationId: string) => {
        try {
            const response = await fetch('/api/reject-data', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ registrationId }),
            });
            if (!response.ok) throw new Error('Failed to reject team');
            await fetchRegistrations();
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to reject team');
        }
    };

    const timeAllocation = async () => {
        try {
            if (!selectedRegistration || !timeSlot.date || !timeSlot.startTime || !timeSlot.endTime) {
                setError('Please fill in all time slot fields');
                return;
            }

            const response = await fetch('/api/time-allocation', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    registrationId: selectedRegistration._id,
                    timeSlot
                }),
            });

            if (!response.ok) throw new Error('Failed to allocate time slot');

            closeTimeSlotModal();
            await fetchRegistrations();
            alert('Time slot allocated successfully!');
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to allocate time slot');
        }
    };

    const createEmailTemplate = () => {
        if (!selectedRegistration || !timeSlot.date || !timeSlot.startTime || !timeSlot.endTime) {
            return '';
        }

        return `Dear ${selectedRegistration.schoolName} Team,

            We are pleased to inform you that your registration has been approved.
            
            Team Details:
            Students: ${selectedRegistration.students.filter(s => s?.name?.trim()).length}
            Teachers: ${selectedRegistration.teachers.filter(t => t?.name?.trim()).length}
            
            The competition will be held on November 13, 2024. Please arrive 30 minutes early.
            
            Best regards,
            Ma Nodath Malpetha Committee`;
    };

    const copyEmailToClipboard = () => {
        navigator.clipboard.writeText(createEmailTemplate())
            .then(() => alert('Email copied to clipboard!'))
            .catch(() => alert('Failed to copy email'));
    };

    const closeTimeSlotModal = () => {
        setShowTimeSlotModal(false);
        setSelectedRegistration(null);
        setTimeSlot({ date: '', startTime: '', endTime: '' });
    };
    if (loading) {
        return (
            <div className="min-h-screen bg-white flex items-center justify-center">
                <div className="text-center">
                    <div className="animate-spin w-8 h-8 border-2 border-black border-t-transparent rounded-full mx-auto mb-4"></div>
                    <p className="text-black">Loading...</p>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="min-h-screen bg-white flex items-center justify-center p-4">
                <Alert className="max-w-md border-black">
                    <AlertDescription className="text-black">{error}</AlertDescription>
                </Alert>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-white p-6">
            <div className="max-w-6xl mx-auto">
                {/* Header */}
                <div className="border-b border-black pb-6 mb-8">
                    <h1 className="text-3xl font-bold text-black mb-2">Team Approvals</h1>
                    <div className="flex gap-4 text-sm">
                        <span>Total: {registrations.length}</span>
                        <span>Approved: {registrations.filter(r => r.review === 'approved').length}</span>
                        <span>Rejected: {registrations.filter(r => r.review === 'not approved').length}</span>
                    </div>
                </div>

                {/* Controls */}
                <div className="flex gap-4 mb-6 pb-6 border-b border-gray-300">
                    <div className="flex-1 relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                        <Input
                            placeholder="Search schools..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="pl-10 border-gray-300"
                        />
                    </div>
                    <select
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value as 'all' | 'approved' | 'not approved')}
                        className="px-3 py-2 border border-gray-300 rounded-md"
                    >
                        <option value="all">All</option>
                        <option value="approved">Approved</option>
                        <option value="not approved">Rejected</option>
                    </select>
                </div>

                {/* Table */}
                <div className="border border-black rounded-none">
                    <table className="w-full">
                        <thead>
                        <tr className="border-b border-black bg-black text-white">
                            <th className="text-left p-4">School</th>
                            <th className="text-left p-4">Province</th>
                            <th className="text-left p-4">Team Size</th>
                            <th className="text-left p-4">Status</th>
                            <th className="text-left p-4">Actions</th>
                        </tr>
                        </thead>
                        <tbody>
                        {filteredRegistrations.map((registration, index) => {
                            const totalMembers =
                                registration.students.filter(s => s?.name?.trim()).length +
                                registration.teachers.filter(t => t?.name?.trim()).length;

                            return (
                                <tr key={registration._id} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                                    <td className="p-4 border-r border-gray-200">
                                        <div className="font-medium text-black">{registration.schoolName}</div>
                                        <div className="text-sm text-gray-600">{registration.sessionId}</div>
                                    </td>
                                    <td className="p-4 border-r border-gray-200 text-black">
                                        {registration.province}
                                    </td>
                                    <td className="p-4 border-r border-gray-200 text-black">
                                        {totalMembers} members
                                    </td>
                                    <td className="p-4 border-r border-gray-200">
                                        <Badge
                                            variant={registration.review === 'approved' ? 'default' :
                                                registration.review === 'not approved' ? 'destructive' : 'outline'}
                                            className={
                                                registration.review === 'approved' ? 'bg-black text-white' :
                                                    registration.review === 'not approved' ? 'bg-gray-600 text-white' :
                                                        'border-gray-400 text-gray-600'
                                            }
                                        >
                                            {registration.review === 'approved' ? 'Approved' :
                                                registration.review === 'not approved' ? 'Rejected' : 'Pending'}
                                        </Badge>
                                    </td>
                                    <td className="p-4">
                                        <div className="flex gap-2">
                                            <Button
                                                size="sm"
                                                variant="outline"
                                                onClick={() => {
                                                    setSelectedRegistration(registration);
                                                    setShowDetailsModal(true);
                                                }}
                                                className="border-gray-300"
                                            >
                                                <Eye className="w-4 h-4" />
                                            </Button>

                                            {registration.review !== 'approved' && (
                                                <Button
                                                    size="sm"
                                                    onClick={() => {
                                                        setSelectedRegistration(registration);
                                                        setShowTimeSlotModal(true);
                                                    }}
                                                    className="bg-black text-white hover:bg-gray-800"
                                                >
                                                    <Check className="w-4 h-4" />
                                                </Button>
                                            )}

                                            {registration.review !== 'not approved' && (
                                                <Button
                                                    size="sm"
                                                    variant="outline"
                                                    onClick={() => rejectTeam(registration._id)}
                                                    className="border-gray-600 text-gray-600 hover:bg-gray-100"
                                                >
                                                    <X className="w-4 h-4" />
                                                </Button>
                                            )}
                                        </div>
                                    </td>
                                </tr>
                            );
                        })}
                        </tbody>
                    </table>

                    {filteredRegistrations.length === 0 && (
                        <div className="p-8 text-center text-gray-500">
                            No registrations found
                        </div>
                    )}
                </div>

                {/* Details Modal */}
                <Dialog open={showDetailsModal} onOpenChange={setShowDetailsModal}>
                    <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
                        <DialogHeader className="border-b border-gray-200 pb-4">
                            <DialogTitle className="text-xl font-bold text-black">
                                {selectedRegistration?.schoolName}
                            </DialogTitle>
                        </DialogHeader>

                        {selectedRegistration && (
                            <div className="space-y-6 pt-4">
                                {/* School Info */}
                                <div className="grid grid-cols-2 gap-4 p-4 border border-gray-200">
                                    <div>
                                        <Label className="font-medium">Email</Label>
                                        <p className="text-sm">{selectedRegistration.emailAdress}</p>
                                    </div>
                                    <div>
                                        <Label className="font-medium">Phone</Label>
                                        <p className="text-sm">{selectedRegistration.schoolPhone}</p>
                                    </div>
                                    <div>
                                        <Label className="font-medium">Principal</Label>
                                        <p className="text-sm">{selectedRegistration.principalPhone}</p>
                                    </div>
                                    <div>
                                        <Label className="font-medium">Submitted</Label>
                                        <p className="text-sm">{new Date(selectedRegistration.submittedAt).toLocaleDateString()}</p>
                                    </div>
                                </div>

                                {/* Team Members */}
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    {/* Students */}
                                    <div className="border border-gray-200 p-4">
                                        <h3 className="font-bold mb-3">Students ({selectedRegistration.students.filter(s => s?.name?.trim()).length})</h3>
                                        <div className="space-y-2 max-h-40 overflow-y-auto">
                                            {selectedRegistration.students.filter(s => s?.name?.trim()).map((student, i) => (
                                                <div key={i} className="text-sm border-b border-gray-100 pb-1">
                                                    <div className="font-medium">{student.name}</div>
                                                    <div className="text-gray-600">Grade {student.grade}</div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Teachers */}
                                    <div className="border border-gray-200 p-4">
                                        <h3 className="font-bold mb-3">Teachers ({selectedRegistration.teachers.filter(t => t?.name?.trim()).length})</h3>
                                        <div className="space-y-2 max-h-40 overflow-y-auto">
                                            {selectedRegistration.teachers.filter(t => t?.name?.trim()).map((teacher, i) => (
                                                <div key={i} className="text-sm border-b border-gray-100 pb-1">
                                                    <div className="font-medium">{teacher.name}</div>
                                                    <div className="text-gray-600">ID: {teacher.idNumber}</div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}
                    </DialogContent>
                </Dialog>

                {/* Time Slot Modal */}
                <Dialog open={showTimeSlotModal} onOpenChange={setShowTimeSlotModal}>
                    <DialogContent className="max-w-md">
                        <DialogHeader>
                            <DialogTitle className="text-xl font-bold text-black">Schedule Time Slot</DialogTitle>
                        </DialogHeader>

                        {selectedRegistration && (
                            <div className="space-y-4">
                                <div className="p-3 bg-gray-100 rounded">
                                    <p className="font-medium">{selectedRegistration.schoolName}</p>
                                    <p className="text-sm text-gray-600">Assign competition time slot</p>
                                </div>

                                <div>
                                    <Label>Date</Label>
                                    <Input
                                        type="date"
                                        value={timeSlot.date}
                                        onChange={(e) => setTimeSlot({...timeSlot, date: e.target.value})}
                                    />
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <Label>Start Time</Label>
                                        <Input
                                            type="time"
                                            value={timeSlot.startTime}
                                            onChange={(e) => setTimeSlot({...timeSlot, startTime: e.target.value})}
                                        />
                                    </div>
                                    <div>
                                        <Label>End Time</Label>
                                        <Input
                                            type="time"
                                            value={timeSlot.endTime}
                                            onChange={(e) => setTimeSlot({...timeSlot, endTime: e.target.value})}
                                        />
                                    </div>
                                </div>

                                <div className="flex justify-end gap-3 pt-4">
                                    <Button variant="outline" onClick={closeTimeSlotModal}>
                                        Cancel
                                    </Button>
                                    <Button
                                        variant="outline"
                                        onClick={copyEmailToClipboard}
                                        disabled={!timeSlot.date || !timeSlot.startTime || !timeSlot.endTime}
                                    >
                                        Copy Email
                                    </Button>
                                    <Button
                                        onClick={timeAllocation}
                                        disabled={!timeSlot.date || !timeSlot.startTime || !timeSlot.endTime}
                                        className="bg-black text-white hover:bg-gray-800"
                                    >
                                        Confirm
                                    </Button>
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