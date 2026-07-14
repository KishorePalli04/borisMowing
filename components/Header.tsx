import { Leaf, Phone } from "lucide-react";
import { PHONE_DISPLAY, PHONE_TEL } from "@/lib/constants";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-forest-100 bg-cream/90 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
        <a href="#top" className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-forest-800 text-cream">
            <Leaf className="h-4.5 w-4.5" aria-hidden="true" />
          </span>
          <span className="font-serif text-lg font-semibold tracking-tight text-forest-900 sm:text-xl">
            Boris Mowing
            <span className="hidden text-forest-500 sm:inline">
              {" "}
              &amp; Property Maintenance
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-8 text-sm font-medium text-forest-700 md:flex">
          <a href="#services" className="transition-colors hover:text-forest-900">
            Services
          </a>
          <a href="#reviews" className="transition-colors hover:text-forest-900">
            Reviews
          </a>
          <a href="#contact" className="transition-colors hover:text-forest-900">
            Contact
          </a>
        </nav>

        <a
          href={PHONE_TEL}
          className="flex items-center gap-2 rounded-full bg-forest-800 px-4 py-2.5 text-sm font-semibold text-cream shadow-sm transition-colors hover:bg-forest-700"
        >
          <Phone className="h-4 w-4" aria-hidden="true" />
          <span className="hidden sm:inline">{PHONE_DISPLAY}</span>
          <span className="sm:hidden">Call Now</span>
        </a>
      </div>
    </header>
  );
}
