import SectionHeading from "./SectionHeading";
import { clients } from "@/lib/site-data";

export default function Partners() {
  return (
    <section id="clients" className="bg-slate-50/60 py-16 sm:py-20">
      <div className="page-section">
        <SectionHeading
          title="Our Proven"
          highlight="Partnerships"
          subtitle="Successful Collaborations With the Industry's Best"
        />

        <div className="mt-10 grid grid-cols-2 items-center gap-x-8 gap-y-8 sm:grid-cols-3 lg:grid-cols-6">
          {clients.map((client) => (
            <div
              key={client}
              className="flex h-16 items-center justify-center rounded-lg bg-white text-lg font-bold text-slate-400 shadow-soft"
            >
              {client}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
