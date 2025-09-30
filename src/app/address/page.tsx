'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Button from '@/components/Button';
import PageHeader from '@/components/PageHeader';
import { useForm } from '@/context/FormContext';
import Input from '@/components/Input';
import { TrustBanner } from '@/components/TrustBanner';
import { validatePostcode, validateAddress, AddressErrors } from '@/utils/validation';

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
  const [errors, setErrors] = useState<AddressErrors>({});
 
  const normalizePostcode = (p: string) =>
    p.trim().toUpperCase().replace(/\s+/g, '').replace(/([A-Z0-9]{3})$/, ' $1');
 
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
  }, []);

  const handleSearch = () => {
    const postcodeError = validatePostcode(formData.postcode);

    if (postcodeError) {
      setErrors({ postcode: postcodeError });
      return;
    }

    setErrors({});
    setShowAddressFields(true);
  };

  const handleNext = () => {
    const validationErrors = validateAddress(
      formData.postcode,  
      formData.addressLine1,
      formData.townCity,
      formData.county
    );

    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const address = {
      postcode: formData.postcode,
      addressLine1: formData.addressLine1.trim(),
      addressLine2: formData.addressLine2.trim(),
      townCity: formData.townCity.trim(),
      county: formData.county.trim(),
    };

    setFormData({
      ...contextData,
      address,
    });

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

            <label htmlFor="postcode" className="sr-only">
              Postcode
            </label>
            <div className="flex gap-2">
              <div className='w-3/5'>

              <Input
                id="postcode" 
                type="text"
                value={formData.postcode}
                onChange={(value) =>
                  setLocalFormData({ ...formData, postcode: normalizePostcode(value) })
                }
                placeholder="Postcode"
                aria-invalid={!!errors.postcode} 
              />

              </div>
              <div className='w-2/5 flex align-items-center'>
              <Button
                type="button"
                onClick={handleSearch}
                variant="primary" 
                disabled={!formData.postcode}
                shape='pill'
                icon="search" 
              >
                Search
              </Button>
              </div>
            </div>
            {errors.postcode && (
              <p className="mt-2 text-sm text-red-600">{errors.postcode}</p>
            )}
          </fieldset>

          {showAddressFields && (
            <fieldset className="space-y-4">
              <label htmlFor="addressLine1" className="sr-only">
                Address Line 1
              </label>
              <Input
                id="addressLine1" 
                type="text"
                value={formData.addressLine1}
                onChange={(value) =>
                  setLocalFormData({ ...formData, addressLine1: value })
                }
                placeholder="Address Line 1" 
                aria-invalid={!!errors.addressLine1}
              />
              {errors.addressLine1 && (
                <p className="mt-2 text-sm text-red-600">{errors.addressLine1}</p>
              )}

              <label htmlFor="addressLine2" className="sr-only">
                Address Line 2 (optional)
              </label>
              <Input
                id="addressLine2" 
                type="text"
                value={formData.addressLine2}
                onChange={(value) =>
                  setLocalFormData({ ...formData, addressLine2: value })
                }
                placeholder="Address Line 2 (optional)" 
              />

              <label htmlFor="townCity" className="sr-only">
                Town/City
              </label>
              <Input
                id="townCity" 
                type="text"
                value={formData.townCity}
                onChange={(value) =>
                  setLocalFormData({ ...formData, townCity: value })
                }
                placeholder="Town/City" 
                aria-invalid={!!errors.townCity}
              />
              {errors.townCity && (
                <p className="mt-2 text-sm text-red-600">{errors.townCity}</p>
              )}

              <label htmlFor="county" className="sr-only">
                County
              </label>
              <Input
                id="county" 
                type="text"
                value={formData.county}
                onChange={(value) =>
                  setLocalFormData({ ...formData, county: value })
                }
                placeholder="County" 
                aria-invalid={!!errors.county}
              />
              {errors.county && (
                <p className="mt-2 text-sm text-red-600">{errors.county}</p>
              )}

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
