import { Clock, MapPin, Phone } from "lucide-react";
import ContactForm from "./ContactForm";
import { PHONE_DISPLAY, PHONE_TEL, SERVICE_AREA } from "@/lib/constants";

export default function Contact() {
  return (
    <section id="contact" className="border-t border-forest-100 bg-forest-50/60">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="text-sm font-semibold tracking-[0.2em] text-forest-500 uppercase">
              Get In Touch
            </p>
            <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-forest-900 sm:text-4xl">
              Ready for a Property You&apos;re Proud Of?
            </h2>
            <p className="mt-4 max-w-md text-base leading-relaxed text-forest-700">
              Call for a free quote, or send an enquiry and Boris will get back
              to you promptly.
            </p>

            <div className="mt-10 space-y-6">
              <a href={PHONE_TEL} className="group flex items-center gap-4">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-forest-800 text-cream">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                </span>
                <span>
                  <span className="block text-xs font-medium tracking-wide text-forest-500 uppercase">
                    Call or Text
                  </span>
                  <span className="block font-serif text-2xl font-semibold text-forest-900 group-hover:underline">
                    {PHONE_DISPLAY}
                  </span>
                </span>
              </a>

              <div className="flex items-center gap-4">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-forest-100 text-forest-700">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </span>
                <span>
                  <span className="block text-xs font-medium tracking-wide text-forest-500 uppercase">
                    Service Area
                  </span>
                  <span className="block text-base font-medium text-forest-900">
                    {SERVICE_AREA}
                  </span>
                </span>
              </div>

              <div className="flex items-center gap-4">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-forest-100 text-forest-700">
                  <Clock className="h-5 w-5" aria-hidden="true" />
                </span>
                <span>
                  <span className="block text-xs font-medium tracking-wide text-forest-500 uppercase">
                    Quotes
                  </span>
                  <span className="block text-base font-medium text-forest-900">
                    Free &amp; no obligation
                  </span>
                </span>
              </div>
            </div>
          </div>

          <ContactForm />
        </div>
      </div>
    </section>
  );
}
