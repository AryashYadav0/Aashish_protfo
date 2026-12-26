import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { contactEmail, projects, socials } from "../data/portfolio";
import type { Route } from "../hooks/useRouter";
import { AppLink, PillLink, RollingLabel, toHash } from "./ui";

const navItems = [
  { label: "Home", path: "/", match: "home", note: "Starfield & chapters" },
  { label: "About", path: "/about", match: "about", note: "Story, stack & terminal" },
  { label: "Work", path: "/work", match: "work", note: "Five shipped case studies" },
  { label: "Contact", path: "/contact", match: "contact", note: "Brief me in 4 steps" },
];

export function Navbar({ route }: { route: Route }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuBtnRef = useRef<HTMLButtonElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setOpen(false);
  }, [route.key]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        menuBtnRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const isActive = (match: string) =>
    route.name === match || (match === "work" && route.name === "project");

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 border-b transition-shadow duration-300 ${
          scrolled ? "border-ink/20 bg-paper shadow-[0_3px_0_rgba(38,28,22,0.08)]" : "border-ink/15 bg-paper"
        }`}
      >
        <div className="mx-auto flex h-[68px] max-w-[1480px] items-center justify-between gap-3 px-4 sm:h-[76px] sm:px-6 lg:px-10">
          <AppLink to="/" className="group flex items-center gap-3" aria-label="Aashish Mandal — Home">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border-[1.5px] border-ink bg-maroon font-serif-display text-base font-bold text-cream transition-transform duration-300 group-hover:-rotate-6 sm:h-11 sm:w-11 sm:text-xl">
              AM
            </span>
            <span className="leading-tight">
              <span className="block whitespace-nowrap font-serif-display text-base font-semibold tracking-tight text-ink min-[400px]:text-lg sm:text-xl lg:text-2xl">
                Aashish Mandal
              </span>
              <span className="hidden font-mono-label text-[9px] text-ink/65 sm:block">
                Frontend Developer · React &amp; TypeScript
              </span>
            </span>
          </AppLink>

          <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
            {navItems.map((item) => {
              const active = isActive(item.match);
              return (
                <AppLink
                  key={item.path}
                  to={item.path}
                  aria-current={active ? "page" : undefined}
                  className={`relative rounded-full px-4 py-2 text-[15px] font-medium transition-colors ${
                    active ? "text-maroon" : "text-ink hover:text-maroon"
                  }`}
                >
                  <RollingLabel text={item.label} />
                  {active && (
                    <span className="absolute bottom-0.5 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-maroon" aria-hidden="true" />
                  )}
                </AppLink>
              );
            })}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <AppLink
              to="/contact"
              className="hidden items-center gap-2 rounded-full border border-forest/35 bg-cream px-3.5 py-2 text-xs font-medium text-forest md:inline-flex"
            >
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="h-2 w-2 rounded-full bg-forest" />
              </span>
              Open to work
            </AppLink>

            <PillLink to="/contact" size="sm" variant="primary" className="hidden shrink-0 whitespace-nowrap min-[480px]:inline-flex">
              <span>Let’s talk</span>
              <ArrowUpRight className="h-4 w-4" />
            </PillLink>

            <button
              ref={menuBtnRef}
              type="button"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close navigation menu" : "Open navigation menu"}
              onClick={() => setOpen((v) => !v)}
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-[1.5px] border-ink bg-cream text-ink transition-colors hover:bg-maroon hover:text-cream lg:hidden"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {open && (
        <div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
          className="fixed inset-0 z-50 flex flex-col bg-paper lg:hidden"
        >
          <div className="flex h-[68px] shrink-0 items-center justify-between border-b border-ink/20 px-4 sm:h-[76px] sm:px-6">
            <AppLink to="/" onClick={() => setOpen(false)} className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg border-[1.5px] border-ink bg-maroon font-serif-display text-lg font-bold text-cream">
                AM
              </span>
              <span className="whitespace-nowrap font-serif-display text-xl font-semibold sm:text-2xl">Aashish Mandal</span>
            </AppLink>
            <button
              ref={closeBtnRef}
              type="button"
              aria-label="Close navigation menu"
              onClick={() => {
                setOpen(false);
                menuBtnRef.current?.focus();
              }}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border-[1.5px] border-ink bg-cream text-ink"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto px-5 pb-10 pt-6 sm:px-8">
            <p className="font-mono-label mb-4 text-[10px] text-ink/60">Table of contents</p>
            <ul className="space-y-2">
              {navItems.map((item, i) => (
                <li key={item.path} className="fade-up" style={{ "--d": `${i * 45}ms` } as React.CSSProperties}>
                  <AppLink
                    to={item.path}
                    onClick={() => setOpen(false)}
                    className={`flex items-baseline justify-between rounded-2xl border-[1.5px] px-4 py-3 ${
                      isActive(item.match)
                        ? "border-ink bg-maroon text-cream"
                        : "border-ink/25 bg-cream text-ink"
                    }`}
                  >
                    <span className="flex items-baseline gap-4">
                      <span className={`font-mono text-xs ${isActive(item.match) ? "text-cream/80" : "text-maroon"}`}>
                        0{i + 1}
                      </span>
                      <span className="font-serif-display text-3xl font-medium">{item.label}</span>
                    </span>
                    <ArrowUpRight className="h-5 w-5 shrink-0 self-center" />
                  </AppLink>
                </li>
              ))}
            </ul>

            <div className="mt-7 border-t border-ink/20 pt-5">
              <p className="font-mono-label mb-3 text-[10px] text-ink/60">Jump to a case study</p>
              <div className="grid grid-cols-1 gap-2 min-[420px]:grid-cols-2">
                {projects.map((p, i) => (
                  <AppLink
                    key={p.slug}
                    to={`/work/${p.slug}`}
                    onClick={() => setOpen(false)}
                    className="flex items-center gap-2 rounded-xl border border-ink/20 bg-cream px-3 py-2.5 text-sm font-medium text-ink transition-colors hover:border-maroon hover:text-maroon"
                  >
                    <span className="font-mono text-[10px] text-maroon">0{i + 1}</span>
                    <span className="truncate">{p.title}</span>
                  </AppLink>
                ))}
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-2">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border border-ink/25 bg-paper px-3.5 py-2 text-xs font-medium text-ink"
                >
                  {s.label}
                </a>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border-[1.5px] border-ink bg-forest p-4 text-cream">
              <div>
                <p className="font-mono-label text-[10px] text-cream/75">Direct line</p>
                <a href={`mailto:${contactEmail}`} className="text-sm font-semibold underline underline-offset-4">
                  {contactEmail}
                </a>
              </div>
              <AppLink
                to="/contact"
                onClick={() => setOpen(false)}
                className="rounded-full bg-cream px-4 py-2 text-xs font-semibold text-ink"
              >
                Start a brief →
              </AppLink>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

// Small helper type fix avoided by casting href below — keep AppLink clean
export { toHash };
