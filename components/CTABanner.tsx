import { Headset } from "lucide-react";
import Button from "@/components/ui/Button";

export default function CTABanner() {
  return (
    <section className="py-8">
      <div className="page-section">
        <div className="flex flex-col items-center justify-between gap-6 rounded-2xl bg-brand-600 px-8 py-8 sm:flex-row sm:px-12 shadow-soft">
          <div className="flex items-center gap-4 text-center sm:text-left">
            <span className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white/15 text-white sm:flex">
              <Headset size={24} />
            </span>
            <div>
              <h3 className="text-lg font-bold text-white sm:text-xl">
                Want to Learn More About Our Training Solutions?
              </h3>
              <p className="mt-1 text-sm text-brand-100">
                Get Expert Guidance for Your Team&apos;s Success!
              </p>
            </div>
          </div>
          <Button href="#lead-form" variant="secondary" className="shrink-0">
            Contact Us
          </Button>
        </div>
      </div>
    </section>
  );
}
