import { Leaf } from "lucide-react";
import { BUSINESS_NAME, PHONE_DISPLAY, PHONE_TEL, SERVICE_AREA } from "@/lib/constants";

export default function Footer() {
  return (
    <footer className="bg-forest-950 text-forest-200">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-4 py-10 text-center sm:px-6">
        <span className="flex items-center gap-2 font-serif text-lg font-semibold text-cream">
          <Leaf className="h-4 w-4" aria-hidden="true" />
          {BUSINESS_NAME}
        </span>
        <p className="text-sm">
          Servicing {SERVICE_AREA} ·{" "}
          <a href={PHONE_TEL} className="font-medium text-cream hover:underline">
            {PHONE_DISPLAY}
          </a>
        </p>
        <p className="text-xs text-forest-400">
          © {new Date().getFullYear()} {BUSINESS_NAME}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
