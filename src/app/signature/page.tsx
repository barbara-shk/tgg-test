'use client';

import { useState } from 'react'; 
import Header from '@/components/Header';
import Footer from '@/components/Footer'; 
import { useForm } from '@/context/FormContext';
import Button from '@/components/Button';

export default function ContactInfoPage() { 
  const { formData: contextData } = useForm();
  
  const handleNext = () => {
    console.log('Saved info:', contextData); 
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header /> 
      <Button onClick={handleNext} className="mb-6">
        Reveal info
      </Button>
      <Footer />
    </div>
  );
}