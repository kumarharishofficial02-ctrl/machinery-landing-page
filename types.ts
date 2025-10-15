// FIX: Import React to use React.ReactNode type.
import type React from 'react';

export interface FAQItem {
  question: string;
  answer: string;
}

export interface TestimonialItem {
  quote: string;
  name: string;
  city: string;
  image: string;
}

export interface Partner {
  name: string;
  logo: string;
}

export interface Industry {
  name: string;
  icon: React.ReactNode;
}

export interface Benefit {
    icon: React.ReactNode;
    title: string;
    description: string;
}

export interface Feature {
    title: string;
    value: string;
    description: string;
}