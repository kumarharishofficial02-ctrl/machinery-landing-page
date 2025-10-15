
import React from 'react';
import { INDUSTRIES } from '../constants';

const IndustriesServed: React.FC = () => {
  return (
    <section className="py-16 bg-brand-cream">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-center font-serif text-3xl font-bold text-brand-text">
          Industries We Serve
        </h2>
        <p className="mt-4 text-center text-lg text-gray-600">
          Providing specialized financing solutions across a wide range of sectors.
        </p>
        <div className="mt-12 grid grid-cols-2 gap-8 md:grid-cols-3 lg:grid-cols-6">
          {INDUSTRIES.map((industry) => (
            <div key={industry.name} className="flex flex-col items-center justify-center rounded-lg bg-white p-6 text-center shadow-md transition-transform duration-300 hover:-translate-y-2">
              {industry.icon}
              <h3 className="mt-4 text-lg font-semibold text-brand-text">{industry.name}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default IndustriesServed;
