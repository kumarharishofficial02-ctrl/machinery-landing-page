
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-brand-maroon-deep text-gray-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <h3 className="text-xl font-bold text-white">MyBankLoan.ai</h3>
            <p className="mt-4 text-sm">A brand of VSD Finserv Private Limited, dedicated to empowering businesses through accessible financing.</p>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white">Contact Details</h3>
            <ul className="mt-4 space-y-2 text-sm">
              <li><strong>Phone:</strong> <a href="tel:+919978480401" className="hover:text-brand-gold">+91 9978480401</a></li>
              <li><strong>Email:</strong> <a href="mailto:yagya.sharda@mybankloan.ai" className="hover:text-brand-gold">yagya.sharda@mybankloan.ai</a></li>
              <li><strong>Address:</strong> 803 Suyojan Tower, C.G. Road, Navrangpura, Ahmedabad, Gujarat 380009</li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white">Quick Links</h3>
            <ul className="mt-4 space-y-2 text-sm">
              <li><a href="#emi-calculator" className="hover:text-brand-gold">EMI Calculator</a></li>
              <li><a href="#" className="hover:text-brand-gold">About Us</a></li>
              <li><a href="#" className="hover:text-brand-gold">Services</a></li>
              <li><a href="#" className="hover:text-brand-gold">Contact Us</a></li>
            </ul>
          </div>
          <div>
             <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3671.851759325917!2d72.55589631542036!3d23.02923182187063!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395e84f32354897f%3A0x46424564c1836526!2sSuyojan%20Towers!5e0!3m2!1sen!2sin!4v1663155705353!5m2!1sen!2sin"
                width="100%"
                height="200"
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="rounded-lg"
             ></iframe>
          </div>
        </div>
      </div>
      <div className="border-t border-gray-700 py-6">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center text-sm">
          <p>&copy; {new Date().getFullYear()} VSD Finserv Private Limited. All Rights Reserved.</p>
          <p className="mt-2">
            <a href="#" className="hover:text-brand-gold">Terms of Service</a> | <a href="#" className="hover:text-brand-gold">Privacy Policy</a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
