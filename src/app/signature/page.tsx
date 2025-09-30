'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation'; 
import Button from '@/components/Button';
import { useForm } from '@/context/FormContext';
import { TrustBanner } from '@/components/TrustBanner';
import PageHeader from '@/components/PageHeader';

export default function SignaturePage() {
  const router = useRouter();
  const { formData: contextData, setFormData } = useForm();

  const [signature, setSignature] = useState(contextData.signature || '');
  const handleSubmit = () => {
    setFormData({
      ...contextData,
      signature: signature,
    });

    console.log('Final form data:', { ...contextData, signature });
    router.push('/thank-you');
  };

  const resetSignature = () => {
    setSignature('');
  };

  return ( 
      <main className="flex-1max-w-md mx-auto bg-white">
              <PageHeader
                dense
                title={
                  <>
                    <span className='text-green-500'>Great News, {contextData.personalDetails.firstName && (contextData.personalDetails.firstName + ',')}</span> we've found <b>3</b> claims
                  </>
                }
                description="
                          We will use these details to cross reference any car finance agreements you’ve had."
 
              />
        <form className="space-y-6  p-6 ">
          <fieldset className="relative">
            <legend className="sr-only">Digital Signature</legend>
            <section className="border-2 border-dashed border-gray-300 p-6 rounded-lg bg-gray-50 min-h-[120px] flex items-end">
              <label className="w-full">
                <span className="sr-only">Your signature</span>
                <input
                  type="text"
                  value={signature}
                  onChange={(e) => setSignature(e.target.value)}
                  placeholder="Type your full name here"
                  className="w-full bg-transparent border-none outline-none text-lg border-b-2 border-dotted border-gray-400 pb-2"
                  style={{ fontFamily: 'cursive' }}
                />
                <span className="text-sm text-gray-500 mt-1 block">
                  Signature
                </span>
              </label>
            </section>

            <button
              type="button"
              onClick={resetSignature}
              className="absolute top-2 right-2 bg-gray-600 text-white px-3 py-1 rounded text-sm hover:bg-gray-700"
            >
              Reset signature
            </button>
          </fieldset>

          <Button onClick={handleSubmit} className="w-full">
            Submit Claim & Reveal
          </Button>

          <TrustBanner variant="short" className="mb-6" />
        </form>
      </main> 
  );
}
