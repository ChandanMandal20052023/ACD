import SectionHeading from "@/components/ui/SectionHeading";
import { catFramework } from "@/lib/site-data";

export default function CATFramework() {
  return (
    <section id="cat" className="py-16 sm:py-20 bg-gradient-to-b from-white to-slate-50/50">
      <div className="page-section">
        <SectionHeading
          title="The"
          highlight="CAT Framework"
          subtitle="Our Proven Approach to Learning Excellence"
        />

        <div className="mt-14 grid grid-cols-1 gap-8 sm:grid-cols-3 relative">
          {catFramework.map((item, i) => (
            <div key={item.title} className="relative flex flex-col items-center text-center group">
              <div className="flex h-28 w-28 items-center justify-center rounded-full border-4 border-brand-200 bg-brand-50 shadow-soft transition-transform duration-300 group-hover:scale-105 group-hover:border-brand-600 group-hover:bg-brand-600">
                <span className="text-lg font-bold text-brand-700 group-hover:text-white transition-colors">
                  {item.title}
                </span>
              </div>
              <h3 className="mt-4 text-base font-semibold text-ink">{item.title}</h3>
              <p className="mt-2 max-w-[16rem] text-sm text-slate-500 leading-relaxed">
                {item.description}
              </p>
              {i < catFramework.length - 1 && (
                <span className="absolute right-[-1.5rem] top-12 hidden text-2xl font-bold text-brand-300 sm:block" aria-hidden="true">
                  &rarr;
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
