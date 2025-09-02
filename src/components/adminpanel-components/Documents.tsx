'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/carddefault";
import { Button } from "@/components/ui/button";
import { Download, Loader2 } from "lucide-react";
import { jsPDF } from "jspdf";
import { Alert, AlertDescription } from "@/components/ui/alert";

// Interface matching your DB model
interface SchoolRegistration {
    _id: string;
    schoolName: string;
    schoolPhone: string;
    principalPhone: string;
    emailAdress: string;
    micPhone: string;
    province: string;
    students: {
        name: string;
        whatsapp: string;
        grade: string;
        birthDate: string;
    }[];
    teachers: {
        name: string;
        whatsapp: string;
        idNumber: string;
    }[];
    singers: string[];
    studentInstrumentPlayers: string[];
    teacherInstrumentPlayers: string[];
    coachingTeachers: string[];
    coachingTeacherswhatsappNumber: string[];
    coachingTeachersidNumber: string[];
    inChargeTeachers: string[];
    inChargeTeachersidNumber: string[];
    review: string;
    allocatedTimeSlot?: {
        date: string;
        startTime: string;
        endTime: string;
    };
}

function Documents() {
    const [registrations, setRegistrations] = useState<SchoolRegistration[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [downloading, setDownloading] = useState<string | null>(null);

    useEffect(() => {
        const fetchRegistrations = async () => {
            try {
                setLoading(true);
                const response = await fetch('/api/registrations');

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

        fetchRegistrations();
    }, []);

    // Helper function to check if a value is valid (not null, undefined, or empty string)
    const isValidValue = (value: string | number | null | undefined): boolean => {
        return value !== null && value !== undefined && value !== '' && value.toString().trim() !== '';
    };

    // Helper function to format date
    const formatDate = (dateString: string): string => {
        if (!isValidValue(dateString)) return '';
        try {
            return new Date(dateString).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
            });
        } catch {
            return dateString;
        }
    };

    // Helper function to add a section header with styling
    const addSectionHeader = (doc: jsPDF, title: string, yPos: number): number => {
        // Add some spacing before section
        yPos += 5;

        // Draw a line above the header
        doc.setDrawColor(50, 50, 50);
        doc.setLineWidth(0.5);
        doc.line(20, yPos - 2, 190, yPos - 2);

        // Section header
        doc.setFontSize(14);
        doc.setFont('helvetica', 'bold');
        doc.setTextColor(25, 25, 25);
        doc.text(title, 20, yPos + 5);

        return yPos + 12;
    };

    // Helper function to add field with proper null handling
    const addField = (doc: jsPDF, label: string, value: string | number | null | undefined, yPos: number, indent: number = 25): number => {
        if (!isValidValue(value)) return yPos;

        doc.setFontSize(10);
        doc.setFont('helvetica', 'normal');
        doc.setTextColor(50, 50, 50);
        doc.text(`${label}: ${value}`, indent, yPos);
        return yPos + 7;
    };

    // Helper function to check if we need a new page
    const checkPageBreak = (doc: jsPDF, yPos: number, requiredSpace: number = 30): number => {
        if (yPos > 270 - requiredSpace) {
            doc.addPage();
            return 20;
        }
        return yPos;
    };

    const generatePDF = (registration: SchoolRegistration) => {
        setDownloading(registration._id);

        try {
            const doc = new jsPDF();
            let yPos = 20;

            // Header with logo placeholder and title
            doc.setFillColor(0, 156, 96);
            doc.rect(0, 0, 220, 35, 'F');

            doc.setFontSize(20);
            doc.setFont('helvetica', 'bold');
            doc.setTextColor(255, 255, 255);
            doc.text('SCHOOL REGISTRATION DOCUMENT', 105, 20, { align: 'center' });

            doc.setFontSize(12);
            doc.setFont('helvetica', 'normal');
            doc.text('Complete Registration Details', 105, 28, { align: 'center' });

            yPos = 50;

            // School Information Section
            yPos = addSectionHeader(doc, 'SCHOOL INFORMATION', yPos);
            yPos = addField(doc, 'School Name', registration.schoolName, yPos);
            yPos = addField(doc, 'Province', registration.province, yPos);
            yPos = addField(doc, 'School Phone', registration.schoolPhone, yPos);
            yPos = addField(doc, 'Principal Phone', registration.principalPhone, yPos);
            yPos = addField(doc, 'Email Address', registration.emailAdress, yPos);
            yPos = addField(doc, 'Microphone Phone', registration.micPhone, yPos);

            // Scheduled Time Section
            if (registration.allocatedTimeSlot &&
                (isValidValue(registration.allocatedTimeSlot.date) ||
                    isValidValue(registration.allocatedTimeSlot.startTime))) {

                yPos = checkPageBreak(doc, yPos);
                yPos = addSectionHeader(doc, 'SCHEDULED TIME SLOT', yPos);

                if (isValidValue(registration.allocatedTimeSlot.date)) {
                    yPos = addField(doc, 'Date', formatDate(registration.allocatedTimeSlot.date), yPos);
                }

                if (isValidValue(registration.allocatedTimeSlot.startTime) && isValidValue(registration.allocatedTimeSlot.endTime)) {
                    yPos = addField(doc, 'Time', `${registration.allocatedTimeSlot.startTime} - ${registration.allocatedTimeSlot.endTime}`, yPos);
                }
            }

            // Students Section
            const validStudents = registration.students?.filter(student => isValidValue(student.name)) || [];
            if (validStudents.length > 0) {
                yPos = checkPageBreak(doc, yPos, 40);
                yPos = addSectionHeader(doc, 'REGISTERED STUDENTS', yPos);

                validStudents.forEach((student, index) => {
                    yPos = checkPageBreak(doc, yPos, 15);

                    doc.setFontSize(10);
                    doc.setFont('helvetica', 'bold');
                    doc.setTextColor(25, 25, 25);
                    doc.text(`${index + 1}. ${student.name}`, 30, yPos);
                    yPos += 7;

                    doc.setFont('helvetica', 'normal');
                    doc.setTextColor(70, 70, 70);

                    const details = [];
                    if (isValidValue(student.grade)) details.push(`Grade: ${student.grade}`);
                    if (isValidValue(student.whatsapp)) details.push(`WhatsApp: ${student.whatsapp}`);
                    if (isValidValue(student.birthDate)) details.push(`Birth Date: ${formatDate(student.birthDate)}`);

                    if (details.length > 0) {
                        doc.text(`   ${details.join(' | ')}`, 30, yPos);
                        yPos += 7;
                    }
                    yPos += 2;
                });
            }

            // Teachers Section
            const validTeachers = registration.teachers?.filter(teacher => isValidValue(teacher.name)) || [];
            if (validTeachers.length > 0) {
                yPos = checkPageBreak(doc, yPos, 40);
                yPos = addSectionHeader(doc, 'REGISTERED TEACHERS', yPos);

                validTeachers.forEach((teacher, index) => {
                    yPos = checkPageBreak(doc, yPos, 15);

                    doc.setFontSize(10);
                    doc.setFont('helvetica', 'bold');
                    doc.setTextColor(25, 25, 25);
                    doc.text(`${index + 1}. ${teacher.name}`, 30, yPos);
                    yPos += 7;

                    doc.setFont('helvetica', 'normal');
                    doc.setTextColor(70, 70, 70);

                    const details = [];
                    if (isValidValue(teacher.idNumber)) details.push(`ID: ${teacher.idNumber}`);
                    if (isValidValue(teacher.whatsapp)) details.push(`WhatsApp: ${teacher.whatsapp}`);

                    if (details.length > 0) {
                        doc.text(`   ${details.join(' | ')}`, 30, yPos);
                        yPos += 7;
                    }
                    yPos += 2;
                });
            }

            // Singers Section
            const validSingers = registration.singers?.filter(singer => isValidValue(singer)) || [];
            if (validSingers.length > 0) {
                yPos = checkPageBreak(doc, yPos);
                yPos = addSectionHeader(doc, 'SINGERS', yPos);

                validSingers.forEach((singer, index) => {
                    yPos = addField(doc, `${index + 1}`, singer, yPos, 30);
                });
            }

            // Instrument Players Section
            const validStudentPlayers = registration.studentInstrumentPlayers?.filter(player => isValidValue(player)) || [];
            const validTeacherPlayers = registration.teacherInstrumentPlayers?.filter(player => isValidValue(player)) || [];

            if (validStudentPlayers.length > 0 || validTeacherPlayers.length > 0) {
                yPos = checkPageBreak(doc, yPos);
                yPos = addSectionHeader(doc, 'INSTRUMENT PLAYERS', yPos);

                if (validStudentPlayers.length > 0) {
                    doc.setFontSize(12);
                    doc.setFont('helvetica', 'bold');
                    doc.setTextColor(50, 50, 50);
                    doc.text('Students:', 30, yPos);
                    yPos += 10;

                    validStudentPlayers.forEach((player, index) => {
                        yPos = addField(doc, `${index + 1}`, player, yPos, 35);
                    });
                    yPos += 5;
                }

                if (validTeacherPlayers.length > 0) {
                    doc.setFontSize(12);
                    doc.setFont('helvetica', 'bold');
                    doc.setTextColor(50, 50, 50);
                    doc.text('Teachers:', 30, yPos);
                    yPos += 10;

                    validTeacherPlayers.forEach((player, index) => {
                        yPos = addField(doc, `${index + 1}`, player, yPos, 35);
                    });
                }
            }

            // Coaching Teachers Section
            const validCoachingTeachers = registration.coachingTeachers?.filter(teacher => isValidValue(teacher)) || [];
            if (validCoachingTeachers.length > 0) {
                yPos = checkPageBreak(doc, yPos, 40);
                yPos = addSectionHeader(doc, 'COACHING TEACHERS', yPos);

                validCoachingTeachers.forEach((teacher, index) => {
                    yPos = checkPageBreak(doc, yPos, 15);

                    doc.setFontSize(10);
                    doc.setFont('helvetica', 'bold');
                    doc.setTextColor(25, 25, 25);
                    doc.text(`${index + 1}. ${teacher}`, 30, yPos);
                    yPos += 7;

                    doc.setFont('helvetica', 'normal');
                    doc.setTextColor(70, 70, 70);

                    const details = [];
                    const idNumber = registration.coachingTeachersidNumber?.[index];
                    const whatsapp = registration.coachingTeacherswhatsappNumber?.[index];

                    if (isValidValue(idNumber)) details.push(`ID: ${idNumber}`);
                    if (isValidValue(whatsapp)) details.push(`WhatsApp: ${whatsapp}`);

                    if (details.length > 0) {
                        doc.text(`   ${details.join(' | ')}`, 30, yPos);
                        yPos += 7;
                    }
                    yPos += 2;
                });
            }

            // In-Charge Teachers Section
            const validInChargeTeachers = registration.inChargeTeachers?.filter(teacher => isValidValue(teacher)) || [];
            if (validInChargeTeachers.length > 0) {
                yPos = checkPageBreak(doc, yPos, 40);
                yPos = addSectionHeader(doc, 'IN-CHARGE TEACHERS', yPos);

                validInChargeTeachers.forEach((teacher, index) => {
                    yPos = checkPageBreak(doc, yPos, 15);

                    doc.setFontSize(10);
                    doc.setFont('helvetica', 'bold');
                    doc.setTextColor(25, 25, 25);
                    doc.text(`${index + 1}. ${teacher}`, 30, yPos);
                    yPos += 7;

                    const idNumber = registration.inChargeTeachersidNumber?.[index];
                    if (isValidValue(idNumber)) {
                        doc.setFont('helvetica', 'normal');
                        doc.setTextColor(70, 70, 70);
                        doc.text(`   ID: ${idNumber}`, 30, yPos);
                        yPos += 7;
                    }
                    yPos += 2;
                });
            }

            // Save the PDF with a clean filename
            const filename = registration.schoolName
                .replace(/[^a-zA-Z0-9\s]/g, '')
                .replace(/\s+/g, '_')
                .toLowerCase();
            doc.save(`${filename}_registration_${new Date().getFullYear()}.pdf`);
        } catch (err) {
            console.error('Error generating PDF:', err);
            alert('Error generating PDF. Please try again.');
        } finally {
            setDownloading(null);
        }
    };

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
                <CardTitle>School Registration Documents</CardTitle>
            </CardHeader>
            <CardContent>
                {registrations.length === 0 ? (
                    <p className="text-muted-foreground text-center py-6">No registrations found.</p>
                ) : (
                    <div className="space-y-4">
                        {registrations.map((registration) => (
                            <div key={registration._id} className="flex justify-between items-center p-4 border rounded-md">
                                <div>
                                    <h3 className="font-medium">{registration.schoolName}</h3>
                                    <p className="text-sm text-muted-foreground">{registration.province}</p>
                                </div>
                                <Button
                                    onClick={() => generatePDF(registration)}
                                    disabled={downloading === registration._id}
                                    variant="outline"
                                    size="sm"
                                >
                                    {downloading === registration._id ? (
                                        <>
                                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                            Generating...
                                        </>
                                    ) : (
                                        <>
                                            <Download className="mr-2 h-4 w-4" />
                                            Download PDF
                                        </>
                                    )}
                                </Button>
                            </div>
                        ))}
                    </div>
                )}
            </CardContent>
        </Card>
    );
}

export default Documents;