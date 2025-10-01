'use client';
import { usePathname } from 'next/navigation';
import { SUBHEADER_CONSTANTS } from '@/constants/subheader';
import { UserIcon } from '@heroicons/react/24/outline';

export default function Subheader() {
  const pathname = usePathname();
  const text = SUBHEADER_CONSTANTS[pathname] || '';
  
  if (!text) return null;
  
  return (
    <section className="bg-white border-b border-gray-200 px-4 py-3">
      <div className="flex items-center gap-2 text-sm text-gray-600">
        <UserIcon className="w-5 h-5" />
        <span>{text}</span>
      </div>
    </section>
  );
}