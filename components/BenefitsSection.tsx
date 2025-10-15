
import React from 'react';
import { BENEFITS } from '../constants';
import { CpuChipIcon } from './icons';

interface BenefitsSectionProps {
    onCTAClick: () => void;
}

const BenefitsSection: React.FC<BenefitsSectionProps> = ({ onCTAClick }) => {
  return (
    <section className="py-16 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-center font-serif text-3xl font-bold text-brand-text">
          Why Choose MyBankLoan.ai?
        </h2>
        <p className="mt-4 text-center text-lg text-gray-600">
          Experience a seamless and rewarding loan process with our unparalleled benefits.
        </p>
        <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {BENEFITS.map((benefit, index) => (
            <div key={index} className="rounded-lg border border-gray-200 p-6 text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-brand-maroon/10 text-brand-maroon">
                    <CpuChipIcon className="h-6 w-6" />
                </div>
                <h3 className="mt-4 text-lg font-semibold text-brand-text">{benefit.title}</h3>
                <p className="mt-2 text-sm text-gray-600">{benefit.description}</p>
            </div>
          ))}
        </div>
        <div className="mt-12 text-center">
            <button 
                onClick={onCTAClick}
                className="rounded-md bg-brand-maroon px-10 py-3 text-lg font-semibold text-white shadow-lg transition-transform duration-300 hover:scale-105 hover:bg-brand-maroon-deep focus:outline-none focus:ring-2 focus:ring-brand-maroon focus:ring-opacity-75"
            >
                Get Free Consultation
            </button>
        </div>
      </div>
    </section>
  );
};

export default BenefitsSection;
