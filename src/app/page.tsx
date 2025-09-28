'use client';

import Button from '@/components/Button';
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import { useRouter } from 'next/navigation';

export default function LandingPage() {
  const router = useRouter();

  const handleStartClaim = () => {
    router.push('/personal-details');
  };
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      Page
      <Button onClick={handleStartClaim} className="mb-6">
        🔍 Find My Agreements
      </Button>
      <Footer />
    </div>
  );
}
