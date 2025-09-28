'use client';

import { useRouter } from 'next/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Button from '@/components/Button';
import { useForm } from '@/context/FormContext';

export default function ContactInfoPage() {
  const router = useRouter();
  const { formData } = useForm();

  const handleNext = () => {
    console.log('Current form data:', formData);
    router.push('/address');
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1 p-6">
        <h1 className="text-2xl font-bold mb-4">Enter Mobile Number and Email Address</h1>
        <p className="text-gray-600 mb-6">
          We will use these details to cross reference any car finance agreements you've had.
        </p>
 
        <div className="bg-gray-100 p-4 rounded mb-6">
          <p className="text-sm text-gray-600">Previous data: {formData.personalDetails?.firstName} {formData.personalDetails?.surname}</p>
        </div>

        <div className="mt-8">
          <Button onClick={handleNext}>
        Find My Agreements
          </Button>
        </div>
      </main>

      <Footer />
    </div>
  );
}