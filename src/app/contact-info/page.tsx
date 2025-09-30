'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation'; 
import Button from '@/components/Button';
import { useForm } from '@/context/FormContext';
import Input from '@/components/Input';
import TrustBanner from '@/components/TrustBanner';
import PageHeader from '@/components/PageHeader';

export default function ContactInfoPage() {
  const router = useRouter();
  const { formData: contextData, setFormData } = useForm();

  const [formData, setLocalFormData] = useState({
    mobile: contextData.contactInfo?.mobile || '',
    email: contextData.contactInfo?.email || '',
  });

  const handleNext = () => {
    console.log('Contact info:', formData);
    router.push('/signature');
  };

  return (
    <main className="flex-1">
      <PageHeader
        dense
        title="Enter Mobile Number and Email Address"
        description="
                  We will use these details to cross reference any car finance agreements you’ve had."
        icon={
          <img
            src="/assets/personal-details-icon.svg"
            alt="Home"
            className="w-14 h-14 md:w-16 md:h-16 "
          />
        }
      />

      <form className="space-y-6 p-6">
        <fieldset>
          <legend className="text-lg font-semibold mb-2 text-gray-600">
            Your Mobile Number
          </legend>
          <p className="text-sm text-gray-600 mb-3">For example: 07123456789</p>
          <Input
            type="tel"
            value={formData.mobile}
            onChange={(value) =>
              setLocalFormData({ ...formData, mobile: value })
            }
            placeholder="Enter Mobile Number"
            aria-label="Mobile number"
          />
        </fieldset>

        <fieldset>
          <legend className="text-lg font-semibold mb-2 text-gray-600">
            Your Email Address
          </legend>
          <p className="text-sm text-gray-600 mb-3">
            For example: John@example.co.uk
          </p>
          <Input
            type="email"
            value={formData.email}
            onChange={(value) =>
              setLocalFormData({ ...formData, email: value })
            }
            placeholder="Enter Email Address"
            aria-label="Email address"
          />
        </fieldset>

        <Button onClick={handleNext}>Find My Agreements</Button>

        <TrustBanner variant="short" className="mb-6" />
      </form>
    </main>
  );
}
