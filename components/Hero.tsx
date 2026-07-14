import { ArrowRight, MapPin, Phone, Star } from "lucide-react";
import { PHONE_DISPLAY, PHONE_TEL, SERVICE_AREA } from "@/lib/constants";

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-forest-900 text-cream">
      {/* Subtle decorative texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, #faf8f3 1px, transparent 0)",
          backgroundSize: "28px 28px",
        }}
      />

      <div className="relative mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28 lg:py-36">
        <div className="max-w-3xl">
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-forest-600 bg-forest-800/60 px-4 py-1.5 text-xs font-medium tracking-wide text-forest-100 sm:text-sm">
            <Star className="h-3.5 w-3.5 fill-gold text-gold" aria-hidden="true" />
            5.0-Star Rated on Google
          </p>

          <h1 className="font-serif text-4xl leading-tight font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl">
            Professional Lawn &amp; Property Maintenance in Strathfield
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-forest-100/90 sm:text-lg">
            From immaculate lawns to quality fencing, Boris delivers reliable,
            meticulous property care for homes across Strathfield and the
            surrounding suburbs.
          </p>

          <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center">
            <a
              href={PHONE_TEL}
              className="inline-flex items-center justify-center gap-2.5 rounded-full bg-cream px-8 py-4 text-base font-semibold text-forest-900 shadow-lg transition-transform hover:scale-[1.02]"
            >
              <Phone className="h-5 w-5" aria-hidden="true" />
              Call Now — {PHONE_DISPLAY}
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-forest-500 px-8 py-4 text-base font-medium text-cream transition-colors hover:bg-forest-800"
            >
              Request a Free Quote
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <p className="mt-8 flex items-center gap-2 text-sm text-forest-200">
            <MapPin className="h-4 w-4" aria-hidden="true" />
            Servicing {SERVICE_AREA}
          </p>
        </div>
      </div>
    </section>
  );
}
