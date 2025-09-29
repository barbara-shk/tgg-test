'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Button from '@/components/Button';
import { useForm } from '@/context/FormContext';
import Input from '@/components/Input';
import { TrustBanner } from '@/components/TrustBanner';

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="text-sm font-medium text-gray-700 mb-2 block">
        {label}
      </span>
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
      personalDetails: personalDetails,
    });

    console.log('Saved to context:', personalDetails);
    router.push('/contact-info');
  };

  return (
    <div className="min-h-screen flex flex-col">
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
              onChange={(event) =>
                setLocalFormData({ ...formData, title: event.target.value })
              }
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
            <Input
              type="text"
              value={formData.firstName}
              onChange={(value) =>
                setLocalFormData({ ...formData, firstName: value })
              }
              placeholder="Enter your first name"
            />
          </Field>

          <Field label="Surname">
            <Input
              type="text"
              value={formData.surname}
              onChange={(value) =>
                setLocalFormData({ ...formData, surname: value })
              }
              className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
              placeholder="Enter your surname"
            />
          </Field>

          <Field label="Date of Birth">
            <div className="grid grid-cols-3 gap-2">
              <Input
                type="text"
                placeholder="DD"
                value={formData.day}
                onChange={(value) =>
                  setLocalFormData({ ...formData, day: value })
                }
                maxLength={2}
              />
              <Input
                type="text"
                placeholder="MM"
                value={formData.month}
                onChange={(value) =>
                  setLocalFormData({ ...formData, month: value })
                }
                maxLength={2}
              />
              <Input
                type="text"
                placeholder="YYYY"
                value={formData.year}
                onChange={(value) =>
                  setLocalFormData({ ...formData, year: value })
                }
                maxLength={4}
              />
            </div>
          </Field>

          <Button onClick={handleNext}>Next &gt;</Button>

          <TrustBanner variant="short" className="mb-6" />
        </form>
      </main>
    </div>
  );
}
