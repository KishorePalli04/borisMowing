import Image from "next/image";

/*
 * PLACEHOLDER IMAGES
 * Replace the SVG files in /public/images/ with real photos of Boris's work.
 * Keep the same file names (or update the paths below), e.g.:
 *   /public/images/work-lawn.jpg   — a freshly mown lawn (before/after works great)
 *   /public/images/work-fence.jpg  — a completed fencing job
 *   /public/images/work-hedge.jpg  — neatly trimmed hedges or garden beds
 * Landscape photos around 1200x900 (4:3) will look best.
 */
const photos = [
  {
    src: "/images/work-lawn.svg",
    alt: "Freshly mown lawn in Strathfield",
    caption: "Lawn mowing & maintenance",
  },
  {
    src: "/images/work-fence.svg",
    alt: "Newly installed timber fence",
    caption: "Fencing installation",
  },
  {
    src: "/images/work-hedge.svg",
    alt: "Neatly trimmed hedge and garden beds",
    caption: "Hedge trimming & garden work",
  },
];

export default function Gallery() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-sm font-semibold tracking-[0.2em] text-forest-500 uppercase">
          Our Work
        </p>
        <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-forest-900 sm:text-4xl">
          Results That Speak for Themselves
        </h2>
      </div>

      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {photos.map((photo) => (
          <figure key={photo.src} className="group overflow-hidden rounded-2xl">
            <div className="relative aspect-[4/3] overflow-hidden">
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <figcaption className="bg-white px-5 py-4 text-sm font-medium text-forest-800">
              {photo.caption}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
