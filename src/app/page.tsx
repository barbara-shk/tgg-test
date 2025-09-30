'use client';

import Button from '@/components/Button';
import LendersFaqSection from '@/components/LendersFaqSection';
import TrustBanner from '@/components/TrustBanner';
import { useRouter } from 'next/navigation';

export default function LandingPage() {
  const router = useRouter();

  const handleStartClaim = () => {
    router.push('/address');
  };
  return (
    <div className="flex flex-col">
      <Button onClick={handleStartClaim} className="mb-6">
        Find My Agreements
      </Button>
      <LendersFaqSection className="mb-6" />
      <TrustBanner variant="extended" className="mb-6" />
    </div>
  );
}
