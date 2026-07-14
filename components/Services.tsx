import { Fence, Flower2, Phone, Scissors, Sprout, TreeDeciduous } from "lucide-react";
import { PHONE_DISPLAY, PHONE_TEL } from "@/lib/constants";

const services = [
  {
    icon: Scissors,
    title: "Lawn Mowing & Maintenance",
    description:
      "Regular or one-off mowing, edging and clean-ups that keep your lawn looking sharp all year round.",
  },
  {
    icon: Fence,
    title: "Fencing Installation",
    description:
      "Sturdy, well-finished fences installed to suit your property — built to last and to look the part.",
  },
  {
    icon: Flower2,
    title: "Garden Work",
    description:
      "Planting, weeding, mulching and general garden care to keep your outdoor spaces thriving.",
  },
  {
    icon: Sprout,
    title: "Grass Seeding",
    description:
      "Professional seeding and lawn restoration for thick, healthy grass — from bare patches to full lawns.",
  },
  {
    icon: TreeDeciduous,
    title: "Hedge Trimming",
    description:
      "Precise trimming and shaping that keeps hedges neat, healthy and beautifully presented.",
  },
];

export default function Services() {
  return (
    <section id="services" className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-sm font-semibold tracking-[0.2em] text-forest-500 uppercase">
          What We Do
        </p>
        <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-forest-900 sm:text-4xl">
          Complete Property Care, One Trusted Local
        </h2>
        <p className="mt-4 text-base leading-relaxed text-forest-700">
          Every job is handled with the same care we&apos;d give our own home —
          no shortcuts, no mess left behind.
        </p>
      </div>

      <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service) => (
          <div
            key={service.title}
            className="group rounded-2xl border border-forest-100 bg-white p-8 shadow-sm transition-shadow hover:shadow-md"
          >
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-forest-50 text-forest-700 transition-colors group-hover:bg-forest-800 group-hover:text-cream">
              <service.icon className="h-5.5 w-5.5" aria-hidden="true" />
            </span>
            <h3 className="mt-5 font-serif text-xl font-semibold text-forest-900">
              {service.title}
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-forest-700">
              {service.description}
            </p>
          </div>
        ))}

        {/* CTA card to complete the grid */}
        <div className="flex flex-col justify-between rounded-2xl bg-forest-900 p-8 text-cream shadow-sm">
          <div>
            <h3 className="font-serif text-xl font-semibold">
              Not sure what you need?
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-forest-100/90">
              Give Boris a call — friendly advice and a free, no-obligation
              quote for any job.
            </p>
          </div>
          <a
            href={PHONE_TEL}
            className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-cream px-6 py-3 text-sm font-semibold text-forest-900 transition-transform hover:scale-[1.02]"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            {PHONE_DISPLAY}
          </a>
        </div>
      </div>
    </section>
  );
}
