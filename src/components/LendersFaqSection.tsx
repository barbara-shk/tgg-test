'use client';

import React, { useState } from 'react';
import Button from './Button';
import { MagnifyingGlassIcon, XMarkIcon } from '@heroicons/react/24/outline';

type Props = {
  className?: string;
  onFindAgreements?: () => void;
};

export const LendersFaqSection: React.FC<Props> = ({
  className = '',
  onFindAgreements,
}) => {
  const content = {
    lenders: {
      description:
        'We will locate all of your vehicle finance agreements with all these 73 lenders.',
      viewButton: 'View Lenders',
      moreButton: 'See More About PCP',
    },
    faq: {
      title: 'Frequently Asked Questions',
      buttonText: 'Find My Agreements',
      questions: [
        {
          question: 'How do I determine if I qualify for compensation?',
          answer:
            "If you've had a finance agreement like PCP or HP before 2021, you may be eligible for compensation due to mis-selling. Check your eligibility by filling out our online form.",
        },
        {
          question: 'What criteria must I meet to make a claim?',
          answer:
            'Your lender must have failed to disclose the commission details on your agreement(s). If your finance details were inadequately explained or you faced higher interest rates due to commissions, you could be eligible for £1,000s. Check our free online form to see if you meet the criteria.',
        },
        {
          question: 'Does the type of agreement matter (PCP vs. HP)?',
          answer:
            "Don't worry if you had an HP loan instead of a PCP agreement – we accept claims for various vehicle finance agreements. Start your claim today with our online form.",
        },
      ],
    },
  };

  const [showFaq, setShowFaq] = useState(false);
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const openFaq = () => setShowFaq(true);
  const closeFaq = () => {
    setShowFaq(false);
    setOpenIndex(null);
  };

  const toggle = (i: number) => setOpenIndex((prev) => (prev === i ? null : i));

  return (
    <section className={className}>
      <article className="bg-black text-white px-4 md:px-6 py-8 md:py-10">
        <p className="text-center mb-5 md:mb-6 text-base leading-relaxed max-w-2xl mx-auto">
          {content.lenders.description}
        </p>

        <div className="space-y-3 max-w-md mx-auto">
          <button className="w-full bg-white text-black font-semibold py-4 px-6 rounded-lg hover:bg-gray-100 active:translate-y-px transition">
            {content.lenders.viewButton}
          </button>

          <button
            onClick={openFaq}
            className="w-full bg-gray-700 text-white font-semibold py-4 px-6 rounded-lg hover:bg-gray-600 transition"
          >
            {content.lenders.moreButton}
          </button>
        </div>
      </article>

      {showFaq ? (
        <article className="bg-white px-4 md:px-6 py-8">
          <header className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900">
              {content.faq.title}
            </h2>

            <button onClick={closeFaq} aria-label="Close FAQ">
              <XMarkIcon className="w-6 h-6 text-gray-600" />
            </button>
          </header>

          {!content.faq.questions?.length ? (
            <p className="text-sm text-gray-600">No questions right now.</p>
          ) : (
            <ul className="divide-y divide-gray-200 mb-6">
              {content.faq.questions.map((item, i) => {
                const isOpen = openIndex === i;
                return (
                  <li key={i}>
                    <button
                      onClick={() => toggle(i)}
                      className="w-full flex items-start justify-between gap-4 text-left py-4"
                      aria-expanded={isOpen}
                    >
                      <span className="text-gray-900 text-base leading-relaxed flex-1">
                        {item.question}
                      </span>

                      <span
                        className="text-gray-900 text-xl font-light select-none"
                        aria-hidden
                      >
                        {isOpen ? '−' : '+'}
                      </span>
                    </button>

                    {isOpen && (
                      <div className="pb-4 pr-8">
                        <p className="text-gray-700 text-sm leading-relaxed">
                          {item.answer}
                        </p>
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          )}

          <Button onClick={onFindAgreements}>
            <MagnifyingGlassIcon className="w-5 h-5" />
            {content.faq.buttonText}
          </Button>
        </article>
      ) : null}
    </section>
  );
};

export default LendersFaqSection;
