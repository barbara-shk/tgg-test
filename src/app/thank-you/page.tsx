'use client';
 
import PageHeader from '@/components/PageHeader';
import { useForm } from '@/context/FormContext'; 
import RegistrationNumber from '@/components/RegistrationNumber';
import { useState } from 'react';
import Button from '@/components/Button';

export default function ThankYouPage() {
  const { formData } = useForm();
  const claimValue = '£15,954.75';
const [registrationNumber, setRegistrationNumber] = useState('');

  return (
    <div className="min-h-screen flex flex-col">
      <PageHeader
        dense
        icon={<span className="text-5xl">🎉</span>}
        title={
          <>
            Congratulations {formData.personalDetails.firstName}, your claim is now submitted.
          </>
        }
        description={
          <div>
            <p className="text-base mb-3">Your potential claim value is</p>
            <p className="text-4xl font-bold text-green-600">{claimValue}*</p>
          </div>
        }
      />
              <main className="p-6 space-y-6"> 
            <div className="bg-white rounded-lg border-2 border-gray-300">
              <select
                className="w-full px-4 py-3 rounded-lg appearance-none bg-white text-gray-900 font-medium focus:outline-none focus:ring-2 focus:ring-pink-500 cursor-pointer"
                defaultValue=""
              >
                <option value="" disabled>3 Agreements Found</option>
                <option value="agreement1">Agreement 1</option>
                <option value="agreement2">Agreement 2</option>
                <option value="agreement3">Agreement 3</option>
              </select>
            </div>
          <section className="bg-white rounded-lg space-y-3">
            <h2 className="text-xl font-bold text-gray-900">
              Feel like we've missed something?
            </h2>
            <p className="text-gray-700">
              Use the registration checker below to find other agreements you know you've had.
            </p>
            <RegistrationNumber
              value={registrationNumber}
              onChange={setRegistrationNumber}
            />
            <Button variant='grey' icon="chevron" iconPosition='right'>Search</Button>
          </section>
        </main> 
    </div>
  );
}
