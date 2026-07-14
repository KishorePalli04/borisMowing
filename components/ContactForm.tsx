"use client";

import { useState } from "react";
import { CheckCircle2, Send } from "lucide-react";

/*
 * This form currently shows a confirmation message on submit.
 * To receive submissions, connect it to a form backend such as
 * Formspree (https://formspree.io) or Web3Forms — swap the onSubmit
 * for a POST to their endpoint.
 */
export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <div className="flex h-full flex-col items-center justify-center rounded-2xl border border-forest-100 bg-white p-10 text-center shadow-sm">
        <CheckCircle2 className="h-12 w-12 text-forest-600" aria-hidden="true" />
        <h3 className="mt-4 font-serif text-2xl font-semibold text-forest-900">
          Thank you!
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-forest-700">
          Your enquiry has been received. Boris will be in touch shortly — or
          call 0411 035 091 for an immediate response.
        </p>
      </div>
    );
  }

  return (
    <form
      className="rounded-2xl border border-forest-100 bg-white p-8 shadow-sm"
      onSubmit={(event) => {
        event.preventDefault();
        setSubmitted(true);
      }}
    >
      <div className="grid gap-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="name"
              className="mb-1.5 block text-sm font-medium text-forest-800"
            >
              Name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              required
              placeholder="Your name"
              className="w-full rounded-lg border border-forest-200 bg-cream px-4 py-3 text-sm text-forest-900 placeholder:text-forest-300 focus:border-forest-500 focus:ring-2 focus:ring-forest-200 focus:outline-none"
            />
          </div>
          <div>
            <label
              htmlFor="phone"
              className="mb-1.5 block text-sm font-medium text-forest-800"
            >
              Phone
            </label>
            <input
              id="phone"
              name="phone"
              type="tel"
              required
              placeholder="04xx xxx xxx"
              className="w-full rounded-lg border border-forest-200 bg-cream px-4 py-3 text-sm text-forest-900 placeholder:text-forest-300 focus:border-forest-500 focus:ring-2 focus:ring-forest-200 focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="suburb"
            className="mb-1.5 block text-sm font-medium text-forest-800"
          >
            Suburb
          </label>
          <input
            id="suburb"
            name="suburb"
            type="text"
            placeholder="e.g. Strathfield"
            className="w-full rounded-lg border border-forest-200 bg-cream px-4 py-3 text-sm text-forest-900 placeholder:text-forest-300 focus:border-forest-500 focus:ring-2 focus:ring-forest-200 focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="message"
            className="mb-1.5 block text-sm font-medium text-forest-800"
          >
            How can we help?
          </label>
          <textarea
            id="message"
            name="message"
            rows={4}
            required
            placeholder="Tell us about the job — lawn size, fencing length, etc."
            className="w-full resize-none rounded-lg border border-forest-200 bg-cream px-4 py-3 text-sm text-forest-900 placeholder:text-forest-300 focus:border-forest-500 focus:ring-2 focus:ring-forest-200 focus:outline-none"
          />
        </div>

        <button
          type="submit"
          className="inline-flex items-center justify-center gap-2 rounded-full bg-forest-800 px-8 py-4 text-base font-semibold text-cream transition-colors hover:bg-forest-700"
        >
          <Send className="h-4 w-4" aria-hidden="true" />
          Request Free Quote
        </button>
      </div>
    </form>
  );
}
