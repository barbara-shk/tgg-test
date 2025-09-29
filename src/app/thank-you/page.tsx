'use client';

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { useForm } from '@/context/FormContext';

export default function ThankYouPage() {
  const { formData } = useForm();

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 p-6 max-w-md mx-auto flex items-center justify-center">
        <section className="text-center space-y-4">
          <h1 className="text-3xl font-bold text-green-600">
            Congratulations {formData.personalDetails.firstName}, your claim is
            now submitted.
          </h1>
        </section>
      </main>

      <Footer />
    </div>
  );
}
