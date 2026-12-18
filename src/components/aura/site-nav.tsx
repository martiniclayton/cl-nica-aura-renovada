import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

import { cn } from "@/lib/utils";
import { CLINIC } from "@/config/clinica";

import { useBooking } from "./booking";
import { HEADER_LINKS } from "./content";
import { PillButton } from "./pill-button";

export function SiteNav({ forceSolid = false }: { forceSolid?: boolean }) {
  const { openBooking } = useBooking();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  // Over the photo the bar is transparent with light text; once the page moves
  // (or the mobile menu opens) it becomes frosted glass with ink text.
  const solid = forceSolid || scrolled || menuOpen;
  const floating = forceSolid || scrolled;

  return (
    <header
      data-solid={solid}
      className={cn(
        "fixed z-40 transition-[top,left,right] duration-500 ease-calm",
        floating ? "inset-x-0 top-0" : "inset-x-3 top-3 sm:inset-x-5 sm:top-5",
      )}
    >
      <div
        className={cn(
          "mx-auto w-full max-w-[1400px] border transition-[background-color,border-color,border-radius,box-shadow,color] duration-500 ease-calm",
          floating ? "rounded-b-2xl" : "rounded-2xl",
          solid
            ? "border-border/70 bg-background/75 text-foreground shadow-[0_10px_30px_-18px_color-mix(in_oklab,var(--primary)_35%,transparent)] backdrop-blur-md"
            : "border-transparent bg-transparent text-primary-foreground",
          menuOpen && "bg-background/95",
        )}
      >
        <div className="grid h-16 grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-5 sm:px-7 xl:grid-cols-[auto_minmax(0,1fr)_auto]">
          <a
            href="/"
            className="flex w-fit items-center focus-visible:outline-hidden focus-visible:underline"
          >
            <img
              src="/media/aura-logo.svg"
              alt={CLINIC.name}
              className={cn(
                "h-8 w-auto max-w-[140px] transition-[filter] duration-500 ease-calm",
                !solid && "brightness-0 invert",
              )}
            />
          </a>

          <nav aria-label="Navegação principal" className="hidden xl:block">
            <ul className="flex items-center justify-center gap-6">
              {HEADER_LINKS.filter((link) => link.inline).map((link) => (
                <li key={link.href}>
                  <a
                    href={`/${link.href}`}
                    className="link-underline text-[0.8125rem] font-normal whitespace-nowrap opacity-80 transition-opacity duration-300 ease-calm hover:opacity-100 focus-visible:opacity-100 focus-visible:outline-hidden"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center justify-end gap-2">
            <PillButton
              variant="glass"
              className="hidden h-10 px-5 lg:inline-flex"
              onClick={() => openBooking()}
            >
              Agendar avaliação
            </PillButton>
            <button
              type="button"
              aria-expanded={menuOpen}
              aria-controls="menu-mobile"
              aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
              onClick={() => setMenuOpen((value) => !value)}
              className="flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-full transition-[background-color,transform] duration-300 ease-calm hover:bg-current/10 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-current motion-safe:active:scale-95 xl:hidden"
            >
              {menuOpen ? (
                <X className="size-5" strokeWidth={1.5} aria-hidden="true" />
              ) : (
                <Menu className="size-5" strokeWidth={1.5} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {menuOpen ? (
          <nav
            id="menu-mobile"
            aria-label="Menu"
            className="animate-in fade-in-0 slide-in-from-top-2 border-t border-border/70 px-5 pt-2 pb-5 duration-300 ease-calm sm:px-7"
          >
            <ul className="grid sm:grid-cols-2 sm:gap-x-8 lg:grid-cols-3">
              {HEADER_LINKS.map((link) => (
                <li key={link.href} className="border-b border-border/70">
                  <a
                    href={`/${link.href}`}
                    onClick={() => setMenuOpen(false)}
                    className="block py-4 text-base font-normal text-foreground transition-transform duration-300 ease-calm motion-safe:hover:translate-x-1 focus-visible:outline-hidden focus-visible:underline"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            <PillButton
              variant="glass"
              className="mt-5 w-full lg:hidden"
              onClick={() => {
                setMenuOpen(false);
                openBooking();
              }}
            >
              Agendar avaliação
            </PillButton>
          </nav>
        ) : null}
      </div>
    </header>
  );
}
