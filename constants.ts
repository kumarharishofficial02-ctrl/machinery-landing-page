import React from 'react';
import type { FAQItem, TestimonialItem, Partner, Industry, Benefit, Feature } from './types';
import { BriefcaseIcon, WrenchScrewdriverIcon, BuildingOffice2Icon, CpuChipIcon, CubeIcon, TruckIcon } from './components/icons';

export const PARTNERS: Partner[] = [
    { name: 'HDFC Bank', logo: 'https://picsum.photos/seed/hdfc/150/50' },
    { name: 'ICICI Bank', logo: 'https://picsum.photos/seed/icici/150/50' },
    { name: 'Axis Bank', logo: 'https://picsum.photos/seed/axis/150/50' },
    { name: 'Kotak Mahindra Bank', logo: 'https://picsum.photos/seed/kotak/150/50' },
    { name: 'Bajaj Finserv', logo: 'https://picsum.photos/seed/bajaj/150/50' },
    { name: 'Tata Capital', logo: 'https://picsum.photos/seed/tata/150/50' },
];

export const ALL_PARTNER_BANKS: Partner[] = [
    ...PARTNERS,
    { name: 'SBI', logo: 'https://picsum.photos/seed/sbi/150/50' },
    { name: 'PNB', logo: 'https://picsum.photos/seed/pnb/150/50' },
    { name: 'Canara Bank', logo: 'https://picsum.photos/seed/canara/150/50' },
    { name: 'Union Bank', logo: 'https://picsum.photos/seed/union/150/50' },
    { name: 'Bank of Baroda', logo: 'https://picsum.photos/seed/bob/150/50' },
    { name: 'IndusInd Bank', logo: 'https://picsum.photos/seed/indusind/150/50' },
    { name: 'Yes Bank', logo: 'https://picsum.photos/seed/yes/150/50' },
    { name: 'IDFC First Bank', logo: 'https://picsum.photos/seed/idfc/150/50' },
    { name: 'Federal Bank', logo: 'https://picsum.photos/seed/federal/150/50' },
    { name: 'RBL Bank', logo: 'https://picsum.photos/seed/rbl/150/50' },
    { name: 'Fullerton India', logo: 'https://picsum.photos/seed/fullerton/150/50' },
    { name: 'L&T Finance', logo: 'https://picsum.photos/seed/lnt/150/50' },
    { name: 'Mahindra Finance', logo: 'https://picsum.photos/seed/mahindra/150/50' },
    { name: 'Sundaram Finance', logo: 'https://picsum.photos/seed/sundaram/150/50' },
];


export const INDUSTRIES: Industry[] = [
    // FIX: Replaced JSX with React.createElement to be valid in a .ts file. This resolves multiple TS errors.
    { name: 'Manufacturing', icon: React.createElement(WrenchScrewdriverIcon, { className: "h-12 w-12 text-brand-maroon" }) },
    { name: 'Construction', icon: React.createElement(BuildingOffice2Icon, { className: "h-12 w-12 text-brand-maroon" }) },
    { name: 'Agriculture', icon: React.createElement(TruckIcon, { className: "h-12 w-12 text-brand-maroon" }) },
    { name: 'Textile', icon: React.createElement(BriefcaseIcon, { className: "h-12 w-12 text-brand-maroon" }) },
    { name: 'Printing', icon: React.createElement(CubeIcon, { className: "h-12 w-12 text-brand-maroon" }) },
    { name: 'IT & Services', icon: React.createElement(CpuChipIcon, { className: "h-12 w-12 text-brand-maroon" }) },
];

