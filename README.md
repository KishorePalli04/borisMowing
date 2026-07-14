# Boris Mowing & Property Maintenance — Landing Page

A one-page, mobile-first landing page built with **Next.js (App Router)**, **Tailwind CSS v4**, and **Lucide React** icons.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Replacing the placeholder images

The "Our Work" gallery currently uses branded SVG placeholders in `public/images/`:

| Placeholder file | Replace with a photo of | Suggested size |
| --- | --- | --- |
| `work-lawn.svg` | A freshly mown lawn (before/after works great) | 1200×900 (4:3) |
| `work-fence.svg` | A completed fencing job | 1200×900 (4:3) |
| `work-hedge.svg` | Trimmed hedges or finished garden beds | 1200×900 (4:3) |

1. Drop the real photos into `public/images/` (e.g. `work-lawn.jpg`).
2. Update the `src` paths in `components/Gallery.tsx` to point at the new files.

You can also add more tiles by extending the `photos` array in `components/Gallery.tsx`.

## Hooking up the contact form

The form in `components/ContactForm.tsx` shows a confirmation message on submit but doesn't send data anywhere yet. To receive enquiries, connect it to a form backend such as [Formspree](https://formspree.io) or [Web3Forms](https://web3forms.com) — replace the `onSubmit` handler with a `POST` to their endpoint.

## Editing business details

Phone number, business name, and service area live in one place: `lib/constants.ts`.
