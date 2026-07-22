import Image from "next/image";
import { CheckCircle2, ArrowRight, Sparkles, Star, Users } from "lucide-react";
import Button from "@/components/ui/Button";

const highlights = ["Tailored Solutions", "Industry Insights", "Expert Guidance"];

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-slate-900/2 py-12 sm:py-16 lg:py-20">
      {/* Background Decorative Ambient Gradient Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 -z-10 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-gradient-to-tr from-brand-500/20 via-blue-400/15 to-indigo-500/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-1/3 -z-10 h-72 w-72 rounded-full bg-brand-400/10 blur-2xl"
      />

      <div className="page-section">
        <div className="relative overflow-hidden rounded-3xl border border-slate-200/80 bg-white/80 p-8 backdrop-blur-md shadow-xl sm:p-12 lg:p-16">

          <div className="grid items-center gap-12 lg:grid-cols-12">
            {/* Left Column Content */}
            <div className="lg:col-span-7">
              {/* Badge */}


              {/* Title with Gradient Highlight */}
              <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl lg:text-5xl lg:leading-[1.15]">
                Next-Gen{" "}
                <span className="bg-gradient-to-r from-brand-600 via-blue-600 to-indigo-600 bg-clip-text text-transparent">
                  Expertise
                </span>{" "}
                For Your{" "}
                <span className="bg-gradient-to-r from-brand-600 via-blue-600 to-indigo-600 bg-clip-text text-transparent">
                  Enterprise
                </span>
              </h1>

              {/* Subtitle */}
              <p className="mt-5 max-w-xl text-base text-slate-600 leading-relaxed sm:text-lg">
                Cultivate high-performance teams through expert learning. Tailored corporate training programs across Product &amp; Innovation, Gen-AI, Leadership, and Tech.
              </p>

              {/* Highlight Pill Badges */}
              <ul className="mt-7 flex flex-wrap gap-2.5">
                {highlights.map((item) => (
                  <li
                    key={item}
                    className="inline-flex items-center gap-2 rounded-lg border border-slate-200/80 bg-slate-50/80 px-3 py-1.5 text-xs font-semibold text-slate-700 shadow-xs transition-colors hover:border-brand-300 hover:bg-brand-50/50"
                  >
                    <CheckCircle2 size={15} className="text-brand-600 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              {/* Call to Actions */}
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <Button
                  href="#lead-form"
                  size="lg"
                  rightIcon={<ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />}
                >
                  Enquire Now
                </Button>
                <a
                  href="#cat"
                  className="inline-flex items-center justify-center px-5 py-3.5 text-sm font-semibold text-slate-700 transition-colors hover:text-brand-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 rounded-md"
                >
                  Explore Framework &rarr;
                </a>
              </div>

              {/* Trust Subtext */}
              <div className="mt-8 flex items-center gap-3 border-t border-slate-100 pt-5 text-xs font-medium text-slate-500">
                <div className="flex -space-x-1.5">
                  <div className="flex h-7 w-7 items-center justify-center rounded-full bg-brand-600 text-white text-[10px] font-bold ring-2 ring-white">
                    <Users size={14} />
                  </div>
                  <div className="flex h-7 w-7 items-center justify-center rounded-full bg-indigo-600 text-white text-[10px] font-bold ring-2 ring-white">
                    <Star size={14} />
                  </div>
                </div>
                <span>Trusted by 200+ leading global enterprises &amp; 10,000+ professionals</span>
              </div>
            </div>

            {/* Right Column Image & Floating Cards */}
            <div className="relative lg:col-span-5">
              <div className="group relative mx-auto aspect-[4/3] w-full max-w-md overflow-hidden rounded-2xl border border-slate-200/80 bg-slate-100 shadow-xl transition-all duration-300 hover:shadow-2xl sm:aspect-[4/3] lg:max-w-none">
                <Image
                  src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=900&q=80"
                  alt="Two enterprise professionals collaborating with a laptop"
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 45vw, 500px"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />

                {/* Subtle Image Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 via-transparent to-transparent opacity-60" />

                {/* Floating Metric Overlay Badge */}
                <div className="absolute bottom-4 left-4 right-4 rounded-xl border border-white/20 bg-white/85 p-3.5 backdrop-blur-md shadow-lg sm:bottom-6 sm:left-6 sm:right-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs font-bold text-ink">Proven Enterprise ROI</p>
                      <p className="text-[11px] text-slate-500">Industry-leading completion &amp; satisfaction</p>
                    </div>
                    <span className="rounded-lg bg-brand-600 px-2.5 py-1 text-xs font-extrabold text-white shadow-soft">
                      98%
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
