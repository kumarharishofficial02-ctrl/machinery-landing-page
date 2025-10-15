
import React from 'react';

const eligibility = ['Business vintage of 3+ years', 'Minimum annual turnover of ₹1 Crore', 'Positive cash flow for the last 2 years', 'Good credit score (700+)', 'Registered as Pvt. Ltd., Partnership, or Proprietorship'];
const documents = ['PAN Card of the company and promoters', 'Address proof of the business', 'Last 2 years ITR and financials', 'Last 12 months bank statements', 'Machinery quotation from a supplier'];

interface EligibilityDocsProps {
    onCTAClick: () => void;
}

const EligibilityDocs: React.FC<EligibilityDocsProps> = ({ onCTAClick }) => {
  return (
    <section className="py-16 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-center font-serif text-3xl font-bold text-brand-text">
          Eligibility & Documents Required
        </h2>
        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
          <div className="rounded-lg bg-brand-cream p-8">
            <h3 className="text-2xl font-bold text-brand-maroon">Eligibility Criteria</h3>
            <ul className="mt-6 list-inside list-disc space-y-2 text-gray-700">
              {eligibility.map((item, index) => <li key={index}>{item}</li>)}
            </ul>
          </div>
          <div className="rounded-lg bg-brand-cream p-8">
            <h3 className="text-2xl font-bold text-brand-maroon">Required Documents</h3>
            <ul className="mt-6 list-inside list-disc space-y-2 text-gray-700">
              {documents.map((item, index) => <li key={index}>{item}</li>)}
            </ul>
          </div>
        </div>
        <div className="mt-12 text-center">
          <button 
            onClick={onCTAClick}
            className="rounded-md bg-brand-gold px-10 py-3 text-lg font-semibold text-brand-maroon-deep shadow-lg transition-transform duration-300 hover:scale-105 hover:bg-yellow-400 focus:outline-none focus:ring-2 focus:ring-yellow-400">
            Get Personalized Checklist
          </button>
        </div>
      </div>
    </section>
  );
};

export default EligibilityDocs;
