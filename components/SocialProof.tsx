import { BadgeCheck, MapPin, Star, ThumbsUp } from "lucide-react";

const highlights = [
  {
    icon: BadgeCheck,
    title: "Reliable & Punctual",
    description: "Turns up when promised and gets the job done properly.",
  },
  {
    icon: ThumbsUp,
    title: "Quality Workmanship",
    description: "Meticulous attention to detail on every property.",
  },
  {
    icon: MapPin,
    title: "Local to Strathfield",
    description: "A neighbour you can trust, servicing your area.",
  },
];

export default function SocialProof() {
  return (
    <section id="reviews" className="bg-forest-800 text-cream">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="text-sm font-semibold tracking-[0.2em] text-forest-300 uppercase">
              Trusted by Locals
            </p>
            <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight sm:text-4xl">
              Rated 5.0 Stars on Google
            </h2>
            <div className="mt-5 flex items-center gap-3">
              <div className="flex gap-1" aria-label="5 out of 5 stars">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className="h-6 w-6 fill-gold text-gold"
                    aria-hidden="true"
                  />
                ))}
              </div>
              <span className="text-sm text-forest-200">
                5.0 · Google Reviews
              </span>
            </div>
            <p className="mt-6 max-w-md text-base leading-relaxed text-forest-100/90">
              Every single customer has rated Boris five stars. That&apos;s the
              standard you can expect on your property — nothing less.
            </p>
          </div>

          <div className="grid gap-4">
            {highlights.map((item) => (
              <div
                key={item.title}
                className="flex items-start gap-4 rounded-2xl border border-forest-600/60 bg-forest-900/50 p-6"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-forest-700 text-forest-100">
                  <item.icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-serif text-lg font-semibold">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-forest-100/80">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
