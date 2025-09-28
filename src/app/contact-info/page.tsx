'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Button from '@/components/Button';
import { useForm } from '@/context/FormContext';

export default function ContactInfoPage() {
  const router = useRouter();
  const { formData: contextData, setFormData } = useForm();
 
  const [formData, setLocalFormData] = useState({
    mobile: contextData.contactInfo?.mobile || '',
    email: contextData.contactInfo?.email || '',
  });

  const handleNext = () => {
    console.log('Contact info:', formData);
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
 
        <aside className="bg-gray-100 p-4 rounded mb-6">
          <p className="text-sm text-gray-600">
            Previous data: {contextData.personalDetails?.firstName} {contextData.personalDetails?.surname}
          </p>
        </aside>

        <form className="space-y-6">
          <fieldset>
            <legend className="text-lg font-semibold mb-2 text-gray-600">Your Mobile Number</legend>
            <p className="text-sm text-gray-600 mb-3">For example: 07123456789</p>
            <input
              type="tel"
              value={formData.mobile}
              onChange={(e) => setLocalFormData({ ...formData, mobile: e.target.value })}
              placeholder="Enter Mobile Number"
              aria-label="Mobile number"
              className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500 text-gray-700"
            />
          </fieldset>

          <fieldset>
            <legend className="text-lg font-semibold mb-2 text-gray-600">Your Email Address</legend>
            <p className="text-sm text-gray-600 mb-3">For example: John@example.co.uk</p>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => setLocalFormData({ ...formData, email: e.target.value })}
              placeholder="Enter Email Address"
              aria-label="Email address"
              className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500 text-gray-700"
            />
          </fieldset>

          <Button onClick={handleNext}>
            Find My Agreements
          </Button>
        </form>
      </main>

      <Footer />
    </div>
  );
}