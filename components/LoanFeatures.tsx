
import React from 'react';
import { LOAN_FEATURES } from '../constants';

const LoanFeatures: React.FC = () => {
  return (
    <section className="py-16 bg-brand-maroon text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-center font-serif text-3xl font-bold">
          Loan Features at a Glance
        </h2>
        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {LOAN_FEATURES.map((feature, index) => (
            <div key={index} className="rounded-lg border border-brand-maroon-deep bg-white/10 p-6 backdrop-blur-sm">
              <p className="text-sm font-semibold text-brand-gold">{feature.title}</p>
              <h3 className="mt-2 text-3xl font-bold">{feature.value}</h3>
              <p className="mt-4 text-gray-300">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LoanFeatures;
