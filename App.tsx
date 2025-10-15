
import React, { useState } from 'react';
import HeroSection from './components/HeroSection';
import OfferBanner from './components/OfferBanner';
import IndustriesServed from './components/IndustriesServed';
import BenefitsSection from './components/BenefitsSection';
import LoanFeatures from './components/LoanFeatures';
import EligibleMachinery from './components/EligibleMachinery';
import AboutSection from './components/AboutSection';
import ProcessTimeline from './components/ProcessTimeline';
import EligibilityDocs from './components/EligibilityDocs';
import LeadFormSection from './components/LeadFormSection';
import Testimonials from './components/Testimonials';
import FAQSection from './components/FAQSection';
import PartnerBanks from './components/PartnerBanks';
import EMICalculator from './components/EMICalculator';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';
import Modal from './components/Modal';
import FloatingButtons from './components/FloatingButtons';

const App: React.FC = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);

    const openModal = () => setIsModalOpen(true);
    const closeModal = () => setIsModalOpen(false);

    return (
        <div className="bg-brand-cream font-sans text-brand-text antialiased">
            <HeroSection onApplyNowClick={openModal} />
            <OfferBanner />
            <IndustriesServed />
            <BenefitsSection onCTAClick={openModal} />
            <LoanFeatures />
            <EligibleMachinery />
            <AboutSection />
            <ProcessTimeline />
            <EligibilityDocs onCTAClick={openModal} />
            <LeadFormSection />
            <Testimonials onCTAClick={openModal} />
            <FAQSection onCTAClick={openModal}/>
            <PartnerBanks />
            <EMICalculator onCTAClick={openModal} />
            <FinalCTA onApplyNowClick={openModal} onSpeakExpertClick={openModal} />
            <Footer />
            <FloatingButtons />
            <Modal isOpen={isModalOpen} onClose={closeModal} />
        </div>
    );
};

export default App;