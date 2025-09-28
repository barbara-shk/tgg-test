'use client';

import { useRouter } from 'next/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Button from '@/components/Button';

export default function PersonalDetailsPage() {
  const router = useRouter();

  const handleNext = () => {
    console.log('Navigate to contact info');
    router.push('/contact-info');
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1 p-6">
        <h1 className="text-2xl font-bold mb-4">Your Personal Details</h1>
        <p className="text-gray-600 mb-6">
          Your current personal details are essential to search for all finance agreements attached to your name.
        </p>

        <div className="mt-8">
          <Button onClick={handleNext}>
            Next &gt;
          </Button>
        </div>
      </main>

      <Footer />
    </div>
  );
}