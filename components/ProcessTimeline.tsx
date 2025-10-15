
import React from 'react';

const steps = [
  { number: '01', title: 'Application', description: 'Fill out our simple online form with your details.' },
  { number: '02', title: 'Verification', description: 'Our team verifies your documents and eligibility.' },
  { number: '03', title: 'Approval', description: 'Receive your loan sanction letter from our partner banks.' },
  { number: '04', title: 'Disbursement', description: 'Funds are transferred directly to your account.' },
  { number: '05', title: 'Support', description: 'Get ongoing support throughout your loan tenure.' },
];

const ProcessTimeline: React.FC = () => {
  return (
    <section className="py-16 bg-brand-cream">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-center font-serif text-3xl font-bold text-brand-text">
          Our Simple 5-Step Process
        </h2>
        <div className="mt-12">
          <div className="relative">
            <div className="absolute left-1/2 top-0 -ml-px h-full w-0.5 bg-brand-gold" aria-hidden="true"></div>
            <div className="relative flex flex-col gap-12">
              {steps.map((step, index) => (
                <div key={step.title} className={`relative flex items-center ${index % 2 === 0 ? 'justify-start' : 'justify-end'}`}>
                  <div className={`w-5/12 ${index % 2 === 0 ? 'text-right pr-8' : 'text-left pl-8'}`}>
                    <h3 className="text-2xl font-bold text-brand-maroon">{step.title}</h3>
                    <p className="mt-2 text-gray-600">{step.description}</p>
                  </div>
                  <div className="absolute left-1/2 -ml-6 flex h-12 w-12 items-center justify-center rounded-full bg-brand-maroon text-xl font-bold text-white ring-8 ring-brand-cream">
                    {step.number}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProcessTimeline;
