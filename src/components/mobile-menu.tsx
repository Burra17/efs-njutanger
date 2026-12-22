"use client";

import { useEffect, useId, useRef, useState } from "react";
import { NavLink } from "./nav-link";
import type { NavItem } from "./nav-items";

// Toggle button plus the dropdown panel under the header (md and down).
export function MobileMenu({ items }: { items: NavItem[] }) {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelId = useId();

  useEffect(() => {
    if (!open) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    }
    // The panel is hidden from md up, so close it when the window grows past md.
    const desktop = window.matchMedia("(min-width: 48rem)");
    function onBreakpoint(event: MediaQueryListEvent) {
      if (event.matches) setOpen(false);
    }
    document.addEventListener("keydown", onKeyDown);
    desktop.addEventListener("change", onBreakpoint);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      desktop.removeEventListener("change", onBreakpoint);
    };
  }, [open]);

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        aria-label="Meny"
        onClick={() => setOpen((value) => !value)}
        className="rounded-lg p-2 text-stone-700 hover:bg-stone-200/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest md:hidden"
      >
        <svg
          aria-hidden
          className="size-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {open ? (
            <path d="M6 18 18 6M6 6l12 12" />
          ) : (
            <path d="M4 6h16M4 12h16M4 18h16" />
          )}
        </svg>
      </button>

      <div
        id={panelId}
        hidden={!open}
        className="absolute inset-x-0 top-full border-b border-stone-200 bg-white shadow-sm md:hidden"
      >
        <nav
          aria-label="Mobilmeny"
          className="flex flex-col space-y-1 px-4 py-3 text-base font-medium text-stone-700"
        >
          {items.map((item) => (
            <NavLink
              key={item.href}
              item={item}
              onClick={() => setOpen(false)}
              className="rounded-lg px-3 py-2.5 transition-colors hover:bg-linen hover:text-forest focus-visible:outline-2 focus-visible:outline-forest"
            />
          ))}
        </nav>
      </div>
    </>
  );
}
