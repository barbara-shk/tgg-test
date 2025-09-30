'use client';

import Button from '@/components/Button';
import LendersFaqSection from '@/components/LendersFaqSection';
import PageHeader from '@/components/PageHeader';
import TrustBanner from '@/components/TrustBanner';
import { MagnifyingGlassIcon } from '@heroicons/react/24/outline';
import { useRouter } from 'next/navigation';

export default function LandingPage() {
  const router = useRouter();

  const handleStartClaim = () => {
    router.push('/address');
  };
  return (
    <div className="flex flex-col"> 
      <PageHeader 
        title={<>You could be owed up to <span className="whitespace-nowrap">£5,318.25*</span> per car finance agreement.</>}
        description="Check in under 60 seconds to see if you’re owed compensation. Use the free agreement finder to start your claim."
        action={{ label: 'Find My Agreements', onClick: handleStartClaim, icon: (
            <MagnifyingGlassIcon className="w-5 h-5" />
        ) }}
        badges={<TrustBanner variant='extended' />}
        stat={<>Average claim value: <strong>£5,318.25*</strong> per vehicle</>}
      /> 
      <LendersFaqSection className="mb-6" />
      <TrustBanner variant="extended" className="mb-6" />
    </div>
  );
} 