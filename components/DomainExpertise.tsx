import SectionHeading from "@/components/ui/SectionHeading";
import { Icon } from "@/lib/icon-map";
import { domainExpertise } from "@/lib/site-data";

export default function DomainExpertise() {
  return (
    <section className="bg-slate-50/60 py-16 sm:py-20">
      <div className="page-section">
        <SectionHeading
          title="Our"
          highlight="Domain Expertise"
          subtitle="Specialized Programs Designed to Fuel Innovation"
        />

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {domainExpertise.map((domain) => (
            <div
              key={domain.title}
              className="surface-card flex items-center gap-4 px-6 py-5 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand-600">
                <Icon name={domain.icon} size={22} />
              </span>
              <span className="text-sm font-semibold text-ink">{domain.title}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
