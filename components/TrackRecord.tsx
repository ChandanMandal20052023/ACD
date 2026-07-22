import SectionHeading from "./SectionHeading";
import { stats } from "@/lib/site-data";

export default function TrackRecord() {
  return (
    <section id="stats" className="py-16 sm:py-20">
      <div className="page-section">
        <SectionHeading
          title="Our"
          highlight="Track Record"
          subtitle="The Numbers Behind Our Success"
        />

        <div className="mt-12 grid grid-cols-1 divide-y divide-slate-300 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col items-center px-6 py-6 text-center">
              <span className="rounded-full bg-brand-50 px-5 py-2 text-2xl font-bold text-brand-700">
                {stat.value}
              </span>
              <p className="mt-4 text-sm text-slate-500">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
