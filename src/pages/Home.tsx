import { ArrowRight, ArrowUpRight, Sparkles } from "lucide-react";
import { profiles, projects, services } from "../data/portfolio";
import { OriginalPortrait } from "../components/OriginalPortrait";
import { ProjectCard } from "../components/ProjectCard";
import { Starfield } from "../components/Starfield";
import { AppLink, BookplateSeal, MaskedWords, PillLink, Reveal, SectionTag } from "../components/ui";

function ManifestoStrip() {
  return (
    <section className="relative border-y-2 border-ink bg-paper-deep py-12 sm:py-16" aria-label="Manifesto">
      {/* Hand-drawn uneven ink rules */}
      <svg viewBox="0 0 1440 18" preserveAspectRatio="none" className="pointer-events-none absolute -top-[9px] left-0 h-5 w-full text-ink" aria-hidden="true">
        <path d="M0 10 C 180 3, 340 15, 540 8 S 900 14, 1120 6 S 1330 12, 1440 9" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <SectionTag label="The house rules" />
          <p className="font-serif-display text-lg italic text-maroon sm:text-xl">“Four words taped above my monitor.”</p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {[
            { word: "Code.", color: "text-ink", text: "Readable, strictly typed React that a teammate can pick up at 2 a.m. without cursing.", rot: "-rotate-1" },
            { word: "Build.", color: "text-ink", text: "Real systems, real APIs, real edge cases. Demos are nice; shipped software is better.", rot: "rotate-1" },
            { word: "Innovate.", color: "text-maroon", text: "New tools earn their place when they solve a human problem — not just a headline.", rot: "-rotate-1" },
            { word: "Grow.", color: "text-forest", text: "Ship, measure, listen, refine. Every release is a draft for a better next chapter.", rot: "rotate-1" },
          ].map((item) => (
            <div key={item.word} className={`${item.rot} rounded-2xl border-[1.5px] border-ink/25 bg-cream p-5 shadow-[4px_4px_0_rgba(38,28,22,0.14)]`}>
              <div className="flex items-center justify-between">
                <p className={`font-serif-display text-3xl font-semibold tracking-tight sm:text-4xl ${item.color}`}>{item.word}</p>
                <svg viewBox="0 0 28 28" className="h-6 w-6 text-ink/50" aria-hidden="true">
                  <path d="M14 2 L15.5 11 L25 8 L18 14 L26 21 L16.5 17 L14 27 L11.5 17 L2 21 L10 14 L3 8 L12.5 11 Z" fill="currentColor" />
                </svg>
              </div>
              <svg viewBox="0 0 200 10" className="mt-3 h-2.5 w-3/4 text-terra" aria-hidden="true">
                <path d="M2 6 Q 50 1, 100 5 T 198 4" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
              </svg>
              <p className="mt-3 text-sm leading-relaxed text-ink/80">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function MaroonChaptersBand({ onPreview }: { onPreview: (slug: string) => void }) {
  return (
    <section className="bg-maroon py-16 text-cream sm:py-20" aria-labelledby="chapters-heading">
      <div className="mx-auto max-w-[1480px] px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-5 border-b border-cream/25 pb-8 md:flex-row md:items-end">
          <div>
            <SectionTag label={`${projects.length} chapters · one shelf`} number="01" dark />
            <h2 id="chapters-heading" className="mt-4 font-serif-display text-4xl font-medium tracking-tight text-cream sm:text-5xl lg:text-6xl">
              Pick a spine to <em className="font-normal italic text-ochre">open.</em>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-paper/85 sm:text-base">
            {projects.length} selected builds from client work and product engineering — each with a working interactive prototype.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 min-[460px]:grid-cols-2 lg:grid-cols-3">
          {projects.map((p, i) => (
            <Reveal
              key={p.slug}
              as="article"
              startRot={i % 2 === 0 ? -3 : 3}
              endRot={0}
              delay={i * 65}
              className="h-full"
            >
              <div className="group flex h-full flex-col justify-between rounded-2xl border-[1.5px] border-cream/30 bg-maroon-deep p-5 transition-all duration-300 hover:-translate-y-1.5 hover:border-cream hover:bg-[#491719] hover:shadow-[6px_6px_0_#F2ECE1]">
                <AppLink to={`/work/${p.slug}`} className="block">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-4xl font-semibold tracking-tight text-ochre sm:text-5xl">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="flex h-12 w-12 items-center justify-center rounded-full border border-cream/35 font-serif-display text-lg text-cream">
                      {p.monogram}
                    </span>
                  </div>
                  <p className="mt-6 font-mono-label text-[10px] text-cream/70">{p.year} · {p.roleGroup}</p>
                  <h3 className="mt-2 font-serif-display text-2xl font-semibold leading-tight text-cream">
                    {p.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-cream/75">{p.subtitle}</p>
                </AppLink>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-cream/20 pt-4 text-xs">
                  <AppLink to={`/work/${p.slug}`} className="font-semibold text-cream underline-offset-4 hover:underline">
                    Case study →
                  </AppLink>
                  <button
                    type="button"
                    onClick={() => onPreview(p.slug)}
                    className="rounded-full border border-cream/40 px-2.5 py-1 text-[10px] font-medium text-cream transition-colors hover:bg-cream hover:text-maroon"
                  >
                    Try live
                  </button>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Home({ onPreview, portraitSrc }: {
  onPreview: (slug: string) => void;
  portraitSrc: string | null;
}) {
  return (
    <>
      {/* 1. Full-screen hero on paper */}
      <section className="relative flex min-h-screen min-h-[100svh] flex-col justify-between overflow-hidden pt-[92px] sm:pt-[110px]">
        <Starfield />

        {/* Registration marks for print-plate feel */}
        <div className="pointer-events-none relative z-10 mx-auto hidden w-full max-w-[1480px] items-center justify-between px-10 font-mono text-xs text-ink/45 lg:flex" aria-hidden="true">
          <span>+ PLATE 01 · WARM PAPER</span>
          <span>INKS: COCOA / MAROON / FOREST +</span>
        </div>

        <div className="relative z-10 mx-auto w-full max-w-[1080px] px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
          <div className="-rotate-[1.3deg] rounded-[24px] border-2 border-ink bg-cream p-5 shadow-[10px_10px_0_#261C16] sm:rounded-[30px] sm:p-9 lg:p-12 lg:shadow-[12px_12px_0_#261C16]">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b-[1.5px] border-ink/15 pb-4">
              <div className="flex items-center gap-2.5 font-mono-label text-[10px] text-ink/75 sm:text-[11px]">
                <span className="inline-block h-2.5 w-2.5 rounded-full bg-forest" />
                <span>Aashish Mandal · Frontend Developer</span>
                <span className="hidden text-ink/40 sm:inline">/</span>
                <span className="hidden sm:inline">New Delhi, India</span>
              </div>
              <span className="rounded-full border border-maroon/40 bg-paper px-3 py-1 font-mono text-[9px] font-semibold text-maroon sm:text-[10px]">
                Available for select projects
              </span>
            </div>

            <MaskedWords
              className="mt-6 font-serif-display text-[clamp(2.35rem,6.3vw,5.4rem)] font-medium leading-[1.04] tracking-[-0.025em] text-ink"
              step={68}
              baseDelay={140}
              segments={[
                { text: "A" },
                { text: "persistent," },
                { text: "almost", className: "italic font-normal text-maroon" },
                { text: "obsessive", className: "italic font-normal text-maroon" },
                { text: "need" },
                { text: "to" },
                { text: "build" },
                { text: "things.", className: "text-forest" },
              ]}
            />

            <p className="fade-up mt-6 max-w-2xl text-base leading-relaxed text-ink/80 sm:text-lg lg:text-xl" style={{ "--d": "620ms" } as React.CSSProperties}>
              I’m {profiles.name}, a {profiles.role.toLowerCase()} with 2+ years of experience building responsive, scalable interfaces in React.js, Next.js and TypeScript — reusable components, REST APIs and performance that holds up on real devices.
            </p>

            <div className="fade-up mt-8 flex flex-wrap items-center gap-3 sm:gap-4" style={{ "--d": "760ms" } as React.CSSProperties}>
              <PillLink to="/work" variant="primary" size="lg">
                Selected work <ArrowRight className="h-4 w-4 sm:h-5 sm:w-5" />
              </PillLink>
              <PillLink to="/about" variant="outline" size="lg">
                About my practice
              </PillLink>
              <AppLink
                to="/contact"
                className="group inline-flex items-center gap-1 px-2 py-2 font-semibold text-maroon underline-offset-4 hover:underline"
              >
                Or start a brief <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </AppLink>
            </div>

            <div className="fade-up mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-dashed border-ink/25 pt-5 text-xs text-ink/65" style={{ "--d": "880ms" } as React.CSSProperties}>
              <span className="font-mono-label text-[10px]">React.js · Next.js · TypeScript · Tailwind CSS</span>
              <span className="font-serif-display italic text-sm text-ink/80">“Move the mouse — the starfield leans in.”</span>
            </div>
          </div>
        </div>

        <div className="relative z-10 mx-auto flex w-full max-w-[1480px] items-center justify-between px-4 pb-6 sm:px-6 lg:px-10">
          <button
            type="button"
            onClick={() => document.getElementById("chapters")?.scrollIntoView({ behavior: "smooth" })}
            className="group inline-flex items-center gap-2 rounded-full border border-ink/25 bg-cream/95 px-4 py-2 font-mono text-[10px] text-ink transition-colors hover:border-maroon hover:text-maroon"
          >
            <span className="inline-block animate-bounce">↓</span> Scroll to open the chapters
          </button>
          <BookplateSeal className="hidden h-20 w-20 sm:block" color="#2C4B3B" label="AM" />
        </div>
      </section>

      <ManifestoStrip />

      {/* Anchor for hero scroll cue */}
      <div id="chapters" className="scroll-mt-20" />
      <MaroonChaptersBand onPreview={onPreview} />

      {/* Selected Work image-led cards settling from tilt */}
      <section className="bg-paper py-16 sm:py-24" aria-labelledby="selected-work-title">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <SectionTag label="Selected work" number="02" />
              <h2 id="selected-work-title" className="mt-4 max-w-2xl font-serif-display text-4xl font-medium leading-[1.06] tracking-tight text-ink sm:text-5xl lg:text-6xl">
                Built with care. <em className="font-normal italic text-forest">Measured in outcomes.</em>
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-ink/75 sm:text-base">
              Every project below opens a full case study — problem, approach, architecture trade-offs and results — plus a working interactive prototype.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2 lg:gap-10">
            {projects.slice(0, 2).map((p, i) => (
              <Reveal
                key={p.slug}
                as="div"
                startRot={i % 2 === 0 ? -4.5 : 4.5}
                endRot={i % 2 === 0 ? -0.5 : 0.5}
                delay={i * 90}
                className={i % 2 === 1 ? "md:mt-12" : ""}
              >
                <ProjectCard project={p} index={i} onPreview={onPreview} />
              </Reveal>
            ))}
          </div>

          {/* 5th project wide showcase */}
          <div className="mt-8 lg:mt-12">
            <Reveal startRot={3} endRot={0}>
              <div className="grid grid-cols-1 gap-6 rounded-2xl border-[1.5px] border-ink bg-forest p-4 text-cream hard-shadow sm:p-6 lg:grid-cols-12 lg:items-center lg:p-8">
                <AppLink to={`/work/${projects[2].slug}`} className="group block overflow-hidden rounded-xl border-[1.5px] border-ink bg-cream lg:col-span-7">
                  <img
                    src={projects[2].image}
                    srcSet={`${projects[2].image} 800w, ${projects[2].image2x} 1600w`}
                    sizes="(max-width: 1024px) 92vw, 56vw"
                    width={800}
                    height={600}
                    loading="lazy"
                    decoding="async"
                    alt={`${projects[2].title} website and portfolio showcase`}
                    className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-[1.035]"
                  />
                </AppLink>
                <div className="lg:col-span-5">
                  <p className="font-mono-label text-[10px] text-ochre">Case 03 · {projects[2].year} · {projects[2].role}</p>
                  <h3 className="mt-3 font-serif-display text-3xl font-semibold text-cream sm:text-4xl">{projects[2].title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-paper/85 sm:text-base">{projects[2].summary}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {projects[2].stack.slice(0, 4).map((s) => (
                      <span key={s} className="rounded-full border border-cream/30 px-2.5 py-1 font-mono text-[10px] text-cream/90">{s}</span>
                    ))}
                  </div>
                  <div className="mt-7 flex flex-wrap gap-3">
                    <PillLink to={`/work/${projects[2].slug}`} variant="primary" size="sm" className="border-cream/30">
                      Read Build-X case <ArrowRight className="h-4 w-4" />
                    </PillLink>
                    <button
                      type="button"
                      onClick={() => onPreview(projects[4].slug)}
                      className="rounded-full border-[1.5px] border-cream px-4 py-2.5 text-xs font-semibold text-cream transition-colors hover:bg-cream hover:text-forest"
                    >
                      Try 6-language demo
                    </button>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          <div className="mt-10 flex justify-center">
            <PillLink to="/work" variant="maroon" size="lg">
              Open the full work shelf <ArrowRight className="h-5 w-5" />
            </PillLink>
          </div>
        </div>
      </section>

      <section className="border-y-2 border-ink bg-cream py-16 sm:py-24" aria-labelledby="home-about-title">
        <div className={`mx-auto grid grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:px-10 ${portraitSrc ? "max-w-[1340px] lg:grid-cols-12 lg:gap-16" : "max-w-4xl"}`}>
          {portraitSrc && <div className="lg:col-span-6">
            <Reveal startRot={-5} endRot={-1.6}>
              <OriginalPortrait src={portraitSrc} />
            </Reveal>
          </div>}

          <div className={portraitSrc ? "lg:col-span-6" : ""}>
            <SectionTag label="A short introduction" number="03" />
            <h2 id="home-about-title" className="mt-4 font-serif-display text-4xl font-medium leading-[1.08] tracking-tight text-ink sm:text-5xl">
              Part designer’s eye, part <em className="font-normal italic text-maroon">engineering discipline.</em>
            </h2>
            <div className="mt-5 space-y-4 text-base leading-relaxed text-ink/80">
              <p>
                My love for building started with “Code. Build. Innovate. Grow.” pinned above my desk and a well-thumbed stack beside it: React, System Design and DSA. They are still the corners of how I work.
              </p>
              <p>
                Today I build responsive, production-facing interfaces for product teams — reusable components, REST API integration and performance budgets that survive real devices.
              </p>
            </div>

            <div className="mt-7 grid grid-cols-3 gap-3">
              {[
                { v: "2+", l: "Years building web interfaces" },
                { v: "03", l: "Selected case studies" },
                { v: "3", l: "Teams I have shipped with" },
              ].map((s) => (
                <div key={s.l} className="rounded-xl border-[1.5px] border-ink bg-paper p-3 sm:p-4">
                  <p className="font-serif-display text-2xl font-semibold text-maroon sm:text-3xl">{s.v}</p>
                  <p className="mt-1 text-[11px] leading-snug text-ink/70 sm:text-xs">{s.l}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <PillLink to="/about" variant="primary">
                More about me <ArrowUpRight className="h-4 w-4" />
              </PillLink>
              <PillLink to="/contact" variant="outline">
                Let’s collaborate
              </PillLink>
            </div>
          </div>
        </div>
      </section>

      {/* Practice / what I bring */}
      <section className="bg-paper py-16 sm:py-24" aria-labelledby="services-title">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <SectionTag label="How I help" number="04" />
              <h2 id="services-title" className="mt-4 font-serif-display text-3xl font-medium tracking-tight text-ink sm:text-5xl">
                Three things I bring to a team.
              </h2>
            </div>
            <p className="inline-flex items-center gap-2 text-xs font-medium text-forest">
              <Sparkles className="h-4 w-4" /> Craft + engineering, never one without the other
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {services.map((s, i) => (
              <Reveal key={s.num} delay={i * 90} className="h-full">
                <div className="flex h-full flex-col rounded-2xl border-[1.5px] border-ink bg-cream p-6 shadow-[6px_6px_0_#2C4B3B] sm:p-7">
                  <p className="font-serif-display text-4xl italic text-maroon">{s.num}</p>
                  <h3 className="mt-4 font-serif-display text-2xl font-semibold text-ink sm:text-3xl">{s.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink/80 sm:text-base">{s.body}</p>
                  <div className="mt-auto flex flex-wrap gap-2 pt-6">
                    {s.tags.map((t) => (
                      <span key={t} className="rounded-full bg-paper px-2.5 py-1 font-mono text-[10px] text-ink/80">{t}</span>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
