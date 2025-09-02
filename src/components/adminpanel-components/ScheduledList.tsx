'use client';

import { useState, useEffect } from 'react';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/carddefault";
import { Loader2 } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";

interface Registration {
    _id: string;
    schoolName: string;
    allocatedTimeSlot?: {
        date: string;
        startTime: string;
        endTime: string;
    };
}

function ScheduledList() {
    const [scheduledRegistrations, setScheduledRegistrations] = useState<Registration[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchScheduledRegistrations = async () => {
            try {
                setLoading(true);
                const response = await fetch('/api/scheduled');

                if (!response.ok) {
                    throw new Error('Failed to fetch scheduled registrations');
                }

                const data = await response.json();
                setScheduledRegistrations(data.registrations || []);
            } catch (err) {
                setError(err instanceof Error ? err.message : 'An error occurred');
            } finally {
                setLoading(false);
            }
        };

        fetchScheduledRegistrations();
    }, []);

    if (loading) {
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
            <CardHeader>
                <CardTitle>Scheduled Teams</CardTitle>
            </CardHeader>
            <CardContent>
                {scheduledRegistrations.length === 0 ? (
                    <p className="text-muted-foreground text-center py-6">No scheduled teams found.</p>
                ) : (
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>School Name</TableHead>
                                <TableHead>Date</TableHead>
                                <TableHead>Start Time</TableHead>
                                <TableHead>End Time</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {scheduledRegistrations.map((registration) => (
                                <TableRow key={registration._id}>
                                    <TableCell className="font-medium">{registration.schoolName}</TableCell>
                                    <TableCell>{registration.allocatedTimeSlot?.date}</TableCell>
                                    <TableCell>{registration.allocatedTimeSlot?.startTime}</TableCell>
                                    <TableCell>{registration.allocatedTimeSlot?.endTime}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                )}
            </CardContent>
        </Card>
    );
}

export default ScheduledList;