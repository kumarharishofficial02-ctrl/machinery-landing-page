import React from 'react';
import { PARTNERS } from '../constants';

const TrustedPartners: React.FC = () => {
  return (
    <section className="py-16 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-center font-serif text-3xl font-bold text-brand-text">
          Our Trusted Partners
        </h2>
        <p className="mt-4 text-center text-lg text-gray-600">
          We work with India's leading financial institutions to bring you the best offers.
        </p>
        <div className="mt-12 grid grid-cols-2 gap-8 md:grid-cols-3 lg:grid-cols-6 items-center">
          {PARTNERS.map((partner) => (
            <div key={partner.name} className="flex justify-center">
              <img
                src={partner.logo}
                alt={partner.name}
                className="h-12 object-contain grayscale transition-all duration-300 hover:grayscale-0"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustedPartners;
