"use client";

import { useState, type FormEvent } from "react";
import Button from "@/components/ui/Button";
import { validateEmail } from "@/lib/validations/lead";
import type { LeadSubmissionPayload, LeadApiResponse } from "@/types";

type Status = "idle" | "submitting" | "success" | "error";

interface FieldErrors {
  name?: string;
  email?: string;
  company?: string;
}

export default function LeadForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});

  function validateForm(payload: LeadSubmissionPayload): boolean {
    const errors: FieldErrors = {};

    if (!payload.name.trim()) {
      errors.name = "Full name is required";
    }

    if (!payload.email.trim()) {
      errors.email = "Work email is required";
    } else if (!validateEmail(payload.email)) {
      errors.email = "Please enter a valid email address";
    }

    if (!payload.company.trim()) {
      errors.company = "Company name is required";
    }

    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage("");

    const form = event.currentTarget;
    const payload: LeadSubmissionPayload = {
      name: (form.elements.namedItem("name") as HTMLInputElement).value,
      email: (form.elements.namedItem("email") as HTMLInputElement).value,
      company: (form.elements.namedItem("company") as HTMLInputElement).value,
      message: (form.elements.namedItem("message") as HTMLTextAreaElement).value,
    };

    if (!validateForm(payload)) {
      return;
    }

    setStatus("submitting");

    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data: LeadApiResponse = await res.json().catch(() => ({}));

      if (!res.ok || !data.success) {
        throw new Error(data.error ?? "Something went wrong. Please try again.");
      }

      setStatus("success");
      setFieldErrors({});
      form.reset();
    } catch (err) {
      setStatus("error");
      setErrorMessage(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  return (
    <section id="lead-form" className="py-16 sm:py-20">
      <div className="page-section">
        <div className="surface-card mx-auto max-w-xl p-8 sm:p-10 shadow-card">
          <h2 className="section-title text-center">
            Enquire <span className="text-brand-600">Now</span>
          </h2>
          <p className="section-subtitle">
            Tell us about your team and we&apos;ll get back to you with a tailored training plan.
          </p>

          <form className="mt-8 flex flex-col gap-5" onSubmit={handleSubmit} noValidate>
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-slate-700">
                Full name <span className="text-red-500">*</span>
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                aria-invalid={!!fieldErrors.name}
                aria-describedby={fieldErrors.name ? "name-error" : undefined}
                className={`field-input ${fieldErrors.name ? "border-red-500 focus:ring-red-100" : ""}`}
                placeholder="Jane Doe"
              />
              {fieldErrors.name && (
                <p id="name-error" className="mt-1 text-xs font-medium text-red-600">
                  {fieldErrors.name}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-slate-700">
                Work email <span className="text-red-500">*</span>
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                aria-invalid={!!fieldErrors.email}
                aria-describedby={fieldErrors.email ? "email-error" : undefined}
                className={`field-input ${fieldErrors.email ? "border-red-500 focus:ring-red-100" : ""}`}
                placeholder="jane@company.com"
              />
              {fieldErrors.email && (
                <p id="email-error" className="mt-1 text-xs font-medium text-red-600">
                  {fieldErrors.email}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="company" className="block text-sm font-medium text-slate-700">
                Company <span className="text-red-500">*</span>
              </label>
              <input
                id="company"
                name="company"
                type="text"
                required
                aria-invalid={!!fieldErrors.company}
                aria-describedby={fieldErrors.company ? "company-error" : undefined}
                className={`field-input ${fieldErrors.company ? "border-red-500 focus:ring-red-100" : ""}`}
                placeholder="Acme Corp"
              />
              {fieldErrors.company && (
                <p id="company-error" className="mt-1 text-xs font-medium text-red-600">
                  {fieldErrors.company}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="message" className="block text-sm font-medium text-slate-700">
                What are you looking to solve? <span className="text-slate-400 font-normal">(optional)</span>
              </label>
              <textarea
                id="message"
                name="message"
                rows={3}
                className="field-input resize-y"
                placeholder="Tell us about your team size or training goals..."
              />
            </div>

            <Button
              type="submit"
              isLoading={status === "submitting"}
              className="mt-2 w-full"
            >
              Submit Enquiry
            </Button>

            {status === "success" && (
              <div
                className="rounded-md bg-emerald-50 p-4 border border-emerald-200"
                role="status"
              >
                <p className="text-sm font-medium text-emerald-800 text-center">
                  Thank you! Your enquiry has been received. Our team will reach out shortly.
                </p>
              </div>
            )}

            {status === "error" && (
              <div
                className="rounded-md bg-red-50 p-4 border border-red-200"
                role="alert"
              >
                <p className="text-sm font-medium text-red-800 text-center">
                  {errorMessage}
                </p>
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
