export interface Student {
    name: string;
    whatsapp: string;
    grade: string;
    birthDate: string;
}

export interface Teacher {
    name: string;
    whatsapp: string;
    idNumber: string;
}

export interface FormData {
    schoolName: string;
    schoolPhone: string;
    principalPhone: string;
    emailAdress: string;
    micPhone: string;
    province: string;
    students: Student[];
    teachers: Teacher[];
    singers: string[];
    studentInstrumentPlayers: string[];
    teacherInstrumentPlayers: string[];
    coachingTeachers: string[];
    coachingTeacherswhatsappNumber: string[];
    coachingTeachersidNumber: string[];
    inChargeTeachers: string[];
    inChargeTeachersidNumber: string[];
    review: string;
}

export interface FormGroupProps {
    title: string;
    field: keyof FormData;
    count: number;
    formData: FormData;
    handleArrayChange: (field: keyof FormData, index: number, subField: string | null, value: string) => void;
    icon?: string;
}

export interface StepProps {
    formData: FormData;
    handleChange: (field: keyof FormData, value: string) => void;
    handleArrayChange: (field: string, index: number, subField: string | null, value: string) => void;
}