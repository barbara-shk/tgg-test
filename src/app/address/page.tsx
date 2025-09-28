'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Button from '@/components/Button';
import { useForm } from '@/context/FormContext';

export default function AddressPage() {
  const router = useRouter();
  const { formData: contextData, setFormData } = useForm();

  const [formData, setLocalFormData] = useState({
    postcode: contextData.address?.postcode || '',
    addressLine1: contextData.address?.addressLine1 || '',
    addressLine2: contextData.address?.addressLine2 || '',
    townCity: contextData.address?.townCity || '',
    county: contextData.address?.county || '',
  });

  const handleNext = () => { 
    const address = {
      postcode: formData.postcode,
      addressLine1: formData.addressLine1,
      addressLine2: formData.addressLine2,
      townCity: formData.townCity,
      county: formData.county,
    };

    setFormData({
      ...contextData,
      address: address
    });

    console.log('Saved address:', address);
    router.push('/personal-details'); 
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1 p-6">
        <h1 className="text-2xl font-bold mb-4">Your Current Address</h1>
        <p className="text-gray-600 mb-6">
          We need your current address to find your finance agreements
        </p>
 

        <form className="space-y-6">
          <fieldset>
            <legend className="text-lg font-semibold mb-2">Enter your postcode and tap 'Search':</legend>
            <div className="flex gap-2">
              <input
                type="text"
                value={formData.postcode}
                onChange={(e) => setLocalFormData({ ...formData, postcode: e.target.value.toUpperCase() })}
                placeholder="Postcode"
                className="flex-1 p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500 text-gray-700"
              />
              <Button variant="primary" className="px-6">
                Search
              </Button>
            </div>
          </fieldset>
   
        </form>
      </main>

      <Footer />
    </div>
  );
}