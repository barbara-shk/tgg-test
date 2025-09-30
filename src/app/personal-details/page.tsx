'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Button from '@/components/Button';
import { useForm } from '@/context/FormContext';
import Input from '@/components/Input';
import { TrustBanner } from '@/components/TrustBanner';
import PageHeader from '@/components/PageHeader';
import { validatePersonalDetails, PersonalDetailsErrors } from '@/utils/validation';

function Field({
  label,
  children,
  error,
}: {
  label: string;
  children: React.ReactNode;
  error?: string;
}) {
  return (
    <label className="block">
      <span className="text-sm font-medium text-gray-700 mb-2 block">
        {label}
      </span>
      {children}
      {error && (
        <p className="mt-2 text-sm text-red-600">{error}</p>
      )}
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

  const [errors, setErrors] = useState<PersonalDetailsErrors>({});

  const handleNext = () => {
    const validationErrors = validatePersonalDetails(
      formData.title,
      formData.firstName,
      formData.surname,
      formData.day,
      formData.month,
      formData.year
    );

    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const personalDetails = {
      title: formData.title,
      firstName: formData.firstName.trim(),
      surname: formData.surname.trim(),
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
 
    router.push('/contact-info');
  };

  return (
    <main className="flex-1">
      <PageHeader
        dense
        title="Your Personal Details"
        description="Your current personal details are essential to search for all finance agreements attached to your name."
      />
      <form className="space-y-6 p-6" onSubmit={(e) => { e.preventDefault(); handleNext(); }}>
        <Field label="Title" error={errors.title}>
          <select
            value={formData.title}
            onChange={(event) =>
              setLocalFormData({ ...formData, title: event.target.value })
            }
            className={`w-full p-3 border ${errors.title ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500`}
            aria-invalid={!!errors.title}
          >
            <option value="">Select Title</option>
            <option value="Mr">Mr</option>
            <option value="Mrs">Mrs</option>
            <option value="Miss">Miss</option>
            <option value="Ms">Ms</option>
            <option value="Dr">Dr</option>
          </select>
        </Field>

        <Field label="First Name" error={errors.firstName}>
          <Input
            id="firstName"
            type="text"
            value={formData.firstName}
            onChange={(value) =>
              setLocalFormData({ ...formData, firstName: value })
            }
            placeholder="Enter your first name"
            aria-invalid={!!errors.firstName}
          />
        </Field>

        <Field label="Surname" error={errors.surname}>
          <Input
            id="surname"
            type="text"
            value={formData.surname}
            onChange={(value) =>
              setLocalFormData({ ...formData, surname: value })
            }
            placeholder="Enter your surname"
            aria-invalid={!!errors.surname}
          />
        </Field>

        <Field label="Date of Birth" error={errors.dateOfBirth}>
          <div className="grid grid-cols-3 gap-2">
            <Input
              id="day"
              type="text"
              placeholder="DD"
              value={formData.day}
              onChange={(value) =>
                setLocalFormData({ ...formData, day: value })
              }
              maxLength={2}
              aria-label="Day"
              aria-invalid={!!errors.dateOfBirth}
            />
            <Input
              id="month"
              type="text"
              placeholder="MM"
              value={formData.month}
              onChange={(value) =>
                setLocalFormData({ ...formData, month: value })
              }
              maxLength={2}
              aria-label="Month"
              aria-invalid={!!errors.dateOfBirth}
            />
            <Input
              id="year"
              type="text"
              placeholder="YYYY"
              value={formData.year}
              onChange={(value) =>
                setLocalFormData({ ...formData, year: value })
              }
              maxLength={4}
              aria-label="Year"
              aria-invalid={!!errors.dateOfBirth}
            />
          </div>
        </Field>

        <Button type="submit">Next &gt;</Button>

        <TrustBanner variant="short" className="mb-6" />
      </form>
    </main>
  );
}