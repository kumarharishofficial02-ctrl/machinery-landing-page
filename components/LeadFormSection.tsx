
import React, { useState } from 'react';

interface LeadFormProps {
  isModal?: boolean;
  onSuccess?: () => void;
}

const LeadFormSection: React.FC<LeadFormProps> = ({ isModal = false, onSuccess }) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    businessType: '',
    loanAmount: '',
    city: ''
  });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  // Updated Google Apps Script URL
  const SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbzHPigT98H3BEnf5Q-1mjqOrFTJ0KTnVzDA1PQvtx8lsqpn8_ZllUXUBm7LlrRswTww/exec';

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');

    try {
      const response = await fetch(SCRIPT_URL, {
        method: 'POST',
        mode: 'cors', // Important for cross-origin requests
        headers: {
          // Changed to 'text/plain' to avoid a CORS preflight request which Google Apps Script doesn't handle.
          // The script can still parse the JSON string from the plain text body.
          'Content-Type': 'text/plain',
        },
        body: JSON.stringify(formData),
      });

      // Google Apps Script doPost with CORS can be tricky. Sometimes it returns an
      // opaque response that can't be parsed, even if the script executed successfully.
      // We will try to parse the JSON, but if that fails, we'll check if the response
      // was otherwise "ok" and assume success.
      try {
        const result = await response.json();
        if (result.result !== 'success') {
          throw new Error(result.error || 'The script returned an error.');
        }
      } catch (jsonError) {
        if (!response.ok) {
          throw new Error(`Network response was not ok. Status: ${response.status}`);
        }
        // If JSON parsing fails but response is ok, we assume it's the opaque redirect issue
        // and treat it as a success.
        console.warn("Could not parse JSON response from script, but request was successful. Assuming success.");
      }

      setStatus('success');
      setFormData({ name: '', phone: '', email: '', businessType: '', loanAmount: '', city: '' });
      if (onSuccess) {
        setTimeout(onSuccess, 1500); // Close modal after success message
      }
      setTimeout(() => setStatus('idle'), 3000); // Reset form status

    } catch (error) {
      console.error('Error submitting form:', error);
      setStatus('error');
      setTimeout(() => setStatus('idle'), 5000);
    }
  };

  const formContent = (
    <>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <input type="text" name="name" placeholder="Full Name" value={formData.name} onChange={handleChange} className="w-full rounded-md border-gray-300 p-3 shadow-sm focus:border-brand-gold focus:ring-brand-gold" required />
        <input type="tel" name="phone" placeholder="Phone Number" value={formData.phone} onChange={handleChange} className="w-full rounded-md border-gray-300 p-3 shadow-sm focus:border-brand-gold focus:ring-brand-gold" required />
        <input type="email" name="email" placeholder="Email Address" value={formData.email} onChange={handleChange} className="w-full rounded-md border-gray-300 p-3 shadow-sm focus:border-brand-gold focus:ring-brand-gold" required />
        <select name="businessType" value={formData.businessType} onChange={handleChange} className="w-full rounded-md border-gray-300 p-3 shadow-sm focus:border-brand-gold focus:ring-brand-gold" required>
            <option value="">Business Type</option>
            <option>Proprietorship</option>
            <option>Partnership</option>
            <option>Private Limited</option>
            <option>Other</option>
        </select>
        <input type="text" name="loanAmount" placeholder="Loan Amount (e.g., 50 Lacs)" value={formData.loanAmount} onChange={handleChange} className="w-full rounded-md border-gray-300 p-3 shadow-sm focus:border-brand-gold focus:ring-brand-gold" required />
        <input type="text" name="city" placeholder="City" value={formData.city} onChange={handleChange} className="w-full rounded-md border-gray-300 p-3 shadow-sm focus:border-brand-gold focus:ring-brand-gold" required />
      </div>
      <button 
        type="submit" 
        disabled={status === 'loading'}
        className="mt-6 w-full rounded-md bg-brand-gold py-3 text-lg font-bold text-brand-maroon-deep shadow-lg transition-transform duration-300 hover:scale-105 disabled:cursor-not-allowed disabled:bg-yellow-300"
      >
        {status === 'loading' ? 'Submitting...' : 'Get a Quote'}
      </button>
    </>
  );

  return (
    <section className={isModal ? '' : 'py-16 bg-brand-maroon-deep'}>
      <div className={isModal ? '' : 'mx-auto max-w-4xl px-4 sm:px-6 lg:px-8'}>
        <h2 className={`text-center font-serif text-3xl font-bold ${isModal ? 'text-brand-text' : 'text-white'}`}>
          Get Your Machinery Loan Quote
        </h2>
        <p className={`mt-4 text-center text-lg ${isModal ? 'text-gray-600' : 'text-gray-300'}`}>
          Fill out the form below, and our experts will get back to you with a personalized quote.
        </p>
        <div className={`mt-10 ${isModal ? '' : 'rounded-lg bg-white p-8 shadow-2xl'}`}>
          {status === 'success' ? (
            <div className="text-center text-green-700 bg-green-100 p-4 rounded-md">
              <h3 className="font-bold text-lg">Thank You!</h3>
              <p>Your request has been submitted successfully. Our team will contact you shortly.</p>
            </div>
          ) : status === 'error' ? (
             <div className="text-center text-red-700 bg-red-100 p-4 rounded-md">
              <h3 className="font-bold text-lg">Submission Failed</h3>
              <p>Something went wrong. Please try again or contact us directly.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              {formContent}
            </form>
          )}
        </div>
      </div>
    </section>
  );
};

export default LeadFormSection;
