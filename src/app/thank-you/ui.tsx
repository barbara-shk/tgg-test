import { ReactNode } from 'react';

interface SectionProps {
  children: ReactNode;
  className?: string;
}

export function Section({ children, className = '' }: SectionProps) {
  return <section className={`p-6 space-y-4 ${className}`}>{children}</section>;
}

export function Divider() {
  return <hr className="border-t-2 border-gray-200" />;
}

export function StarRating() {
  return (
    <div className="flex justify-center space-x-2">
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          className="text-3xl text-gray-400 hover:text-yellow-400 focus:outline-none"
        >
          ★
        </button>
      ))}
    </div>
  );
}
