'use client';

import PageHeader from '@/components/PageHeader';
import { useForm } from '@/context/FormContext';
import RegistrationNumber from '@/components/RegistrationNumber';
import { useState } from 'react';
import Button from '@/components/Button';
import { PlayIcon } from '@heroicons/react/24/solid';

export default function ThankYouPage() {
  const { formData } = useForm();
  const claimValue = '£15,954.75';
  const [registrationNumber, setRegistrationNumber] = useState('');

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <PageHeader
        dense
        icon={<span className="text-5xl">🎉</span>}
        title={
          <>
            Congratulations {formData.personalDetails.firstName}, your claim is
            now submitted.
          </>
        }
        description={
          <div>
            <p className="text-base mb-3">Your potential claim value is</p>
            <p className="text-4xl font-bold text-green-600">{claimValue}*</p>
          </div>
        }
      />
      <main className="p-6 space-y-6 max-w-2xl mx-auto w-full">
        <div className="bg-white rounded-lg border-2 border-gray-300">
          <select
            className="w-full px-4 py-3 rounded-lg appearance-none bg-white text-gray-900 font-medium focus:outline-none focus:ring-2 focus:ring-pink-500 cursor-pointer"
            defaultValue=""
          >
            <option value="" disabled>
              3 Agreements Found
            </option>
            <option value="agreement1">Agreement 1</option>
            <option value="agreement2">Agreement 2</option>
            <option value="agreement3">Agreement 3</option>
          </select>
        </div>

        <section className="bg-white rounded-lg p-6 space-y-3">
          <h2 className="text-xl font-bold text-gray-900">
            Feel like we've missed something?
          </h2>
          <p className="text-gray-700">
            Use the registration checker below to find other agreements you know
            you've had.
          </p>
          <p className="text-sm font-semibold text-gray-700">
            Enter Vehicle Registration Number
          </p>
          <RegistrationNumber
            value={registrationNumber}
            onChange={setRegistrationNumber}
          />
          <Button variant="secondary" icon="chevron" iconPosition="right">
            Search
          </Button>
        </section>
        <hr className="border-t-2 border-gray-200" />

        <section className="bg-white rounded-lg space-y-4">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-2xl font-bold text-gray-900">Next steps</h2>
            <img
              src="/assets/courmacs-logo.png"
              alt="Next Steps"
              className="w-15 h-full"
            />
          </div>
          
          <p className="text-gray-700 leading-relaxed">
            Keep an eye out for an email in your inbox as we will shortly be sending you a copy of your legal documents. Don't forget to check your junk or spam folder. It has important information we need you to review as soon as possible!
          </p>

          <p className="text-sm text-gray-600 leading-relaxed">
            Watch this short video on what the next steps of your journey with Courmacs Legal are.
          </p>
 
          <div className="relative bg-[#4A148C] rounded-lg overflow-hidden aspect-video">
            <img
              src="/assets/video-placeholder.png"
              alt="Video thumbnail"
              className="w-full h-full object-cover"
            /> 
          </div>
        </section>

        <section className="bg-white rounded-lg  space-y-4">
          <h2 className="text-2xl font-bold text-gray-900">
            Help Your Close Ones Claim!
          </h2>
          <p className="text-gray-700">
            Your friends and family may have financed a vehicle before 2021.
          </p>
          <Button 
            variant="secondary" 
            icon="whatsapp"
            className="bg-[#25D366] hover:bg-[#20BD5A] text-white"
          >
            Share on WhatsApp
          </Button>
        </section>
 
        <hr className="border-t-2 border-gray-200" />
      </main>
    </div>
  );
}