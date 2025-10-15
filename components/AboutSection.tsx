
import React from 'react';
import { LinkedInIcon } from './icons';

const AboutSection: React.FC = () => {
  return (
    <section className="py-16 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-2">
          <div>
            <h2 className="font-serif text-3xl font-bold text-brand-text">About VSD Finserv Pvt. Ltd.</h2>
            <p className="mt-4 text-lg text-gray-600">
              MyBankLoan.ai is a flagship brand of VSD Finserv, a trusted name in the financial services industry. With a mission to empower small and medium-sized enterprises, we have been at the forefront of providing accessible and affordable financing solutions across India.
            </p>
            <p className="mt-4 text-gray-600">
              Our team of experts leverages technology and a vast network of banking partners to simplify the loan process, ensuring our clients can focus on what they do best: growing their business. We believe in building lasting relationships based on trust, transparency, and a commitment to our clients' success.
            </p>
          </div>
          <div className="flex flex-col items-center rounded-lg bg-brand-cream p-8 text-center shadow-lg">
            <img 
              src="https://picsum.photos/seed/founder/150/150" 
              alt="Yagya Prakash Sharda" 
              className="h-36 w-36 rounded-full object-cover ring-4 ring-brand-gold"
            />
            <h3 className="mt-6 text-2xl font-bold text-brand-maroon">Yagya Prakash Sharda</h3>
            <p className="mt-1 text-gray-700">Director, VSD Finserv</p>
            <a 
              href="#" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="mt-4 text-brand-maroon-deep transition-colors hover:text-brand-gold"
              aria-label="Yagya Prakash Sharda LinkedIn Profile"
            >
              <LinkedInIcon className="h-8 w-8" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
