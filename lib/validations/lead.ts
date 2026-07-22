import type { LeadSubmissionPayload } from "@/types";

export interface ValidationResult {
  isValid: boolean;
  error?: string;
  sanitizedData?: LeadSubmissionPayload;
}

export function validateEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export function validateLeadSubmission(body: unknown): ValidationResult {
  if (!body || typeof body !== "object") {
    return { isValid: false, error: "Invalid request payload." };
  }

  const { name, email, company, message } = body as Record<string, unknown>;

  const cleanName = typeof name === "string" ? name.trim() : "";
  const cleanEmail = typeof email === "string" ? email.trim() : "";
  const cleanCompany = typeof company === "string" ? company.trim() : "";
  const cleanMessage = typeof message === "string" ? message.trim() : undefined;

  if (!cleanName) {
    return { isValid: false, error: "Full name is required." };
  }

  if (!cleanEmail) {
    return { isValid: false, error: "Work email address is required." };
  }

  if (!validateEmail(cleanEmail)) {
    return { isValid: false, error: "Please enter a valid email address." };
  }

  if (!cleanCompany) {
    return { isValid: false, error: "Company name is required." };
  }

  if (cleanName.length > 100) {
    return { isValid: false, error: "Name must be under 100 characters." };
  }

  if (cleanEmail.length > 254) {
    return { isValid: false, error: "Email address is too long." };
  }

  if (cleanCompany.length > 100) {
    return { isValid: false, error: "Company name must be under 100 characters." };
  }

  if (cleanMessage && cleanMessage.length > 1000) {
    return { isValid: false, error: "Message must be under 1000 characters." };
  }

  return {
    isValid: true,
    sanitizedData: {
      name: cleanName,
      email: cleanEmail,
      company: cleanCompany,
      message: cleanMessage || undefined,
    },
  };
}
