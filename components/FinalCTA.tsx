
import React from 'react';

interface FinalCTAProps {
  onApplyNowClick: () => void;
  onSpeakExpertClick: () => void;
}

const FinalCTA: React.FC<FinalCTAProps> = ({ onApplyNowClick, onSpeakExpertClick }) => {
  return (
    <section className="py-20 text-white bg-gradient-to-r from-brand-maroon to-brand-gold">
      <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
        <h2 className="font-serif text-4xl font-bold">
          Ready to Power Your Business Growth?
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-200">
          Take the next step towards securing your new machinery. Apply online or talk to one of our loan experts today.
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <button 
            onClick={onApplyNowClick}
            className="w-full sm:w-auto rounded-md bg-white px-12 py-3.5 text-lg font-semibold text-brand-maroon shadow-lg transition-transform duration-300 hover:scale-105">
            Apply Now
          </button>
          <button 
            onClick={onSpeakExpertClick}
            className="w-full sm:w-auto rounded-md border-2 border-white bg-transparent px-12 py-3.5 text-lg font-semibold text-white shadow-lg transition-all duration-300 hover:bg-white hover:text-brand-maroon">
            Speak with an Expert
          </button>
        </div>
      </div>
    </section>
  );
};

export default FinalCTA;
