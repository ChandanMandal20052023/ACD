export interface Lead {
  id: string;
  name: string;
  email: string;
  company: string;
  message?: string;
  createdAt: string;
}

export interface LeadSubmissionPayload {
  name: string;
  email: string;
  company: string;
  message?: string;
}

export interface LeadApiResponse {
  success?: boolean;
  lead?: Lead;
  error?: string;
}

export interface NavLink {
  label: string;
  href: string;
}

export interface StatItem {
  value: string;
  label: string;
}

export interface EdgeFeatureItem {
  title: string;
  description: string;
  icon: string;
}

export interface DomainExpertiseItem {
  title: string;
  icon: string;
}

export interface CourseSegmentationItem {
  title: string;
  description: string;
  image: string;
}

export interface SkillAudienceItem {
  title: string;
  description: string;
  icon: string;
}

export interface CATFrameworkItem {
  title: string;
  description: string;
}

export interface HowWeDeliverStep {
  step: number;
  title: string;
  description: string;
  icon: string;
}

export type FAQCategory = "About the Course" | "About the Delivery" | "Miscellaneous";

export interface FAQItem {
  question: string;
  answer: string;
}

export interface TestimonialItem {
  company: string;
  quote: string;
}
