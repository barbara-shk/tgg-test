'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Button from '@/components/Button';
import { useForm } from '@/context/FormContext';
import Input from '@/components/Input';
import TrustBanner from '@/components/TrustBanner';
import PageHeader from '@/components/PageHeader';
import { validateContactInfo, ContactErrors } from '@/utils/validation';
import { FieldLabel } from '@/components/Field';
export default function ContactInfoPage() {
  const router = useRouter();
  const { formData: contextData, setFormData } = useForm();

  const [formData, setLocalFormData] = useState({
    mobile: contextData.contactInfo?.mobile || '',
    email: contextData.contactInfo?.email || '',
  });

  const [errors, setErrors] = useState<ContactErrors>({});

  const handleNext = () => {
    const validationErrors = validateContactInfo(
      formData.mobile,
      formData.email
    );
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const contactInfo = {
      mobile: formData.mobile.trim(),
      email: formData.email.trim().toLowerCase(),
    };

    setFormData({ ...contextData, contactInfo });
    router.push('/signature');
  };

  return (
    <main className="flex-1">
      <PageHeader
        dense
        title="Enter Mobile Number and Email Address"
        description="We will use these details to cross reference any car finance agreements you've had."
        icon={
          <img
            src="/assets/personal-details-icon.svg"
            alt="Home"
            className="w-14 h-14 md:w-16 md:h-16"
          />
        }
      />

      <form
        className="space-y-6 p-6"
        onSubmit={(e) => {
          e.preventDefault();
          handleNext();
        }}
      >
        <fieldset>
          <FieldLabel required>Your Mobile Number</FieldLabel>
          <p className="text-sm text-gray-600 mb-3">For example: 07123456789</p>
          <Input
            id="mobile"
            type="tel"
            value={formData.mobile}
            onChange={(value) =>
              setLocalFormData({ ...formData, mobile: value })
            }
            placeholder="Enter Mobile Number"
            aria-label="Mobile number"
            aria-invalid={!!errors.mobile}
            required
          />
          {errors.mobile && (
            <p className="mt-2 text-sm text-red-600">{errors.mobile}</p>
          )}
        </fieldset>

        <fieldset>
          <FieldLabel required>Your Email Address</FieldLabel>

          <p className="text-sm text-gray-600 mb-3">
            For example: John@example.co.uk
          </p>
          <Input
            id="email"
            type="email"
            value={formData.email}
            onChange={(value) =>
              setLocalFormData({ ...formData, email: value })
            }
            placeholder="Enter Email Address"
            aria-label="Email address"
            aria-invalid={!!errors.email}
            required
          />
          {errors.email && (
            <p className="mt-2 text-sm text-red-600">{errors.email}</p>
          )}
        </fieldset>

        <Button type="submit" variant="primary">
          Find My Agreements
        </Button>

        <TrustBanner variant="short" className="mb-6" />
      </form>
    </main>
  );
}
