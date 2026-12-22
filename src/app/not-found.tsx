import Link from "next/link";
import { SiteChrome } from "@/components/site-chrome";

// Unmatched URLs render outside the (site) group, so the chrome is added here.
export default function NotFound() {
  return (
    <SiteChrome>
      <div className="mx-auto flex max-w-2xl flex-1 flex-col items-center justify-center px-4 py-24 text-center">
        <h1 className="font-serif text-3xl font-semibold text-forest-dark sm:text-4xl">
          Sidan hittades inte
        </h1>
        <p className="mt-4 text-base text-stone-600">
          Sidan du letar efter finns inte, eller så har den flyttats.
        </p>
        <Link
          href="/"
          className="mt-8 rounded font-semibold text-forest underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
        >
          Till startsidan
        </Link>
      </div>
    </SiteChrome>
  );
}
