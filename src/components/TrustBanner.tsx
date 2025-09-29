import React from 'react';
import Image from 'next/image';

type TrustBannerVariant = 'no-line' | 'short' | 'extended';

interface TrustBannerProps {
  variant?: TrustBannerVariant;
  className?: string;
}

interface Feature {
  text?: string;
  highlight: string;
}

interface Content {
  trustpilot: {
    alt: string;
    rating: string;
    logo: string;
  };
  securessl: {
    logo: string;
    alt: string;
  };
  claim: {
    heading: string;
    amount: string;
    suffix: string;
  };
  features: Feature[];
}

const CONTENT: Content = {
  trustpilot: {
    alt: 'Trustpilot',
    rating: '4.6',
    logo: '/assets/trustpilot-dark.svg',
  },
  securessl: {
    logo: '/assets/secure-ssl-dark.svg',
    alt: 'Secure SSL',
  },
  claim: {
    heading: 'Average claim value:',
    amount: '£5,318.25*',
    suffix: 'per vehicle',
  },
  features: [
    { text: 'Check in under', highlight: '60 seconds' },
    { highlight: 'Free', text: 'agreement finder' },
    { highlight: '1 Million+', text: 'drivers signed up' },
  ],
};

export const TrustBanner: React.FC<TrustBannerProps> = ({
  variant = 'extended',
  className = '',
}) => {
  const renderNoLine = () => (
    <section className={`bg-white ${className}`}>
      <header className="flex items-center justify-center px-4 py-3">
        <Image
          src={CONTENT.trustpilot.logo}
          alt={CONTENT.trustpilot.alt}
          width={100}
          height={32}
        />
        <Image
          src={CONTENT.securessl.logo}
          alt={CONTENT.securessl.alt}
          width={75}
          height={22}
        />
      </header>

      <h2 className="text-center text-2xl font-bold pb-6">
        {CONTENT.claim.heading}{' '}
        <span className="whitespace-nowrap">{CONTENT.claim.amount}</span>{' '}
        {CONTENT.claim.suffix}
      </h2>
    </section>
  );

  const renderShort = () => (
    <section
      className={`bg-white border-t border-b border-gray-200 text-gray-900 ${className}`}
    >
      <header className="flex items-center justify-center px-4 py-3">
        <Image
          src={CONTENT.trustpilot.logo}
          alt={CONTENT.trustpilot.alt}
          width={100}
          height={32}
        />
        <Image
          src={CONTENT.securessl.logo}
          alt={CONTENT.securessl.alt}
          width={75}
          height={22}
        />
      </header>

      <h2 className="text-center text-2xl font-bold pb-6">
        {CONTENT.claim.heading}{' '}
        <span className="whitespace-nowrap">{CONTENT.claim.amount}</span>{' '}
        {CONTENT.claim.suffix}
      </h2>
    </section>
  );

  const renderExtended = () => (
    <section className={`bg-white border-t border-gray-200 ${className}`}>
      <header className="flex items-center justify-center px-4 py-3">
        <Image
          src={CONTENT.trustpilot.logo}
          alt={CONTENT.trustpilot.alt}
          width={100}
          height={32}
        />
        <Image
          src={CONTENT.securessl.logo}
          alt={CONTENT.securessl.alt}
          width={75}
          height={22}
        />
      </header>

      <article className="px-10 py-6 text-gray-900">
        <h2 className="text-center text-[24px] px-5 leading-tight font-bold mb-8 pb-8 border-b border-gray-200">
          {CONTENT.claim.heading}{' '}
          <span className="whitespace-nowrap">{CONTENT.claim.amount}</span>{' '}
          {CONTENT.claim.suffix}
        </h2>

        <ul className="space-y-5 max-w-md mx-auto text-[16px] ">
          {CONTENT.features.map((feature, index) => (
            <li key={index} className="flex items-start gap-4">
              <svg
                className="w-7 h-7 fill-[#00d9a0] flex-shrink-0 mt-0.5"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
              </svg>
              <span className="text-left text-lg leading-snug">
                {feature.text && `${feature.text} `}
                <strong>{feature.highlight}</strong>
                {!feature.text && ` ${feature.highlight}`}
              </span>
            </li>
          ))}
        </ul>
      </article>
    </section>
  );

  switch (variant) {
    case 'no-line':
      return renderNoLine();
    case 'short':
      return renderShort();
    case 'extended':
      return renderExtended();
    default:
      return renderExtended();
  }
};

export default TrustBanner;
