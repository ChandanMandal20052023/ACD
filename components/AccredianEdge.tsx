import SectionHeading from "./SectionHeading";
import { Icon } from "@/lib/icon-map";
import { edgeFeatures } from "@/lib/site-data";

export default function AccredianEdge() {
  return (
    <section id="edge" className="py-16 sm:py-20">
      <div className="page-section">
        <SectionHeading
          title="The"
          highlight="Accredian Edge"
          subtitle="Key Aspects of Our Strategic Training"
        />

        <div className="mt-14 grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-4 lg:grid-cols-7">
          {edgeFeatures.map((feature) => (
            <div key={feature.title} className="flex flex-col items-center text-center">
              <span className="flex h-16 w-16 items-center justify-center rounded-full bg-brand-600 text-white shadow-soft">
                <Icon name={feature.icon} />
              </span>
              <h3 className="mt-4 text-sm font-semibold text-ink">{feature.title}</h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-500">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
