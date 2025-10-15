
import React, { useState } from 'react';
import { FAQS } from '../constants';
import { ChevronDownIcon } from './icons';

interface FAQSectionProps {
    onCTAClick: () => void;
}

const FAQItem: React.FC<{ item: typeof FAQS[0]; isOpen: boolean; onClick: () => void }> = ({ item, isOpen, onClick }) => {
  return (
    <div className="border-b border-gray-200 py-4">
      <button onClick={onClick} className="flex w-full items-center justify-between text-left">
        <span className="text-lg font-semibold text-brand-text">{item.question}</span>
        <ChevronDownIcon className={`h-6 w-6 text-brand-maroon transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
      </button>
      <div className={`overflow-hidden transition-all duration-500 ${isOpen ? 'max-h-96 pt-4' : 'max-h-0'}`}>
        <p className="text-gray-600">{item.answer}</p>
      </div>
    </div>
  );
};

const FAQSection: React.FC<FAQSectionProps> = ({ onCTAClick }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const handleClick = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-16 bg-white">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-center font-serif text-3xl font-bold text-brand-text">
          Frequently Asked Questions
        </h2>
        <div className="mt-12">
          {FAQS.map((faq, index) => (
            <FAQItem
              key={index}
              item={faq}
              isOpen={openIndex === index}
              onClick={() => handleClick(index)}
            />
          ))}
        </div>
        <div className="mt-12 text-center">
            <button
                onClick={onCTAClick} 
                className="rounded-md bg-brand-maroon px-10 py-3 text-lg font-semibold text-white shadow-lg transition-transform duration-300 hover:scale-105 hover:bg-brand-maroon-deep">
                Talk to Our Expert
            </button>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
