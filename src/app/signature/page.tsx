'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Button from '@/components/Button';
import { useForm } from '@/context/FormContext';
import { TrustBanner } from '@/components/TrustBanner';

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
    <div className="min-h-screen flex flex-col">
      <main className="flex-1 p-6 max-w-md mx-auto bg-white">
        <form className="space-y-6">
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
    </div>
  );
}
