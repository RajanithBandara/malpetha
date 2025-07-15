import { FormData } from '@/components/register-components/types';

export const validateSchoolInfo = (formData: Pick<FormData, 'schoolName' | 'schoolPhone' | 'principalPhone' | 'micPhone' | 'province' | 'emailAdress'>) => {
  const errors: Record<string, string> = {};

  // School name validation
  if (!formData.schoolName?.trim()) {
    errors.schoolName = "School name is required";
  }

  // Phone number validation - basic pattern for Sri Lankan numbers
  const phoneRegex = /^(?:\+94|0)[1-9][0-9]{8}$/;

  if (!formData.schoolPhone?.trim()) {
    errors.schoolPhone = "School phone number is required";
  } else if (!phoneRegex.test(formData.schoolPhone)) {
    errors.schoolPhone = "Please enter a valid phone number";
  }

  if (!formData.principalPhone?.trim()) {
    errors.principalPhone = "Principal's phone number is required";
  } else if (!phoneRegex.test(formData.principalPhone)) {
    errors.principalPhone = "Please enter a valid phone number";
  }

  if (!formData.micPhone?.trim()) {
    errors.micPhone = "MIC phone number is required";
  } else if (!phoneRegex.test(formData.micPhone)) {
    errors.micPhone = "Please enter a valid phone number";
  }

  // Selection validation
  if (!formData.province) {
    errors.province = "Please select a province";
  }

  // Email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!formData.emailAdress?.trim()) {
    errors.emailAdress = "Email address is required";
  } else if (!emailRegex.test(formData.emailAdress)) {
    errors.emailAdress = "Please enter a valid email address";
  }

  return errors;
};

export const validateStudentTeacher = (entry: {name: string, whatsapp: string} | undefined) => {
  const errors: Record<string, string> = {};

  if (!entry) {
    return { name: "Entry is required", whatsapp: "Contact number is required" };
  }

  // Name validation
  if (!entry.name?.trim()) {
    errors.name = "Name is required";
  }

  // WhatsApp number validation
  const phoneRegex = /^(?:\+94|0)[1-9][0-9]{8}$/;
  if (entry.name?.trim() && !entry.whatsapp?.trim()) {
    errors.whatsapp = "WhatsApp number is required";
  } else if (entry.whatsapp?.trim() && !phoneRegex.test(entry.whatsapp)) {
    errors.whatsapp = "Please enter a valid phone number";
  }

  return errors;
};

export const validateParticipantName = (name: string | undefined) => {
  return !name?.trim() ? "Name is required" : "";
};