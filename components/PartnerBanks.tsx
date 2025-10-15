import React from 'react';
import { ALL_PARTNER_BANKS } from '../constants';

const PartnerBanks: React.FC = () => {
  return (
    <section className="py-16 bg-brand-cream">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-center font-serif text-3xl font-bold text-brand-text">
          Our Extensive Network of Partner Banks
        </h2>
        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {ALL_PARTNER_BANKS.map((partner) => (
            <div key={partner.name} className="flex h-full items-center justify-center rounded-lg border border-gray-200 bg-white p-4 text-center shadow-sm transition-shadow duration-300 hover:shadow-md">
              <p className="font-semibold text-brand-text text-sm">{partner.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PartnerBanks;
