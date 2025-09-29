'use client';

import { createContext, useContext, useState, ReactNode } from 'react';
import { FormData } from '@/types';

const initialFormData: FormData = {
  personalDetails: {
    title: '',
    firstName: '',
    surname: '',
    dateOfBirth: { day: '', month: '', year: '' },
  },
  contactInfo: { mobile: '', email: '' },
  address: {
    postcode: '',
    addressLine1: '',
    addressLine2: '',
    townCity: '',
    county: '',
  },
  signature: '',
};

interface FormContextType {
  formData: FormData;
  setFormData: (data: FormData) => void;
}

const FormContext = createContext<FormContextType | undefined>(undefined);

export function FormProvider({ children }: { children: ReactNode }) {
  const [formData, setFormData] = useState(initialFormData);

  return (
    <FormContext.Provider value={{ formData, setFormData }}>
      {children}
    </FormContext.Provider>
  );
}

export function useForm() {
  const context = useContext(FormContext);
  if (!context) {
    throw new Error('useForm must be used within FormProvider');
  }
  return context;
}
