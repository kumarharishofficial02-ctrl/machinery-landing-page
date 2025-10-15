
import React from 'react';

interface HeroSectionProps {
  onApplyNowClick: () => void;
}

const HeroSection: React.FC<HeroSectionProps> = ({ onApplyNowClick }) => {
  const scrollToCalculator = () => {
    document.getElementById('emi-calculator')?.scrollIntoView({ behavior: 'smooth' });
  };
  
  return (
    <section className="relative flex h-screen items-center justify-center text-white bg-gradient-to-br from-brand-maroon-deep to-brand-maroon">
      <div className="absolute inset-0 bg-black/30"></div>
      <div className="relative z-10 mx-auto max-w-4xl text-center px-4">
        <h1 className="font-serif text-4xl font-bold md:text-6xl lg:text-7xl">
          Finance Your Business Machinery with India’s Trusted Loan Experts
        </h1>
        <p className="mt-6 text-lg md:text-xl text-gray-200">
          Quick approvals, low interest rates, and dedicated support for your business growth.
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <button 
            onClick={onApplyNowClick}
            className="w-full sm:w-auto rounded-md bg-brand-gold px-12 py-3.5 text-lg font-semibold text-brand-maroon-deep shadow-lg transition-transform duration-300 hover:scale-105 hover:bg-yellow-400 focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:ring-opacity-75">
            Apply Now
          </button>
          <button 
            onClick={scrollToCalculator}
            className="w-full sm:w-auto rounded-md border-2 border-brand-gold bg-transparent px-12 py-3.5 text-lg font-semibold text-white shadow-lg transition-all duration-300 hover:bg-brand-gold hover:text-brand-maroon-deep focus:outline-none focus:ring-2 focus:ring-brand-gold focus:ring-opacity-75">
            Calculate EMI
          </button>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 z-10 bg-black/20 p-4 backdrop-blur-sm">
        <div className="mx-auto max-w-7xl">
          <ul className="flex flex-wrap items-center justify-around gap-4 text-center text-sm md:text-base">
            <li className="font-semibold">RBI Partner Banks</li>
            <li className="hidden sm:block text-gray-400">|</li>
            <li className="font-semibold">₹500+ Crores Disbursed</li>
            <li className="hidden sm:block text-gray-400">|</li>
            <li className="font-semibold">10,000+ Businesses Served</li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
