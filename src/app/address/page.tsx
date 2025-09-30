'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation'; 
import Button from '@/components/Button';
import PageHeader from '@/components/PageHeader';
import { useForm } from '@/context/FormContext';
import Input from '@/components/Input';
import { TrustBanner } from '@/components/TrustBanner';

export default function AddressPage() {
  const router = useRouter();
  const { formData: contextData, setFormData } = useForm();

  const [formData, setLocalFormData] = useState({
    postcode: '',
    addressLine1: '',
    addressLine2: '',
    townCity: '',
    county: '',
  });

  const [showAddressFields, setShowAddressFields] = useState(false);

  useEffect(() => {
    setLocalFormData({
      postcode: contextData.address?.postcode || '',
      addressLine1: contextData.address?.addressLine1 || '',
      addressLine2: contextData.address?.addressLine2 || '',
      townCity: contextData.address?.townCity || '',
      county: contextData.address?.county || '',
    });

    if (contextData.address?.postcode) {
      setShowAddressFields(true);
    }
  }, [contextData]);

  const handleSearch = () => {
    if (formData.postcode.trim()) {
      setShowAddressFields(true);
      console.log('Searching postcode:', formData.postcode);
    }
  };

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
      address,
    });

    console.log('Saved address:', address);
    router.push('/personal-details');
  };

  return (
    <main className="flex-1">
      <PageHeader
        dense
        className="mb-2"
        title="Your Current Address"
        description="We need your current address to find your finance agreements"
        icon={
          <img
            src="/assets/home-icon.svg"
            alt="Home"
            className="w-14 h-14 md:w-16 md:h-16"
          />
        }
      />

      <section className="px-4 md:px-6 pb-8">
        <form
          className="space-y-6"
          onSubmit={(e) => {
            e.preventDefault();
            showAddressFields ? handleNext() : handleSearch();
          }}
        >
          <fieldset>
            <legend className="mb-2 text-gray-600">
              Enter your postcode and tap &lsquo;Search&rsquo;:
            </legend>

            <div className="flex gap-2">
              <Input
                type="text"
                value={formData.postcode}
                onChange={(value) =>
                  setLocalFormData({ ...formData, postcode: value })
                }
                placeholder="Postcode"
              />
              <Button
                type="button"
                onClick={handleSearch}
                variant="primary"
                className="px-6"
              >
                Search
              </Button>
            </div>
          </fieldset>

          {showAddressFields && (
            <fieldset className="space-y-4">
              <Input
                type="text"
                value={formData.addressLine1}
                onChange={(value) =>
                  setLocalFormData({ ...formData, addressLine1: value })
                }
                placeholder="Address Line 1"
              />

              <Input
                type="text"
                value={formData.addressLine2}
                onChange={(value) =>
                  setLocalFormData({ ...formData, addressLine2: value })
                }
                placeholder="Address Line 2"
              />

              <Input
                type="text"
                value={formData.townCity}
                onChange={(value) =>
                  setLocalFormData({ ...formData, townCity: value })
                }
                placeholder="Town/City"
              />

              <Input
                type="text"
                value={formData.county}
                onChange={(value) =>
                  setLocalFormData({ ...formData, county: value })
                }
                placeholder="County"
              />

              <p className="text-sm text-gray-600">
                Please check the details above are correct before continuing.
              </p>

              <Button type="submit">Next &gt;</Button>
            </fieldset>
          )}
        </form>

        <TrustBanner variant="short" className="mt-8" />
      </section>
    </main>
  );
}
