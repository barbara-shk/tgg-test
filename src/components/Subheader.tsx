'use client';

import { usePathname } from 'next/navigation';
import { SUBHEADER_CONSTANTS } from '@/constants/subheader';

export default function Subheader() {
  const pathname = usePathname();
  const text =
    SUBHEADER_CONSTANTS[pathname as keyof typeof SUBHEADER_CONSTANTS] || '';

  if (!text) return null;

  return (
    <section className="bg-white border-b border-gray-200 px-4 py-3">
      <div className="flex items-center gap-2 text-sm text-gray-600">
        <span className="text-gray-500">👤</span>
        <span>{text}</span>
      </div>
    </section>
  );
}
