
import React, { useState, useEffect } from 'react';
import { ArrowUpIcon, PhoneIcon } from './icons';

const FloatingButtons: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  const toggleVisibility = () => {
    if (window.pageYOffset > 300) {
      setIsVisible(true);
    } else {
      setIsVisible(false);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  useEffect(() => {
    window.addEventListener('scroll', toggleVisibility);
    return () => {
      window.removeEventListener('scroll', toggleVisibility);
    };
  }, []);

  return (
    <>
      {/* WhatsApp Button */}
      <a
        href="https://wa.me/919978480401"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-green-500 text-white shadow-lg transition-transform hover:scale-110"
        aria-label="Chat on WhatsApp"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.38 1.25 4.81L2 22l5.44-1.42c1.38.74 2.95 1.18 4.6 1.18h.01c5.46 0 9.91-4.45 9.91-9.91s-4.45-9.91-9.91-9.91zM17.16 14.2c-.22-.11-.79-.39-1.03-.46-.24-.07-1.04-.5-1.19-.58-.15-.08-.3-.11-.44.11-.14.22-.5.58-.61.7-.11.12-.22.14-.41.04-.19-.1-.81-.29-1.54-.95-.57-.51-1.12-1.39-1.2-1.54s-.06-.22.05-.33c.1-.1.22-.26.33-.39.11-.13.15-.22.22-.38.07-.15.04-.28-.01-.39-.06-.11-.44-1.05-.6-1.44s-.31-.32-.44-.33h-.42c-.14 0-.36.04-.55.22-.19.18-.72.7-.72 1.71 0 1.01.74 1.98.84 2.12.1.14 1.47 2.25 3.55 3.14.5.22.9.36 1.21.46.5.17.96.14 1.32.09.4-.06 1.2-.49 1.37-.96.17-.47.17-.87.12-.96-.05-.09-.19-.14-.41-.25z"/>
        </svg>
      </a>

      {/* Call Button */}
      <a
        href="tel:+919978480401"
        className="fixed bottom-6 left-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-brand-maroon text-white shadow-lg transition-transform hover:scale-110 animate-pulse"
        aria-label="Call Us"
      >
        <PhoneIcon className="h-7 w-7" />
      </a>
      
      {/* Back to Top Button */}
      {isVisible && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-24 right-6 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-brand-text/50 text-white backdrop-blur-sm transition-all hover:bg-brand-text"
          aria-label="Go to top"
        >
          <ArrowUpIcon className="h-6 w-6" />
        </button>
      )}
    </>
  );
};

export default FloatingButtons;
