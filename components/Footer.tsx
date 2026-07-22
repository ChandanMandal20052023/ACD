import { navLinks } from "@/lib/site-data";
import Button from "@/components/ui/Button";

export default function Footer() {
  return (
    <footer className="border-t border-slate-100 bg-white py-12">
      <div className="page-section flex flex-col items-center justify-between gap-6 sm:flex-row">
        <a href="#home" className="text-xl font-bold tracking-tight text-brand-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 rounded-sm">
          accredian
        </a>

        <nav aria-label="Footer Navigation">
          <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-xs font-medium text-slate-500 transition-colors hover:text-brand-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 rounded-sm px-1 py-0.5"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <Button href="#lead-form" size="sm">
          Enquire Now
        </Button>
      </div>

      <div className="page-section mt-8 border-t border-slate-100 pt-6">
        <p className="text-center text-xs text-slate-400">
          &copy; {new Date().getFullYear()} Accredian Enterprise. Built as an enterprise corporate training clone. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
