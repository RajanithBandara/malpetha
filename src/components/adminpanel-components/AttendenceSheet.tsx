'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/carddefault";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
    Popover,
    PopoverContent,
    PopoverTrigger
} from "@/components/ui/popover";
import { format } from "date-fns";
import { Calendar as CalendarIcon, Check, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { GetCurrentYear } from "@/lib/cache";

interface Registration {
    _id: string;
    schoolName: string;
    province: string;
    allocatedTimeSlot?: {
        date: string;
        startTime: string;
        endTime: string;
    };
    attendance?: {
        status: 'present' | 'absent' | 'late';
        timeArrived?: string;
        markedAt?: string;
        markedBy?: string;
    };
}

function AttendanceSheet() {
    const [registrations, setRegistrations] = useState<Registration[]>([]);
    const [filteredRegistrations, setFilteredRegistrations] = useState<Registration[]>([]);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);
    const [currentYear, setCurrentYear] = useState<number | null>(null);
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
        setSelectedDate(new Date());
    }, []);

    useEffect(() => {
        const fetchYear = async () => {
            const year = await GetCurrentYear();
            setCurrentYear(year);
        };

        fetchYear();
    }, []);

    useEffect(() => {
        const fetchRegistrations = async () => {
            try {
                setLoading(true);
                const response = await fetch('/api/scheduled');

                if (!response.ok) {
                    throw new Error('Failed to fetch scheduled registrations');
                }

                const data = await response.json();
                setRegistrations(data.registrations || []);
            } catch (err) {
                setError(err instanceof Error ? err.message : 'An error occurred');
            } finally {
                setLoading(false);
            }
        };

        fetchRegistrations();
    }, []);

    useEffect(() => {
        // Filter registrations for the selected date
        if (registrations.length && selectedDate) {
            const formattedDate = format(selectedDate, 'yyyy-MM-dd');
            const filtered = registrations.filter(reg =>
                reg.allocatedTimeSlot?.date === formattedDate
            );
            setFilteredRegistrations(filtered);
        }
    }, [selectedDate, registrations]);

    const markAttendance = async (id: string, status: 'present' | 'absent' | 'late') => {
        setSaving(id);

        try {
            const response = await fetch('/api/attendance', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    id,
                    attendance: {
                        status,
                        timeArrived: status !== 'absent' ? format(new Date(), 'HH:mm') : undefined,
                        markedAt: new Date().toISOString(),
                        markedBy: 'Admin',
                    }
                }),
            });

            if (!response.ok) {
                throw new Error('Failed to update attendance');
            }

            const data = await response.json();

            // Update the local state with the new attendance data
            setRegistrations(prevRegistrations =>
                prevRegistrations.map(reg =>
                    reg._id === id ? { ...reg, attendance: data.attendance } : reg
                )
            );

        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to mark attendance');
        } finally {
            setSaving(null);
        }
    };

    if (!mounted || loading) {
        return (
            <div className="flex justify-center items-center min-h-[400px]">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
        );
    }

    if (error) {
        return (
            <Alert variant="destructive" className="my-4">
                <AlertDescription>Error: {error}</AlertDescription>
            </Alert>
        );
    }

    return (
        <Card className="w-full">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <div className="flex flex-col space-y-1">
                    <CardTitle>Attendance Sheet</CardTitle>
                    {currentYear && (
                        <p className="text-sm text-muted-foreground">Academic Year {currentYear}</p>
                    )}
                </div>
                <Popover>
                    <PopoverTrigger asChild>
                        <Button
                            variant="outline"
                            className="w-[240px] justify-start text-left font-normal"
                        >
                            <CalendarIcon className="mr-2 h-4 w-4" />
                            {selectedDate ? format(selectedDate, "PPP") : "Select date"}
                        </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                        <Calendar
                            mode="single"
                            selected={selectedDate}
                            onSelect={(date) => date && setSelectedDate(date)}
                            initialFocus
                        />
                    </PopoverContent>
                </Popover>
            </CardHeader>
            <CardContent>
                {filteredRegistrations.length === 0 ? (
                    <p className="text-muted-foreground text-center py-6">
                        No schools scheduled for {selectedDate ? format(selectedDate, "MMMM d, yyyy") : "this date"}.
                    </p>
                ) : (
                    <div className="space-y-4">
                        {filteredRegistrations.map((reg) => (
                            <div
                                key={reg._id}
                                className={cn(
                                    "flex items-center justify-between p-4 border rounded-md",
                                    reg.attendance?.status === 'present' && "border-green-200 bg-green-50",
                                    reg.attendance?.status === 'absent' && "border-red-200 bg-red-50",
                                    reg.attendance?.status === 'late' && "border-amber-200 bg-amber-50"
                                )}
                            >
                                <div className="flex items-center space-x-4">
                                    <div>
                                        <h3 className="font-medium">{reg.schoolName}</h3>
                                        <p className="text-sm text-muted-foreground">
                                            {reg.province} | {reg.allocatedTimeSlot?.startTime} - {reg.allocatedTimeSlot?.endTime}
                                        </p>
                                        {reg.attendance && (
                                            <p className="text-xs mt-1">
                                                {reg.attendance.status === 'present' && (
                                                    <span className="text-green-600">Present</span>
                                                )}
                                                {reg.attendance.status === 'absent' && (
                                                    <span className="text-red-600">Absent</span>
                                                )}
                                                {reg.attendance.status === 'late' && (
                                                    <span className="text-amber-600">Late (arrived at {reg.attendance.timeArrived})</span>
                                                )}
                                            </p>
                                        )}
                                    </div>
                                </div>

                                <div className="flex space-x-2">
                                    <Button
                                        variant={reg.attendance?.status === 'present' ? "default" : "outline"}
                                        size="sm"
                                        onClick={() => markAttendance(reg._id, 'present')}
                                        disabled={saving === reg._id}
                                        className="w-24"
                                    >
                                        {saving === reg._id ? (
                                            <Loader2 className="h-4 w-4 animate-spin" />
                                        ) : reg.attendance?.status === 'present' ? (
                                            <>
                                                <Check className="mr-1 h-4 w-4" />
                                                Present
                                            </>
                                        ) : (
                                            "Present"
                                        )}
                                    </Button>

                                    <Button
                                        variant={reg.attendance?.status === 'late' ? "default" : "outline"}
                                        size="sm"
                                        onClick={() => markAttendance(reg._id, 'late')}
                                        disabled={saving === reg._id}
                                        className="w-24"
                                    >
                                        {reg.attendance?.status === 'late' ? (
                                            <>
                                                <Check className="mr-1 h-4 w-4" />
                                                Late
                                            </>
                                        ) : (
                                            "Late"
                                        )}
                                    </Button>

                                    <Button
                                        variant={reg.attendance?.status === 'absent' ? "default" : "outline"}
                                        size="sm"
                                        onClick={() => markAttendance(reg._id, 'absent')}
                                        disabled={saving === reg._id}
                                        className="w-24"
                                    >
                                        {reg.attendance?.status === 'absent' ? (
                                            <>
                                                <Check className="mr-1 h-4 w-4" />
                                                Absent
                                            </>
                                        ) : (
                                            "Absent"
                                        )}
                                    </Button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </CardContent>
        </Card>
    );
}

export default AttendanceSheet;