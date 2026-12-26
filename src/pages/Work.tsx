import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowDown, Play, RotateCcw, SlidersHorizontal } from "lucide-react";
import {
  projects,
  roleFilters,
  stackFilters,
  yearFilters,
} from "../data/portfolio";
import { useInView, useReducedMotion } from "../hooks/useMotion";
import { ProjectCard } from "../components/ProjectCard";
import { AppLink, PillButton, PillLink, Reveal, SectionTag } from "../components/ui";

/* ------------------------------------------------------------------ */
/* Letters assembling from pixel blocks at perspective                 */
/* ------------------------------------------------------------------ */
function PixelHeading() {
  const reduced = useReducedMotion();
  const { ref, inView } = useInView<HTMLDivElement>({ threshold: 0.25 });
  const [replay, setReplay] = useState(0);

  const words = ["Things", "I’ve", "shipped."];
  let globalIdx = 0;
  const letterSpans = words.map((word) => {
    const chars = Array.from(word).map((ch) => {
      const i = globalIdx++;
      const wy = Math.sin(i * 0.72) * 58; // wave-shaped start offsets
      const delay = 80 + i * 46;
      const chip = i % 3 === 0 ? "var(--maroon)" : i % 3 === 1 ? "var(--forest)" : "var(--terra)";
      return { ch, wy, delay, chip };
    });
    return { word, chars };
  });

  return (
    <div ref={ref}>
      <h1
        id="work-page-title"
        aria-label="Things I’ve shipped."
        className="pixel-stage font-serif-display text-[clamp(2.75rem,9.2vw,8.4rem)] font-medium leading-[1.05] tracking-[-0.03em] text-ink"
      >
        {reduced ? (
          <span aria-hidden="true">
            Things I’ve <em className="font-normal italic text-maroon">shipped.</em>
          </span>
        ) : (
          <span aria-hidden="true" className={inView ? "" : "opacity-0"} style={{ transformStyle: "preserve-3d" }}>
            {inView &&
              letterSpans.map((w, wi) => (
                <span key={`${replay}-${w.word}`} className="inline-block whitespace-nowrap [transform-style:preserve-3d]">
                  {w.chars.map((c, ci) => (
                    <span
                      key={`${replay}-${wi}-${ci}`}
                      className="pixel-letter"
                      style={
                        {
                          "--wy": `${c.wy.toFixed(1)}px`,
                          "--pd": `${c.delay}ms`,
                          "--chip": c.chip,
                        } as React.CSSProperties
                      }
                    >
                      {wi === 2 ? <em className="font-normal italic text-maroon">{c.ch}</em> : c.ch}
                    </span>
                  ))}
                  {wi < words.length - 1 ? <span className="inline-block">&nbsp;</span> : null}
                </span>
              ))}
          </span>
        )}
      </h1>

      {!reduced && (
        <button
          type="button"
          onClick={() => {
            setReplay((r) => r + 1);
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          className="mt-5 inline-flex items-center gap-1.5 rounded-full border border-ink/25 bg-cream px-3 py-1.5 font-mono text-[10px] text-ink/75 transition-colors hover:border-maroon hover:text-maroon"
        >
          <RotateCcw className="h-3 w-3" /> Replay letter assembly
        </button>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Pinned maroon curtain opening onto three words                      */
/* ------------------------------------------------------------------ */
function CurtainSection() {
  const reduced = useReducedMotion();
  const wrapRef = useRef<HTMLElement>(null);
  const leftRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);
  const [progressPct, setProgressPct] = useState(0);

  useEffect(() => {
    if (reduced) {
      setProgressPct(100);
      return;
    }

    let raf = 0;
    const update = () => {
      raf = 0;
      const wrap = wrapRef.current;
      if (!wrap) return;
      const rect = wrap.getBoundingClientRect();
      const scrollable = Math.max(1, rect.height - window.innerHeight);
      const raw = Math.max(0, Math.min(1, -rect.top / scrollable));
      const part = Math.max(0, Math.min(1, (raw - 0.05) / 0.74));
      // Smooth parting curve
      const eased = part * part * (3 - 2 * part);
      if (leftRef.current) leftRef.current.style.transform = `translate3d(${(-eased * 103).toFixed(2)}%,0,0)`;
      if (rightRef.current) rightRef.current.style.transform = `translate3d(${(eased * 103).toFixed(2)}%,0,0)`;

      const pct = Math.round(raw * 100);
      setProgressPct((prev) => (prev === pct ? prev : pct));
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [reduced]);

  const ctaOn = reduced || progressPct >= 86;

  if (reduced) {
    return (
      <section aria-label="Three principles revealed" className="border-y-2 border-ink bg-paper-deep py-16 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
          <SectionTag label="Behind the curtain" className="justify-center" />
          <div className="mt-6 flex flex-col items-center justify-center gap-2 sm:flex-row sm:gap-8">
            <span className="font-serif-display text-6xl font-semibold text-ink sm:text-7xl">Code.</span>
            <span className="font-serif-display text-6xl italic text-maroon sm:text-7xl">Craft.</span>
            <span className="font-serif-display text-6xl font-semibold text-forest sm:text-7xl">Ship.</span>
          </div>
          <div className="mt-8 flex justify-center">
            <PillLink to="/contact" variant="maroon" size="lg">Have a project like these in mind?</PillLink>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section ref={wrapRef} aria-label="Maroon curtain reveal" className="relative h-[270vh] bg-paper">
      <div className="sticky top-0 flex h-screen h-[100svh] flex-col items-center justify-center overflow-hidden border-y-2 border-ink bg-paper-deep">
        {/* Three words behind the curtains */}
        <div className="relative z-0 px-4 text-center">
          <p className="font-mono-label mb-4 text-[10px] text-ink/60 sm:mb-6 sm:text-xs">Behind the curtain</p>
          <div className="flex flex-col items-center justify-center gap-1 sm:flex-row sm:gap-8 lg:gap-14">
            <span className="font-serif-display text-[clamp(3.8rem,13vw,10.5rem)] font-semibold leading-[0.98] tracking-tight text-ink">Code.</span>
            <span className="font-serif-display text-[clamp(3.8rem,13vw,10.5rem)] italic leading-[0.98] tracking-tight text-maroon">Craft.</span>
            <span className="font-serif-display text-[clamp(3.8rem,13vw,10.5rem)] font-semibold leading-[0.98] tracking-tight text-forest">Ship.</span>
          </div>
          <p className="mx-auto mt-5 max-w-md font-serif-display text-base italic text-ink/75 sm:mt-8 sm:text-xl">
            Three promises printed on every commit I sign.
          </p>

          {/* CTA that turns on only at the end */}
          <div
            aria-hidden={!ctaOn}
            className={`mt-6 flex flex-col items-center gap-2 transition-all duration-500 ease-out sm:mt-8 ${
              ctaOn ? "pointer-events-auto translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
            }`}
          >
            <PillLink
              to="/contact"
              variant="maroon"
              size="lg"
              ariaLabel={ctaOn ? "Have a project like these in mind? Go to contact" : undefined}
            >
              Have a project like these in mind?
            </PillLink>
          </div>
        </div>

        {/* Left curtain */}
        <div
          ref={leftRef}
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-1/2 bg-maroon will-change-transform"
          aria-hidden="true"
        >
          <div className="absolute inset-3 border border-cream/20 sm:inset-6" />
          <div className="absolute inset-6 border border-dashed border-cream/20 sm:inset-10" />
          <div className="absolute inset-y-0 right-0 w-2 bg-ochre/80 sm:w-3" />
          <div className="absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 text-center sm:block">
            <p className="font-serif-display text-7xl font-semibold text-cream/90 lg:text-9xl">A.</p>
            <p className="mt-4 font-mono-label text-[10px] tracking-widest text-cream/70">Keep scrolling</p>
          </div>
        </div>

        {/* Right curtain */}
        <div
          ref={rightRef}
          className="pointer-events-none absolute inset-y-0 left-1/2 z-10 w-1/2 bg-maroon will-change-transform"
          aria-hidden="true"
        >
          <div className="absolute inset-3 border border-cream/20 sm:inset-6" />
          <div className="absolute inset-6 border border-dashed border-cream/20 sm:inset-10" />
          <div className="absolute inset-y-0 left-0 w-2 bg-ochre/80 sm:w-3" />
          <div className="absolute right-1/4 top-1/2 hidden translate-x-1/2 -translate-y-1/2 text-center md:block lg:right-1/2 lg:translate-x-1/2">
            <p className="font-serif-display text-4xl italic text-cream/85 lg:text-6xl">The end?</p>
            <p className="mt-2 font-mono-label text-[10px] tracking-widest text-cream/65">Part the curtain</p>
          </div>
        </div>

        {/* Progress meter — above curtains */}
        <div className="absolute bottom-6 left-1/2 z-30 flex -translate-x-1/2 items-center gap-3 rounded-full border-[1.5px] border-ink bg-cream px-4 py-2.5 shadow-[4px_4px_0_#261C16] sm:bottom-8 sm:gap-4 sm:px-5">
          <span className="hidden font-mono-label text-[10px] text-ink/70 sm:inline">Curtain</span>
          <div
            className="h-2 w-28 overflow-hidden rounded-full bg-paper-deep sm:w-44"
            role="progressbar"
            aria-valuenow={progressPct}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Curtain opening progress"
          >
            <div
              className="h-full w-full origin-left bg-maroon"
              style={{ transform: `scaleX(${progressPct / 100})` }}
            />
          </div>
          <span className="w-9 text-right font-mono text-xs font-semibold text-ink">{progressPct}%</span>
        </div>
      </div>
    </section>
  );
}

export function Work({ onPreview }: { onPreview: (slug: string) => void }) {
  const [role, setRole] = useState<string>(roleFilters[0]);
  const [stack, setStack] = useState<string>(stackFilters[0]);
  const [year, setYear] = useState<string>(yearFilters[0]);

  const filtered = useMemo(
    () =>
      projects.filter((p) => {
        if (role !== "All roles" && p.roleGroup !== role) return false;
        if (stack !== "All stacks" && !p.stackGroups.includes(stack)) return false;
        if (year !== "All years" && String(p.year) !== year) return false;
        return true;
      }),
    [role, stack, year]
  );

  const isFiltered = role !== roleFilters[0] || stack !== stackFilters[0] || year !== yearFilters[0];
  const filterKey = `${role}|${stack}|${year}`;

  const resetAll = () => {
    setRole(roleFilters[0]);
    setStack(stackFilters[0]);
    setYear(yearFilters[0]);
  };

  const filterRow = (
    label: string,
    options: readonly string[],
    value: string,
    setter: (v: string) => void,
    activeClass: string
  ) => (
    <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-4">
      <span className="w-14 shrink-0 font-mono-label text-[10px] text-ink/60">{label}</span>
      <div className="flex flex-wrap gap-2" role="group" aria-label={`Filter by ${label}`}>
        {options.map((opt) => {
          const active = value === opt;
          return (
            <button
              key={opt}
              type="button"
              aria-pressed={active}
              onClick={() => setter(opt)}
              className={`rounded-full border-[1.5px] px-3.5 py-2 text-xs font-semibold transition-all duration-200 sm:text-[13px] ${
                active ? `${activeClass} shadow-[3px_3px_0_#261C16]` : "border-ink/25 bg-paper text-ink/85 hover:border-ink hover:text-ink"
              }`}
            >
              {opt}
            </button>
          );
        })}
      </div>
    </div>
  );

  return (
    <div className="pt-[88px] sm:pt-[108px]">
      {/* Heading + filters */}
      <section className="pb-14 pt-8 sm:pt-12" aria-labelledby="work-page-title">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
          <SectionTag label="The archive · Vol. 2023–2026" />
          <div className="mt-4">
            <PixelHeading />
          </div>

          <div className="mt-6 flex flex-col justify-between gap-6 border-t border-ink/15 pt-7 lg:flex-row lg:items-end">
            <p className="max-w-2xl text-base leading-relaxed text-ink/80 sm:text-lg">
              {projects.length} selected builds from the last three years — a large-scale client website, an AI-powered chat application, and the Build-X site plus this portfolio. Filter by the lens you care about.
            </p>
            <AppLink
              to="/contact"
              className="inline-flex items-center gap-2 self-start rounded-full bg-forest px-5 py-2.5 text-xs font-semibold text-cream transition-colors hover:bg-maroon"
            >
              Commission something new →
            </AppLink>
          </div>

          {/* Filter console */}
          <div className="mt-10 rounded-2xl border-[1.5px] border-ink bg-cream p-4 hard-shadow-sm sm:p-6">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-ink/15 pb-3">
              <p className="inline-flex items-center gap-2 font-mono-label text-[10px] text-ink/75">
                <SlidersHorizontal className="h-3.5 w-3.5 text-maroon" /> Filter the shelf
              </p>
              <div className="flex items-center gap-3">
                <span aria-live="polite" className="text-xs font-medium text-ink/75">
                  Showing <strong className="text-maroon">{filtered.length}</strong> of {projects.length}
                </span>
                {isFiltered && (
                  <PillButton size="sm" variant="maroon" onClick={resetAll}>
                    Reset filters
                  </PillButton>
                )}
              </div>
            </div>

            <div className="space-y-3">
              {filterRow("Role", roleFilters, role, setRole, "border-ink bg-maroon text-cream")}
              {filterRow("Stack", stackFilters, stack, setStack, "border-ink bg-forest text-cream")}
              {filterRow("Year", yearFilters, year, setYear, "border-ink bg-ink text-cream")}
            </div>
          </div>

          {/* Cards grid — gentle non-blank fade on every filter change */}
          <div className="mt-12 min-h-[420px]">
            {filtered.length > 0 ? (
              <div key={filterKey} className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
                {filtered.map((p, idx) => (
                  <div
                    key={p.slug}
                    style={{ "--i": idx } as React.CSSProperties}
                    className="filter-enter h-full"
                  >
                    <ProjectCard project={p} index={projects.findIndex((orig) => orig.slug === p.slug)} onPreview={onPreview} />
                  </div>
                ))}
              </div>
            ) : (
              <div className="filter-enter flex min-h-[360px] flex-col items-center justify-center rounded-2xl border-[1.5px] border-dashed border-ink/40 bg-cream/70 p-8 text-center">
                <p className="font-serif-display text-3xl font-semibold text-ink">Nothing on that exact shelf yet.</p>
                <p className="mt-3 max-w-md text-sm text-ink/75">
                  No project matches <strong>{role}</strong> + <strong>{stack}</strong> + <strong>{year}</strong> together. Try broadening one filter or reset the shelf.
                </p>
                <div className="mt-6">
                  <PillButton onClick={resetAll} variant="maroon">Show all {projects.length} case studies</PillButton>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Pinned maroon curtain */}
      <CurtainSection />

      {/* Bottom CTA banner */}
      <section id="have-a-project" className="relative overflow-hidden bg-paper py-20 sm:py-28" aria-labelledby="idea-banner-title">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-10">
          {/* Mini tilted gallery above banner */}
          <div className="mb-10 grid grid-cols-1 gap-3 min-[480px]:grid-cols-3 sm:gap-4" aria-hidden="true">
            {projects.map((p, i) => (
              <div
                key={p.slug}
                className={`overflow-hidden rounded-xl border-[1.5px] border-ink bg-cream p-1.5 shadow-[4px_4px_0_rgba(38,28,22,0.2)] ${i % 2 === 0 ? "-rotate-2" : "rotate-2"}`}
              >
                <img
                  src={p.image}
                  alt=""
                  width={400}
                  height={300}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/3] w-full rounded-md object-cover"
                />
              </div>
            ))}
          </div>

          <Reveal className="text-center">
            <div className="mx-auto max-w-4xl rounded-[28px] border-2 border-ink bg-maroon px-6 py-10 text-cream hard-shadow sm:px-12 sm:py-14">
              <p className="font-mono-label text-[10px] text-ochre sm:text-xs">Next on the shelf could be yours</p>
              <h2 id="idea-banner-title" className="mt-4 font-serif-display text-[clamp(2.1rem,5.4vw,4.6rem)] font-medium leading-[1.05] tracking-tight">
                Have a project like these <em className="font-normal italic text-ochre">in mind?</em>
              </h2>
              <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-paper/85 sm:text-base">
                Tell me what you’re building in four quick steps — no long RFP required. I’ll reply with thoughts, timeline and next steps.
              </p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                <PillLink to="/contact" variant="primary" size="lg">
                  Build a 4-step brief <ArrowDown className="hidden h-4 w-4 -rotate-90 sm:inline" />
                </PillLink>
                <PillLink to="/about" variant="outline-light" size="lg">
                  Meet Aashish first
                </PillLink>
              </div>
              <p className="mt-6 inline-flex items-center gap-1.5 font-mono text-[10px] text-cream/70">
                <Play className="h-3 w-3 fill-current" /> Every case study above also has an interactive live prototype.
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
