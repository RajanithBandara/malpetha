'use client';

import { useState, useEffect } from "react";
import { v4 as uuidv4 } from "uuid";
import axios from "axios";
import { toast, Toaster } from "sonner";
import { useRouter } from 'next/navigation';

// Import components
import SchoolInfoStep from "@/components/register-components/SchoolInfoStep";
import StudentsStep from "@/components/register-components/StudentStep";
import TeachersStep from "@/components/register-components/TeacherStep";
import SingersStep from "@/components/register-components/SingersStep";
import InstrumentsStep from "@/components/register-components/InstrumentStep";
import ReviewStep from "@/components/register-components/ReviewStep";
import ProgressBar from "@/components/register-components/ProgressBar";
import NavigationButtons from "@/components/register-components/NavButtons";

// Import types
import {FormData, Student, Teacher} from "@/components/register-components/types";
import ChatBot from "@/components/chatbot-components/ChatBot";

const initialFormData: FormData = {
    schoolName: '',
    schoolPhone: '',
    principalPhone: '',
    micPhone: '',
    province: '',
    emailAdress: '',
    students: Array(20).fill(null).map(() => ({name: '', whatsapp: '',grade: '', birthDate: ''})),
    teachers: Array(11).fill(null).map(() => ({name: '', whatsapp: '', idNumber: ''})),
    singers: Array(12).fill(''),
    studentInstrumentPlayers: Array(8).fill(''),
    teacherInstrumentPlayers: Array(8).fill(''),
    coachingTeachers: Array(3).fill(''),
    coachingTeachersidNumber: Array(3).fill(''),
    coachingTeacherswhatsappNumber: Array(3).fill(''),
    inChargeTeachers: Array(3).fill(''),
    inChargeTeachersidNumber: Array(3).fill(''),
    review: 'not approved'
};

// Utility function for input sanitization
const sanitizeInput = (input: string): string => {
    if (!input) return '';
    return input.replace(/</g, '&lt;').replace(/>/g, '&gt;');
};

// Phone number validation regex
const PHONE_REGEX = /^0\d{9}$/;
const EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

