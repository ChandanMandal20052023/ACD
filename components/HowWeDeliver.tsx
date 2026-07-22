import SectionHeading from "./SectionHeading";
import { Icon } from "@/lib/icon-map";
import { howWeDeliver } from "@/lib/site-data";

export default function HowWeDeliver() {
  return (
    <section id="how-it-works" className="bg-slate-50/60 py-16 sm:py-20">
      <div className="page-section">
        <SectionHeading
          title="How We"
          highlight="Deliver Results"
          subtitle="A Structured Three-Step Approach to Skill Development"
        />

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-3">
          {howWeDeliver.map((item) => (
            <div key={item.step} className="surface-card relative p-6">
              <span className="absolute right-4 top-4 flex h-6 w-6 items-center justify-center rounded-full bg-brand-50 text-xs font-bold text-brand-700">
                {item.step}
              </span>
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-600 text-white">
                <Icon name={item.icon} size={20} />
              </span>
              <h3 className="mt-4 text-sm font-bold text-ink">{item.title}</h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-500">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
