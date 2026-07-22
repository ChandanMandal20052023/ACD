import Image from "next/image";
import SectionHeading from "@/components/ui/SectionHeading";
import { courseSegmentation } from "@/lib/site-data";

export default function CourseSegmentation() {
  return (
    <section className="py-16 sm:py-20">
      <div className="page-section">
        <SectionHeading
          title="Tailored"
          highlight="Course Segmentation"
          subtitle="Explore Custom-fit Courses Designed to Address Every Professional Focus"
        />

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {courseSegmentation.map((item) => (
            <div
              key={item.title}
              className="surface-card overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1 flex flex-col"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-300 hover:scale-105"
                />
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-sm font-bold text-brand-700">{item.title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-500">{item.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