export default function RegisterPage() {
    const router = useRouter();
    const [sessionId, setSessionId] = useState<string>("");
    const [currentStep, setCurrentStep] = useState(1);
    const [isLoading, setIsLoading] = useState(true);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [formData, setFormData] = useState<FormData>(initialFormData);
    const [errors, setErrors] = useState<{[key: string]: string}>({});
    const [showValidationErrors, setShowValidationErrors] = useState(false);

    const totalSteps = 6;
    const MINIMUM_STUDENTS_REQUIRED = 10;
    const MINIMUM_TEACHERS_REQUIRED = 3;

    // Initialize session ID and load any saved data
    useEffect(() => {
        const storedSessionId = localStorage.getItem("formSessionId");

        if (storedSessionId) {
            setSessionId(storedSessionId);
            fetchSavedData(storedSessionId);
        } else {
            const newSessionId = uuidv4();
            localStorage.setItem("formSessionId", newSessionId);
            setSessionId(newSessionId);
            setIsLoading(false);
        }
    }, []);

    // Fetch saved form data from Redis
    const fetchSavedData = async (id: string) => {
        try {
            const response = await axios.get(`/api/form-data?sessionId=${id}`, {
                withCredentials: true
            });
            if (response.data?.formData) {
                setFormData(response.data.formData);
            }
        } catch (error) {
            console.error("Error loading saved form data:", error);
        } finally {
            setIsLoading(false);
        }
    };

    // Save current form data to Redis
    const saveFormState = async () => {
        try {
            await axios.post('/api/form-data', {
                sessionId,
                formData
            }, {
                withCredentials: true
            });
        } catch (error) {
            console.error("Error saving form data:", error);
        }
    };

    const handleChange = (field: keyof FormData, value: string) => {
        const sanitizedValue = sanitizeInput(value);
        setFormData(prev => ({ ...prev, [field]: sanitizedValue }));
        // Clear error for this field if it exists
        if (errors[field]) {
            setErrors(prev => {
                const newErrors = {...prev};
                delete newErrors[field];
                return newErrors;
            });
        }
    };

    const handleArrayChange = (field: string, index: number, subField: string | null, value: string) => {
        if (field in formData) {
            // Sanitize input
            const sanitizedValue = sanitizeInput(value);

            // Create a typed copy of the array
            const arrayField = [...formData[field as keyof FormData]];

            if (subField) {
                // Handle object arrays (students, teachers)
                if (field === 'students') {
                    const students = arrayField as Student[];
                    // Create or update the student object
                    const currentStudent = students[index] || { name: '', whatsapp: '', grade: '', birthDate: '' };
                    students[index] = {
                        ...currentStudent,
                        [subField]: sanitizedValue
                    };
                    setFormData(prev => ({ ...prev, students }));

                    // Clear student-related errors
                    if (errors['students']) {
                        setErrors(prev => {
                            const newErrors = {...prev};
                            delete newErrors['students'];
                            return newErrors;
                        });
                    }
                }
                else if (field === 'teachers') {
                    const teachers = arrayField as Teacher[];
                    // Create or update the teacher object
                    const currentTeacher = teachers[index] || { name: '', whatsapp: '', idNumber: '' };
                    teachers[index] = {
                        ...currentTeacher,
                        [subField]: sanitizedValue
                    };
                    setFormData(prev => ({ ...prev, teachers }));

                    // Clear teacher-related errors
                    if (errors['teachers']) {
                        setErrors(prev => {
                            const newErrors = {...prev};
                            delete newErrors['teachers'];
                            return newErrors;
                        });
                    }
                }
            } else {
                // Handle string arrays (singers, instrumentPlayers, etc.)
                arrayField[index] = sanitizedValue;
                setFormData(prev => ({ ...prev, [field]: arrayField }));

                // Clear field-related errors
                if (errors[field]) {
                    setErrors(prev => {
                        const newErrors = {...prev};
                        delete newErrors[field];
                        return newErrors;
                    });
                }
            }
        }
    };

    const validateCurrentStep = (): boolean => {
        const newErrors: {[key: string]: string} = {};

        switch (currentStep) {
            case 1: // School Info validation
                if (!formData.schoolName.trim()) newErrors.schoolName = "School name is required";
                if (!formData.schoolPhone.trim()) newErrors.schoolPhone = "School phone is required";
                if (!PHONE_REGEX.test(formData.schoolPhone)) {
                    newErrors.schoolPhone = "Phone number must be 10 digits and start with 0";
                }
                if (!formData.principalPhone.trim()) newErrors.principalPhone = "Principal's phone is required";
                if (!PHONE_REGEX.test(formData.principalPhone)) {
                    newErrors.principalPhone = "Phone number must be 10 digits and start with 0";
                }
                if (!formData.micPhone.trim()) newErrors.micPhone = "Mic phone is required";
                if (!PHONE_REGEX.test(formData.micPhone)) {
                    newErrors.micPhone = "Phone number must be 10 digits and start with 0";
                }
                if (!formData.province.trim()) newErrors.province = "Province is required";
                if (!formData.emailAdress.trim()) {
                    newErrors.emailAdress = "Email address is required";
                } else if (!EMAIL_REGEX.test(formData.emailAdress)) {
                    newErrors.emailAdress = "Please enter a valid email address";
                }
                break;

            case 2: // Students validation
                const validStudents = formData.students.filter(student =>
                    student && student.name && student.name.trim() !== ''
                );
                if (validStudents.length < MINIMUM_STUDENTS_REQUIRED) {
                    newErrors.students = `At least ${MINIMUM_STUDENTS_REQUIRED} students are required`;
                }

                // Check each student's data
                formData.students.forEach((student) => {
                    if (student && student.name && student.name.trim() !== '') {
                        // Validate grade
                        if (student.grade) {
                            const grade = parseInt(student.grade);
                            if (isNaN(grade) || grade < 10 || grade > 13) {
                                newErrors.students = "Student grade must be between 10 and 13";
                            }
                        }

                        if (student.whatsapp && !PHONE_REGEX.test(student.whatsapp)) {
                            newErrors.students = "Student WhatsApp numbers must be 10 digits and start with 0";
                        }
                    }
                });
                break;

            case 3: // Teachers validation
                const validTeachers = formData.teachers.filter(teacher =>
                    teacher && teacher.name && teacher.name.trim() !== ''
                );
                if (validTeachers.length < MINIMUM_TEACHERS_REQUIRED) {
                    newErrors.teachers = `At least ${MINIMUM_TEACHERS_REQUIRED} teacher is required`;
                }

                // Check each teacher's data
                formData.teachers.forEach((teacher) => {
                    if (teacher && teacher.name && teacher.name.trim() !== '') {
                        if (teacher.whatsapp && !PHONE_REGEX.test(teacher.whatsapp)) {
                            newErrors.teachers = "Teacher WhatsApp numbers must be 10 digits and start with 0";
                        }
                    }
                });
                break;

            case 4: // Singers validation
                const validSingers = formData.singers.filter(singer => singer && singer.trim() !== '');
                if (validSingers.length < 8) {
                    newErrors.singers = "At least 8 singers are required";
                }
                break;

            case 5: // Instruments validation
                const validStudentPlayers = formData.studentInstrumentPlayers.filter(player =>
                    player && player.trim() !== ''
                );
                const validTeacherPlayers = formData.teacherInstrumentPlayers.filter(player =>
                    player && player.trim() !== ''
                );
                if ((validStudentPlayers.length + validTeacherPlayers.length) < 2) {
                    newErrors.instrumentPlayers = "At least two instrument players (students or teachers) are required";
                }

                // Validate coaching teachers phone numbers
                formData.coachingTeacherswhatsappNumber.forEach((number) => {
                    if (number && number.trim() !== '' && !PHONE_REGEX.test(number)) {
                        newErrors.coachingTeacherswhatsappNumber = "Coaching teacher WhatsApp numbers must be 10 digits and start with 0";
                    }
                });
                break;

            default:
                break;
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const validateFullForm = (): boolean => {
        const newErrors: {[key: string]: string} = {};

        // School info validation
        if (!formData.schoolName.trim()) newErrors.schoolName = "School name is required";
        if (!formData.schoolPhone.trim()) newErrors.schoolPhone = "School phone is required";
        if (!PHONE_REGEX.test(formData.schoolPhone)) {
            newErrors.schoolPhone = "Phone number must be 10 digits and start with 0";
        }
        if (!formData.principalPhone.trim()) newErrors.principalPhone = "Principal's phone is required";
        if (!PHONE_REGEX.test(formData.principalPhone)) {
            newErrors.principalPhone = "Phone number must be 10 digits and start with 0";
        }
        if (!formData.micPhone.trim()) newErrors.micPhone = "Mic phone is required";
        if (!PHONE_REGEX.test(formData.micPhone)) {
            newErrors.micPhone = "Phone number must be 10 digits and start with 0";
        }
        if (!formData.province.trim()) newErrors.province = "Province is required";
        if (!formData.emailAdress.trim()) {
            newErrors.emailAdress = "Email address is required";
        } else if (!EMAIL_REGEX.test(formData.emailAdress)) {
            newErrors.emailAdress = "Please enter a valid email address";
        }

        // Students validation
        const validStudents = formData.students.filter(student =>
            student && student.name && student.name.trim() !== ''
        );
        if (validStudents.length < MINIMUM_STUDENTS_REQUIRED) {
            newErrors.students = `At least ${MINIMUM_STUDENTS_REQUIRED} students are required`;
        }

        // Teachers validation
        const validTeachers = formData.teachers.filter(teacher =>
            teacher && teacher.name && teacher.name.trim() !== ''
        );
        if (validTeachers.length < MINIMUM_TEACHERS_REQUIRED) {
            newErrors.teachers = `At least ${MINIMUM_TEACHERS_REQUIRED} teacher is required`;
        }

        // Singers validation
        const validSingers = formData.singers.filter(singer => singer && singer.trim() !== '');
        if (validSingers.length === 0) {
            newErrors.singers = "At least one singer is required";
        }

        // Instruments validation
        const validStudentPlayers = formData.studentInstrumentPlayers.filter(player =>
            player && player.trim() !== ''
        );
        const validTeacherPlayers = formData.teacherInstrumentPlayers.filter(player =>
            player && player.trim() !== ''
        );
        if (validStudentPlayers.length === 0 && validTeacherPlayers.length === 0) {
            newErrors.instrumentPlayers = "At least one instrument player (student or teacher) is required";
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handlePrevious = () => {
        if (currentStep > 1) {
            setShowValidationErrors(false);
            setCurrentStep(currentStep - 1);
        }
    };

    const handleNext = async () => {
        if (currentStep < totalSteps) {
            // Validate the current step
            if (!validateCurrentStep()) {
                setShowValidationErrors(true);

                // Show toast with specific error information
                toast.error(
                    <div>
                        <p className="font-bold">Please fix the following issues:</p>
                        <ul className="list-disc pl-4 mt-1">
                            {Object.values(errors).map((error, index) => (
                                <li key={index}>{error}</li>
                            ))}
                        </ul>
                    </div>
                );

                // Scroll to the first error field
                const firstErrorField = document.querySelector('[aria-invalid="true"]');
                if (firstErrorField) {
                    firstErrorField.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }

                return;
            }

            // Reset validation display when successfully moving forward
            setShowValidationErrors(false);

            // Save current form data to Redis before proceeding
            await saveFormState();
            setCurrentStep(currentStep + 1);
            toast.success("Progress saved. Moving to next step.");
        }
    };

    const handleSubmit = async () => {
        // Validate entire form before submission
        if (!validateFullForm()) {
            setShowValidationErrors(true);
            toast.error(
                <div>
                    <p className="font-bold">Please fix these issues before submitting:</p>
                    <ul className="list-disc pl-4 mt-1">
                        {Object.values(errors).map((error, index) => (
                            <li key={index}>{error}</li>
                        ))}
                    </ul>
                </div>
            );

            // Navigate to the first step with errors
            const stepWithError = getFirstStepWithError();
            if (stepWithError !== currentStep) {
                setCurrentStep(stepWithError);
                toast.info(`Navigated to step ${stepWithError} to fix errors.`);
            }

            return;
        }

        setIsSubmitting(true);
        try {
            // Send form data to final submission API
            await axios.post('/api/submit-form', {
                sessionId,
                formData
            }, {
                withCredentials: true
            });

            // Clear Redis data after successful submission
            await axios.delete(`/api/form-data?sessionId=${sessionId}`, {
                withCredentials: true
            });
            localStorage.removeItem("formSessionId");

            toast.success("Registration submitted successfully!");

            // Use router for safer navigation
            router.push('/registration-success');
        } catch (error) {
            console.error("Error submitting form:", error);
            toast.error("There was an error submitting your registration. Please try again.");
        } finally {
            setIsSubmitting(false);
        }
    };

    // Helper function to determine which step has the first error
    const getFirstStepWithError = (): number => {
        // School info validation (Step 1)
        if (errors.schoolName || errors.schoolPhone || errors.principalPhone ||
            errors.micPhone || errors.province || errors.emailAdress) {
            return 1;
        }

        // Students validation (Step 2)
        if (errors.students) {
            return 2;
        }

        // Teachers validation (Step 3)
        if (errors.teachers) {
            return 3;
        }

        // Singers validation (Step 4)
        if (errors.singers) {
            return 4;
        }

        // Instruments validation (Step 5)
        if (errors.instrumentPlayers || errors.coachingTeacherswhatsappNumber) {
            return 5;
        }

        return currentStep;
    };

    const renderStep = () => {
        // Pass common props including errors and validation state
        const commonProps = {
            formData,
            handleChange,
            handleArrayChange,
            errors,
            showValidationErrors
        };

        switch (currentStep) {
            case 1:
                return <SchoolInfoStep {...commonProps} />;
            case 2:
                return <StudentsStep
                    {...commonProps}
                />;
            case 3:
                return <TeachersStep
                    {...commonProps}
                />;
            case 4:
                return <SingersStep {...commonProps} />;
            case 5:
                return <InstrumentsStep {...commonProps} />;
            case 6:
                return <ReviewStep {...commonProps} />;
            default:
                return null;
        }
    };

    if (isLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-black"></div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-b from-white to-gray-100 py-10 px-4">
            <Toaster position="top-center" richColors />
            <div className="max-w-4xl mx-auto">
                <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
                    <div className="p-8">
                        <h1 className="text-3xl font-bold text-center mb-8 text-gray-800">School Participation Registration</h1>

                        <ProgressBar currentStep={currentStep} totalSteps={totalSteps} />

                        {/* Display step-specific validation summary if needed */}
                        {showValidationErrors && Object.keys(errors).length > 0 && (
                            <div className="mb-6 p-4 border border-red-300 bg-red-50 rounded-md">
                                <h3 className="text-red-700 font-bold mb-2">Please fix these errors:</h3>
                                <ul className="list-disc pl-5 text-red-700">
                                    {Object.values(errors).map((error, index) => (
                                        <li key={index}>{error}</li>
                                    ))}
                                </ul>
                            </div>
                        )}

                        {renderStep()}

                        <NavigationButtons
                            currentStep={currentStep}
                            totalSteps={totalSteps}
                            isSubmitting={isSubmitting}
                            onPrevious={handlePrevious}
                            onNext={handleNext}
                            onSubmit={handleSubmit}
                        />
                    </div>
                </div>
            </div>
            <ChatBot/>
        </div>
    );
}