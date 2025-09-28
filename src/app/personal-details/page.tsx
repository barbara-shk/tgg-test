'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Button from '@/components/Button';
import { useForm } from '@/context/FormContext';

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="text-sm font-medium text-gray-700 mb-2 block">{label}</span>
      {children}
    </label>
  );
}

export default function PersonalDetailsPage() {
  const router = useRouter();
  const { formData: contextData, setFormData } = useForm();

  const [formData, setLocalFormData] = useState({
    title: contextData.personalDetails?.title || '',
    firstName: contextData.personalDetails?.firstName || '',
    surname: contextData.personalDetails?.surname || '',
    day: contextData.personalDetails?.dateOfBirth?.day || '',
    month: contextData.personalDetails?.dateOfBirth?.month || '',
    year: contextData.personalDetails?.dateOfBirth?.year || '',
  });

  const handleNext = () => {
    const personalDetails = {
      title: formData.title,
      firstName: formData.firstName,
      surname: formData.surname,
      dateOfBirth: {
        day: formData.day,
        month: formData.month,
        year: formData.year,
      },
    };
 
    setFormData({
      ...contextData,
      personalDetails: personalDetails
    });

    console.log('Saved to context:', personalDetails);
    router.push('/contact-info');
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 p-6">
        <h1 className="text-2xl font-bold mb-4">Your Personal Details</h1>
        <p className="text-gray-600 mb-6">
          Your current personal details are essential to search for all finance
          agreements attached to your name.
        </p>

        <form className="space-y-6">
          <Field label="Title">
            <select
              value={formData.title}
              onChange={(e) => setLocalFormData({ ...formData, title: e.target.value })}
              className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
            >
              <option value="">Select Title</option>
              <option value="Mr">Mr</option>
              <option value="Mrs">Mrs</option>
              <option value="Miss">Miss</option>
              <option value="Ms">Ms</option>
              <option value="Dr">Dr</option>
            </select>
          </Field>

          <Field label="First Name">
            <input
              type="text"
              value={formData.firstName}
              onChange={(e) => setLocalFormData({ ...formData, firstName: e.target.value })}
              className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
              placeholder="Enter your first name"
            />
          </Field>

          <Field label="Surname">
            <input
              type="text"
              value={formData.surname}
              onChange={(e) => setLocalFormData({ ...formData, surname: e.target.value })}
              className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
              placeholder="Enter your surname"
            />
          </Field>

          <Field label="Date of Birth">
            <div className="grid grid-cols-3 gap-2">
              <input
                type="text"
                placeholder="DD"
                value={formData.day}
                onChange={(e) => setLocalFormData({ ...formData, day: e.target.value })}
                className="p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
                maxLength={2}
              />
              <input
                type="text"
                placeholder="MM"
                value={formData.month}
                onChange={(e) => setLocalFormData({ ...formData, month: e.target.value })}
                className="p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
                maxLength={2}
              />
              <input
                type="text"
                placeholder="YYYY"
                value={formData.year}
                onChange={(e) => setLocalFormData({ ...formData, year: e.target.value })}
                className="p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
                maxLength={4}
              />
            </div>
          </Field>

          <Button onClick={handleNext}>Next &gt;</Button>
        </form>
      </main>

      <Footer />
    </div>
  );
}