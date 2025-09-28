'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Button from '@/components/Button';

export default function PersonalDetailsPage() {
  const router = useRouter();

  const [formData, setFormData] = useState({
    title: '',
    firstName: '',
    surname: '',
    day: '',
    month: '',
    year: '',
  });

  const handleNext = () => {
    const personalDetails = {
      title: formData.title,
      firstName: formData.firstName,
      surname: formData.surname,
      dateOfBirth: {
        day: formData.day,
        month: formData.month,
        year: formData.year,
      },
    };

    router.push('/contact-info');
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 p-6">
        <h1 className="text-2xl font-bold mb-4">Your Personal Details</h1>
        <p className="text-gray-600 mb-6">
          Your current personal details are essential to search for all finance
          agreements attached to your name.
        </p>

        <div className="space-y-4">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Title
          </label>
          <select
            value={formData.title}
            onChange={(e) =>
              setFormData({ ...formData, title: e.target.value })
            }
            className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
          >
            <option value="">Select Title</option>
            <option value="Mr">Mr</option>
            <option value="Mrs">Mrs</option>
            <option value="Miss">Miss</option>
            <option value="Ms">Ms</option>
            <option value="Dr">Dr</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Date of Birth
          </label>
          <div className="grid grid-cols-3 gap-2">
            <input
              type="text"
              placeholder="DD"
              value={formData.day}
              onChange={(e) =>
                setFormData({ ...formData, day: e.target.value })
              }
              className="p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
              maxLength={2}
            />
            <input
              type="text"
              placeholder="MM"
              value={formData.month}
              onChange={(e) =>
                setFormData({ ...formData, month: e.target.value })
              }
              className="p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
              maxLength={2}
            />
            <input
              type="text"
              placeholder="YYYY"
              value={formData.year}
              onChange={(e) =>
                setFormData({ ...formData, year: e.target.value })
              }
              className="p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
              maxLength={4}
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            First Name
          </label>
          <input
            type="text"
            value={formData.firstName}
            onChange={(e) =>
              setFormData({ ...formData, firstName: e.target.value })
            }
            className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
            placeholder="Enter your first name"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Surname
          </label>
          <input
            type="text"
            value={formData.surname}
            onChange={(e) =>
              setFormData({ ...formData, surname: e.target.value })
            }
            className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
            placeholder="Enter your surname"
          />
        </div>
        <div className="mt-8">
          <Button onClick={handleNext}>Next &gt;</Button>
        </div>
      </main>

      <Footer />
    </div>
  );
}
