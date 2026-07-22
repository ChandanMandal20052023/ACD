import Image from "next/image";
import { Icon } from "@/lib/icon-map";
import { skillEnhancementAudience } from "@/lib/site-data";

export default function SkillEnhancement() {
  return (
    <section className="py-8 sm:py-10">
      <div className="page-section">
        <div className="grid gap-10 rounded-2xl bg-brand-600 p-8 sm:p-10 lg:grid-cols-2 lg:p-14 shadow-card">
          <div className="flex flex-col items-start gap-6 sm:flex-row lg:flex-col justify-between">
            <div className="relative aspect-[4/3] w-full max-w-xs overflow-hidden rounded-xl sm:w-56 lg:w-full shadow-md bg-brand-700">
              <Image
                src="https://images.unsplash.com/photo-1573497620053-ea5300f94f21?auto=format&fit=crop&w=700&q=80"
                alt="Professionals reviewing a strategic skill plan"
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 224px, 450px"
                className="object-cover"
              />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-brand-100">
                Who Should Join?
              </p>
              <h2 className="mt-1 text-2xl font-bold text-white sm:text-3xl">
                Strategic Skill Enhancement
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {skillEnhancementAudience.map((item) => (
              <div key={item.title} className="rounded-lg bg-white/10 p-5 backdrop-blur-sm transition-colors hover:bg-white/15">
                <Icon name={item.icon} className="text-white" size={22} />
                <h3 className="mt-3 text-sm font-semibold text-white">{item.title}</h3>
                <p className="mt-1.5 text-xs text-brand-100 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
