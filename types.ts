import type { ElementType } from 'react';

export type Language = 'en' | 'hi';
export type Theme = 'light' | 'dark';

export interface LocalizedString {
  en: string;
  hi: string;
}

export interface ContentSection {
  title: LocalizedString;
  content: LocalizedString;
}

export interface MedicalItem {
  id: string;
  name: LocalizedString;
  sections: ContentSection[];
  summary: LocalizedString;
  reference: string;
  bodyParts?: string[];
  icon?: ElementType;
  category?: LocalizedString;
  // Additions for Prevention page
  impact?: 'high' | 'significant' | 'supporting';
  startToday?: LocalizedString;
  reducesRiskFor?: LocalizedString[];
}

export interface Testimonial {
  id: number;
  name: LocalizedString;
  text: LocalizedString;
  rating: number;
  avatar: string;
  reviewerMeta?: LocalizedString;
  timestamp?: LocalizedString;
}

export interface StatItem {
  value: string;
  label: LocalizedString;
}

export interface NavLinkItem {
  path: string;
  label: LocalizedString;
}

// New type for links within the mega menu
export interface MegaMenuLink extends NavLinkItem {
  description: LocalizedString;
  icon: ElementType;
}

// New type for the main navigation structure
export interface NavItem {
  path: string;
  label: LocalizedString;
  childrenPaths?: string[]; // To highlight the parent link
  megaMenuColumns?: {
    title: LocalizedString;
    links: MegaMenuLink[];
  }[];
}


export interface TreatmentDetail {
  howItWorks: LocalizedString;
  bestFor: LocalizedString;
  experience: LocalizedString;
}

export interface TreatmentItem {
  id: string;
  name: LocalizedString;
  description: TreatmentDetail;
  // Fix: Use ElementType from react to fix "Cannot find namespace 'React'" error.
  icon: ElementType;
}

export interface InvestigationDetail {
  what: LocalizedString;
  why: LocalizedString;
  how: LocalizedString;
  reassurance?: LocalizedString;
}

export interface InvestigationItem {
  id: string;
  name: LocalizedString;
  description: InvestigationDetail;
  icon: ElementType;
}


export interface FAQItem {
  question: LocalizedString;
  answer: LocalizedString;
}

export interface FactItem extends FAQItem {
  id: string;
  reference: string;
  icon: ElementType;
  harmfulness?: 'low' | 'medium' | 'high';
  takeaway?: LocalizedString;
  impact?: 'prevention' | 'discovery' | 'hope';
}

export interface ScreeningGuideline {
  id: string;
  cancerName: LocalizedString;
  description: LocalizedString;
  forWhom: LocalizedString;
  method: LocalizedString;
  frequency: LocalizedString;
  reference: string;
  icon: ElementType;
}