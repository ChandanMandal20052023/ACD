"use client";

import { useState } from "react";
import SectionHeading from "@/components/ui/SectionHeading";
import { testimonials } from "@/lib/site-data";

export default function Testimonials() {
  const [active, setActive] = useState(0);

  return (
    <section id="testimonials" className="bg-slate-50/60 py-16 sm:py-20">
      <div className="page-section">
        <SectionHeading
          title="Testimonials from"
          highlight="Our Partners"
          subtitle="What Our Clients Are Saying"
        />

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2">
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.company}
              className={`surface-card p-6 sm:p-8 transition-all duration-300 ${
                index === active ? "ring-2 ring-brand-500 shadow-md" : ""
              }`}
            >
              <span className="text-xl font-extrabold text-brand-600">{testimonial.company}</span>
              <p className="mt-4 text-sm italic leading-relaxed text-slate-600">
                &ldquo;{testimonial.quote}&rdquo;
              </p>
            </div>
          ))}
        </div>

        <div className="mt-6 flex justify-center gap-2 sm:hidden">
          {testimonials.map((_, index) => (
            <button
              key={index}
              aria-label={`Show testimonial ${index + 1}`}
              aria-current={active === index}
              onClick={() => setActive(index)}
              className={`h-2.5 w-2.5 rounded-full transition-colors ${
                active === index ? "bg-brand-600" : "bg-slate-300"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
