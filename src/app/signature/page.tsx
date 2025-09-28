'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Button from '@/components/Button';
import { useForm } from '@/context/FormContext';

export default function ContactInfoPage() { 
  const { formData: contextData } = useForm();
 
  const [formData, setLocalFormData] = useState({
    mobile: contextData.contactInfo?.mobile || '',
    email: contextData.contactInfo?.email || '',
  });

  const handleNext = () => {
    console.log('Saved info:', formData); 
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header /> 
      <Footer />
    </div>
  );
}