export const BENEFITS: Benefit[] = [
    // FIX: Replaced JSX with React.createElement to be valid in a .ts file. This resolves multiple TS errors.
    { icon: React.createElement(CpuChipIcon), title: "Quick Approval", description: "Get your loan sanctioned in record time." },
    { icon: React.createElement(CpuChipIcon), title: "Low Interest Rates", description: "Competitive rates to keep your costs down." },
    { icon: React.createElement(CpuChipIcon), title: "Minimal Paperwork", description: "Hassle-free documentation process." },
    { icon: React.createElement(CpuChipIcon), title: "Flexible Tenure", description: "Choose a repayment schedule that fits you." },
    { icon: React.createElement(CpuChipIcon), title: "High Loan Amount", description: "Finance up to 100% of machinery cost." },
    { icon: React.createElement(CpuChipIcon), title: "Pan-India Service", description: "We serve businesses across the country." },
    { icon: React.createElement(CpuChipIcon), title: "Dedicated Support", description: "Expert guidance at every step of the way." },
    { icon: React.createElement(CpuChipIcon), title: "No Hidden Charges", description: "Transparent terms and conditions." },
    { icon: React.createElement(CpuChipIcon), title: "SME Focused", description: "Solutions tailored for small & medium enterprises." },
    { icon: React.createElement(CpuChipIcon), title: "Online Process", description: "Apply and track your application from anywhere." },
    { icon: React.createElement(CpuChipIcon), title: "Pre-approved Offers", description: "Check your eligibility for special offers." },
    { icon: React.createElement(CpuChipIcon), title: "Customized Solutions", description: "Loan structures designed for your needs." },
];

export const LOAN_FEATURES: Feature[] = [
    { title: "Loan Amount", value: "Up to ₹5 Crores", description: "Get significant funding to purchase high-value machinery." },
    { title: "Interest Rate", value: "Starting from 8.5% p.a.", description: "Benefit from some of the most competitive rates in the market." },
    { title: "Loan Tenure", value: "Up to 7 Years", description: "Enjoy flexible repayment options tailored to your cash flow." },
    { title: "Processing Fee", value: "As low as 1%", description: "Minimal fees to ensure you get the maximum loan amount." },
    { title: "Collateral", value: "Not Always Required", description: "Options for both secured and unsecured machinery loans." },
    { title: "Disbursal Time", value: "Within 48 Hours*", description: "Fast fund transfer post-approval to not delay your purchase." },
];

export const TESTIMONIALS: TestimonialItem[] = [
    { quote: "The process was incredibly smooth and fast. MyBankLoan.ai helped us secure financing for our new CNC machine within a week!", name: "Rajesh Kumar", city: "Mumbai", image: "https://picsum.photos/seed/person1/100/100" },
    { quote: "Exceptional service and guidance. Their team understood our needs and provided a tailored solution. Highly recommended.", name: "Priya Sharma", city: "Bengaluru", image: "https://picsum.photos/seed/person2/100/100" },
    { quote: "We've grown our production capacity by 50% thanks to the timely equipment financing from VSD Finserv. Thank you!", name: "Ankit Patel", city: "Ahmedabad", image: "https://picsum.photos/seed/person3/100/100" },
];

export const FAQS: FAQItem[] = [
    { question: "What is a machinery loan?", answer: "A machinery loan is a type of business loan that helps you purchase new or refurbished equipment and machinery for your business operations." },
    { question: "Who is eligible for a machinery loan?", answer: "Any registered business, including sole proprietorships, partnerships, and private limited companies with a good credit history and stable income, is eligible." },
    { question: "What is the maximum loan amount I can get?", answer: "You can get a loan of up to ₹5 Crores, depending on your business profile, creditworthiness, and the cost of the machinery." },
    { question: "What is the typical tenure for these loans?", answer: "The repayment tenure for machinery loans typically ranges from 12 months to 7 years." },
    { question: "Is collateral required for a machinery loan?", answer: "Not always. We offer both secured and unsecured machinery loans. For larger amounts, the machinery itself may serve as collateral." },
    { question: "How quickly can I get the loan disbursed?", answer: "Post-approval and document verification, the loan amount is typically disbursed within 48 hours." },
    { question: "What documents are required to apply?", answer: "Basic documents include KYC of the business and promoters, bank statements, ITR filings, and a quotation for the machinery to be purchased." },
];