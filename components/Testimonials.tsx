
import React, { useState, useEffect } from 'react';
import { TESTIMONIALS } from '../constants';

interface TestimonialsProps {
  onCTAClick: () => void;
}

const Testimonials: React.FC<TestimonialsProps> = ({ onCTAClick }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % TESTIMONIALS.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-16 bg-brand-cream">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-center font-serif text-3xl font-bold text-brand-text">
          What Our Clients Say
        </h2>
        <div className="relative mt-12 h-80 overflow-hidden">
          {TESTIMONIALS.map((testimonial, index) => (
            <div
              key={index}
              className={`absolute inset-0 flex flex-col items-center justify-center p-8 transition-opacity duration-1000 ${index === currentIndex ? 'opacity-100' : 'opacity-0'}`}
            >
              <div className="rounded-lg bg-white p-8 text-center shadow-lg max-w-3xl">
                <p className="text-lg italic text-gray-700">"{testimonial.quote}"</p>
                <div className="mt-6 flex items-center justify-center">
                  <img src={testimonial.image} alt={testimonial.name} className="h-14 w-14 rounded-full" />
                  <div className="ml-4 text-left">
                    <p className="font-bold text-brand-maroon">{testimonial.name}</p>
                    <p className="text-sm text-gray-500">{testimonial.city}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-12 text-center">
          <button 
            onClick={onCTAClick}
            className="rounded-md bg-brand-maroon px-10 py-3 text-lg font-semibold text-white shadow-lg transition-transform duration-300 hover:scale-105 hover:bg-brand-maroon-deep">
            Start Your Application Today
          </button>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
