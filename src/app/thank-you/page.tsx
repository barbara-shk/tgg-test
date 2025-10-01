'use client';

import { useState } from 'react';
import PageHeader from '@/components/PageHeader';
import { useForm } from '@/context/FormContext';
import RegistrationNumber from '@/components/RegistrationNumber';
import Button from '@/components/Button';
import { Section, Divider, StarRating } from './ui';

const CLAIM_VALUE = '£15,954.75';
const AGREEMENTS_COUNT = 3;

export default function ThankYouPage() {
  const { formData } = useForm();
  const [registrationNumber, setRegistrationNumber] = useState('');

  const handleSearch = () => {
    console.log('Searching for:', registrationNumber);
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 ">
      <PageHeader
        dense
        icon={<img src="/assets/party-icon.png" alt="Thank you!" />}
        title={
          <>
            Congratulations {formData.personalDetails.firstName}, your claim is
            now submitted.
          </>
        }
        description={
          <>
            <span className="block text-base mb-3">
              Your potential claim value is
            </span>
            <span className="block text-4xl font-bold text-green-600">
              {CLAIM_VALUE}*
            </span>
          </>
        }
      />
      <Section>
        <select
          className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 appearance-none bg-white text-gray-900 font-medium focus:outline-none focus:ring-2 focus:ring-pink-500 cursor-pointer"
          defaultValue=""
        >
          <option value="" disabled>
            {AGREEMENTS_COUNT} Agreements Found
          </option>
          <option value="agreement1">Agreement 1</option>
          <option value="agreement2">Agreement 2</option>
          <option value="agreement3">Agreement 3</option>
        </select>
      </Section>

      <Section>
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
        <Button
          variant="secondary"
          icon="chevron"
          iconPosition="right"
          onClick={handleSearch}
        >
          Search
        </Button>
      </Section>

      <Divider />

      <Section>
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-2xl font-bold text-gray-900">Next steps</h2>
          <img
            src="/assets/courmacs-logo.png"
            alt="Courmacs Legal"
            className="h-12 w-auto"
          />
        </div>
        <p className="text-gray-700 leading-relaxed">
          Keep an eye out for an email in your inbox as we will shortly be
          sending you a copy of your legal documents. Don't forget to check your
          junk or spam folder. It has important information we need you to
          review as soon as possible!
        </p>
        <p className="text-sm text-gray-600 leading-relaxed">
          Watch this short video on what the next steps of your journey with
          Courmacs Legal are.
        </p>
        <div className="relative bg-[#4A148C] rounded-lg overflow-hidden aspect-video">
          <img
            src="/assets/video-placeholder.png"
            alt="Video thumbnail"
            className="w-full h-full object-cover"
          />
        </div>
      </Section>

      <Section>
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
      </Section>

      <Divider />

      <Section>
        <h2 className="text-2xl font-bold text-gray-900">
          How quick and easy was our website?
        </h2>
        <p className="text-gray-700">
          Leave us a review to help others find out how much they could
          potentially be owed.
        </p>
        <p className="text-center font-semibold text-gray-900">
          Select A Star To Leave A Review
        </p>
        <StarRating />
      </Section>

      <Divider />

      <Section>
        <h2 className="text-2xl font-bold text-gray-900">Speed Things Up!</h2>
        <p className="text-gray-700">
          Speed up your claim by uploading your driving licence (or passport).
        </p>
        <Button variant="upload" icon="image">
          Click to Upload
        </Button>
        <Button variant="disabled" disabled icon="chevron" iconPosition="right">
          Submit
        </Button>
        <div className="flex items-start gap-3 pt-2">
          <img
            src="/assets/checkmark-icon.svg"
            alt="Checkmark Icon"
            className="w-6 h-6 flex-shrink-0 mt-0.5"
          />
          <p className="text-gray-900">
            95% chance their car finance included lender commission.
          </p>
        </div>

        <div className="flex items-start gap-3">
          <img
            src="/assets/checkmark-icon.svg"
            alt="Checkmark Icon"
            className="w-6 h-6 flex-shrink-0 mt-0.5"
          />
          <p className="text-gray-900">
            The average claim value is £5,318.25 per vehicle.
          </p>
        </div>
      </Section>

      <Section>
        <h2 className="text-2xl font-bold text-gray-900">Legal Obligations</h2>
        <ul className="list-disc list-inside space-y-2">
          <li className="text-sm text-gray-600 mb-2">
            By submitting your details, you have entered a legal claims process.
            It is important to review the confirmation email for more
            information about what to expect and the next steps in this process.
          </li>
          <li className="text-sm text-gray-600">
            Your Claim Value: The average claim value is £5,318.25, with some
            clients receiving up to £10,446.46. However, please note that claim
            amounts depend on individual circumstances. The values mentioned are
            based on successful past claims.
          </li>
        </ul>
      </Section>
    </div>
  );
}
