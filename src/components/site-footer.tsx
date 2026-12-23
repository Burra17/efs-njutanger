import Image from "next/image";
import type { ReactNode } from "react";
import mapImage from "@/assets/hitta-hit-karta.png";
import { appleMapsUrl, googleMapsUrl } from "@/lib/map-links";
import { telHref } from "@/lib/phone";
import { sanityFetch } from "@/sanity/fetch";
import { siteSettingsQuery } from "@/sanity/queries";
import { Logo } from "./logo";
import { NavLink } from "./nav-link";

const quickLinks = [
  { label: "Kommande händelser", href: "/#kalender" },
  { label: "Vår verksamhet", href: "/#verksamhet" },
  { label: "Om EFS i Njutånger", href: "/#om-oss" },
];

const focusRing =
  "rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

export async function SiteFooter() {
  // null until the editor has published Inställningar; contact details are then hidden.
  const settings = await sanityFetch({
    query: siteSettingsQuery,
    tags: ["siteSettings"],
  });
  const { email, phone, facebookUrl } = settings ?? {};
  const mapQuery =
    settings && `${settings.streetAddress}, ${settings.postalArea}`;

  return (
    <footer
      id="kontakt"
      className="bg-forest-dark pt-16 pb-10 text-stone-200 selection:bg-ochre selection:text-forest-dark"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 border-b border-white/10 pb-12 md:grid-cols-[1fr_0.8fr_1.3fr]">
          <div>
            <h2 className="mb-4 flex items-center gap-3 font-serif text-2xl font-semibold text-white">
              <Logo aria-hidden className="h-9 w-auto text-white" />
              EFS Njutånger
            </h2>
            <p className="mb-5 text-base leading-relaxed text-stone-300">
              Välkommen att höra av dig eller titta förbi någon av våra
              samlingar.
            </p>
            {settings && (
              <ul className="space-y-3 text-sm text-stone-200 sm:text-base">
                <li className="flex items-start gap-3">
                  <PinIcon className="mt-0.5 size-5 shrink-0 text-ochre" />
                  <span>
                    {settings.streetAddress}
                    <br />
                    {settings.postalArea}
                  </span>
                </li>
                {email && (
                  <li className="flex items-center gap-3">
                    <MailIcon className="size-5 shrink-0 text-ochre" />
                    <a
                      href={`mailto:${email}`}
                      className={`underline-offset-4 hover:text-white hover:underline ${focusRing}`}
                    >
                      {email}
                    </a>
                  </li>
                )}
                {phone && (
                  <li className="flex items-center gap-3">
                    <PhoneIcon className="size-5 shrink-0 text-ochre" />
                    <a
                      href={telHref(phone)}
                      className={`underline-offset-4 hover:text-white hover:underline ${focusRing}`}
                    >
                      {phone}
                    </a>
                  </li>
                )}
              </ul>
            )}
          </div>

          <div>
            <h2 className="mb-4 font-serif text-lg font-semibold text-white">
              Hitta snabbt
            </h2>
            <ul className="mb-6 space-y-2.5 text-base text-stone-300">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <NavLink
                    item={link}
                    className={`transition-colors hover:text-white ${focusRing}`}
                  />
                </li>
              ))}
            </ul>
            {facebookUrl && (
              <FooterButton href={facebookUrl}>
                <FacebookIcon className="size-4" />
                Följ oss på Facebook
              </FooterButton>
            )}
          </div>

          <div>
            <h2 className="mb-4 font-serif text-lg font-semibold text-white">
              Hitta hit
            </h2>
            <StaticMap />
            {mapQuery && (
              <div className="mt-4 flex flex-wrap gap-3">
                <FooterButton href={googleMapsUrl(mapQuery)}>
                  Öppna i Google Maps
                </FooterButton>
                <FooterButton href={appleMapsUrl(mapQuery)}>
                  Öppna i Apple Kartor
                </FooterButton>
              </div>
            )}
          </div>
        </div>

        <p className="pt-8 text-center text-xs text-stone-400 sm:text-left sm:text-sm">
          &copy; EFS Njutånger
        </p>
      </div>
    </footer>
  );
}

function FooterButton({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      className="inline-flex items-center gap-2.5 rounded-xl border border-white/15 bg-white/10 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
    >
      {children}
    </a>
  );
}

// Static OpenStreetMap image (no cookies, no embed), centred on the address.
// Generated once from OSM tiles at zoom 16; see SPEC under Omfattning (Karta).
function StaticMap() {
  return (
    <div className="relative aspect-16/10 overflow-hidden rounded-2xl border border-white/15 bg-forest lg:aspect-2/1">
      <Image
        src={mapImage}
        alt="Karta över Njutånger. Markeringen visar Njutångersvägen 30."
        sizes="(min-width: 72rem) 22rem, (min-width: 48rem) 30vw, 100vw"
        className="size-full object-cover"
      />
      <PinMarker className="absolute top-1/2 left-1/2 h-10 w-auto -translate-x-1/2 -translate-y-full text-ochre drop-shadow-md" />
      <a
        href="https://www.openstreetmap.org/copyright"
        className="absolute right-0 bottom-0 rounded-tl-md bg-white/85 px-1.5 py-0.5 text-xs text-stone-700 hover:underline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-forest"
      >
        © OpenStreetMap-bidragsgivare
      </a>
    </div>
  );
}

// Map pin whose tip is at the bottom centre of the box.
function PinMarker({ className }: { className?: string }) {
  return (
    <svg aria-hidden className={className} viewBox="0 0 32 42">
      <path
        d="M16 41C16 41 30 26.5 30 15A14 14 0 0 0 2 15C2 26.5 16 41 16 41Z"
        fill="currentColor"
        strokeWidth="2"
        className="stroke-forest-dark"
      />
      <circle cx="16" cy="15" r="5" className="fill-forest-dark" />
    </svg>
  );
}

type IconProps = { className?: string };

function PinIcon({ className }: IconProps) {
  return (
    <svg
      aria-hidden
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

function MailIcon({ className }: IconProps) {
  return (
    <svg
      aria-hidden
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  );
}

function PhoneIcon({ className }: IconProps) {
  return (
    <svg
      aria-hidden
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

function FacebookIcon({ className }: IconProps) {
  return (
    <svg
      aria-hidden
      className={`fill-current ${className ?? ""}`}
      viewBox="0 0 24 24"
    >
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}
