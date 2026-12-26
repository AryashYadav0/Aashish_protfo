import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Play, Quote } from "lucide-react";
import { projects } from "../data/portfolio";
import { AppLink, MaskedWords, PillButton, PillLink, Reveal, SectionTag } from "../components/ui";

export function ProjectDetail({
  slug,
  onPreview,
}: {
  slug: string;
  onPreview: (slug: string) => void;
}) {
  const idx = projects.findIndex((p) => p.slug === slug);
  const project = idx >= 0 ? projects[idx] : null;

  if (!project) {
    return (
      <div className="mx-auto flex min-h-[80svh] max-w-xl flex-col items-center justify-center px-4 pt-28 text-center">
        <p className="font-mono-label text-xs text-maroon">404 · Missing page</p>
        <h1 className="mt-4 font-serif-display text-4xl font-semibold text-ink sm:text-5xl">This chapter isn’t on the shelf.</h1>
        <p className="mt-4 text-ink/75">The case study you were looking for may have moved. The five featured builds are right here.</p>
        <div className="mt-8">
          <PillLink to="/work" variant="primary" size="lg">
            <ArrowLeft className="h-4 w-4" /> Back to all work
          </PillLink>
        </div>
      </div>
    );
  }

  const next = projects[(idx + 1) % projects.length];
  const others = projects.filter((p) => p.slug !== project.slug);
  const num = String(idx + 1).padStart(2, "0");

  return (
    <article className="pt-[92px] sm:pt-[112px]">
      {/* Case hero */}
      <header className="pb-12 pt-8 sm:pb-16 sm:pt-12">
        <div className="mx-auto max-w-[1340px] px-4 sm:px-6 lg:px-10">
          <AppLink to="/work" className="group inline-flex items-center gap-2 font-mono text-xs font-medium text-ink/75 hover:text-maroon">
            <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-1" /> All case studies
          </AppLink>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <span className="rounded-md border-[1.5px] border-ink bg-maroon px-3 py-1.5 font-mono text-xs font-semibold text-cream">
              CASE {num} / {String(projects.length).padStart(2, "0")}
            </span>
            <span className="font-mono-label text-[11px] text-ink/70">{project.role}</span>
            <span className="text-ink/30">·</span>
            <span className="font-mono text-xs font-medium text-forest">{project.year}</span>
          </div>

          <MaskedWords
            className="mt-5 font-serif-display text-[clamp(3rem,9vw,7.8rem)] font-medium leading-[0.98] tracking-[-0.03em] text-ink"
            segments={project.title.split(" ").map((w) => ({ text: w }))}
            immediate
          />
          <p className="mt-4 font-serif-display text-2xl italic text-maroon sm:text-3xl lg:text-4xl">{project.subtitle}</p>
          <p className="mt-6 max-w-3xl text-base leading-relaxed text-ink/80 sm:text-lg lg:text-xl">{project.summary}</p>

          <div className="mt-8 flex flex-wrap gap-3">
            <PillButton onClick={() => onPreview(project.slug)} variant="maroon" size="lg">
              <Play className="h-4 w-4 fill-current" /> Launch live prototype
            </PillButton>
            <PillLink to="/contact" variant="outline" size="lg">
              Build something similar <ArrowUpRight className="h-4 w-4" />
            </PillLink>
          </div>

          {/* Facts ledger */}
          <dl className="mt-12 grid grid-cols-1 gap-6 rounded-2xl border-[1.5px] border-ink bg-cream p-6 hard-shadow-sm sm:grid-cols-2 lg:grid-cols-12 lg:p-7">
            <div className="lg:col-span-3">
              <dt className="font-mono-label text-[10px] text-maroon">My role</dt>
              <dd className="mt-2 font-semibold text-ink">{project.role}</dd>
            </div>
            <div className="lg:col-span-3">
              <dt className="font-mono-label text-[10px] text-maroon">Timeline</dt>
              <dd className="mt-2 text-sm font-medium text-ink">{project.duration}</dd>
            </div>
            <div className="lg:col-span-6">
              <dt className="font-mono-label text-[10px] text-maroon">Client / Domain</dt>
              <dd className="mt-2 text-sm font-medium text-ink">{project.client}</dd>
            </div>
            <div className="sm:col-span-2 lg:col-span-12 lg:border-t lg:border-ink/10 lg:pt-5">
              <dt className="font-mono-label text-[10px] text-forest">Stack used</dt>
              <dd className="mt-2.5 flex flex-wrap gap-2">
                {project.stack.map((s) => (
                  <span key={s} className="rounded-full border border-ink/25 bg-paper px-3 py-1 font-mono text-xs text-ink">{s}</span>
                ))}
              </dd>
            </div>
          </dl>
        </div>
      </header>

      {/* Showcase hero at 2x */}
      <section className="pb-16 sm:pb-24" aria-label="Showcase hero">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
          <figure className="overflow-hidden rounded-2xl border-2 border-ink bg-cream p-2.5 hard-shadow sm:rounded-3xl sm:p-4">
            <div className="flex items-center justify-between px-2 pb-2.5 pt-1 font-mono text-[10px] text-ink/65 sm:pb-3">
              <span className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-maroon" />
                <span className="h-2.5 w-2.5 rounded-full bg-ochre" />
                <span className="h-2.5 w-2.5 rounded-full bg-forest" />
              </span>
              <span>SHOWCASE · 2× SOURCE LOADED FOR RETINA SCREENS</span>
            </div>
            <div className="overflow-hidden rounded-xl border border-ink/20">
              <img
                src={project.image}
                srcSet={`${project.image} 800w, ${project.image2x} 1600w`}
                sizes="(max-width: 1400px) 94vw, 1300px"
                width={1600}
                height={1200}
                fetchPriority="high"
                decoding="async"
                alt={`${project.title} hero showcase plate`}
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </figure>
        </div>
      </section>

      {/* Problem */}
      <section className="py-14 sm:py-20" aria-labelledby="problem-title">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5">
              <SectionTag label="Chapter 01 · The problem" />
              <h2 id="problem-title" className="mt-4 font-serif-display text-4xl font-medium leading-tight text-ink sm:text-5xl">
                What wasn’t <em className="font-normal italic text-maroon">working.</em>
              </h2>
            </div>
            <div className="lg:col-span-7">
              <p className="font-serif-display text-xl leading-relaxed text-ink sm:text-2xl sm:leading-relaxed">{project.problemIntro}</p>
              <ul className="mt-8 space-y-4">
                {project.problemPoints.map((point, i) => (
                  <Reveal key={point} className="flex items-start gap-4 rounded-2xl border-[1.5px] border-ink bg-cream p-5 shadow-[4px_4px_0_rgba(109,38,40,0.22)]" delay={i * 70}>
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-maroon font-mono text-xs font-bold text-cream">
                      {i + 1}
                    </span>
                    <p className="pt-1 text-sm leading-relaxed text-ink/85 sm:text-base">{point}</p>
                  </Reveal>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Approach */}
      <section className="border-y-2 border-ink bg-paper-deep/65 py-16 sm:py-24" aria-labelledby="approach-title">
        <div className="mx-auto max-w-[1340px] px-4 sm:px-6 lg:px-10">
          <div className="max-w-3xl">
            <SectionTag label="Chapter 02 · The approach" />
            <h2 id="approach-title" className="mt-4 font-serif-display text-4xl font-medium leading-tight text-ink sm:text-5xl">
              How we <em className="font-normal italic text-forest">built it.</em>
            </h2>
            <p className="mt-5 text-base leading-relaxed text-ink/80 sm:text-lg">{project.approachIntro}</p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-8">
              {project.approachSteps.map((s, i) => (
                <Reveal key={s.title} delay={i * 70} className="h-full">
                  <div className="flex h-full flex-col rounded-2xl border-[1.5px] border-ink bg-cream p-6 hard-shadow-sm">
                    <span className="font-mono text-3xl font-semibold text-maroon">{String(i + 1).padStart(2, "0")}</span>
                    <h3 className="mt-4 font-serif-display text-2xl font-semibold leading-snug text-ink">{s.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-ink/80">{s.detail}</p>
                  </div>
                </Reveal>
              ))}
            </div>

            <div className="lg:col-span-4">
              <div className="lg:sticky lg:top-28">
                <figure className="rotate-1 rounded-2xl border-[1.5px] border-ink bg-cream p-3 hard-shadow sm:p-4">
                  <img
                    src={project.tallImage}
                    width={720}
                    height={900}
                    loading="lazy"
                    decoding="async"
                    alt={`${project.title} detail portrait crop`}
                    className="aspect-[4/5] w-full rounded-lg border border-ink/15 object-cover"
                  />
                  <figcaption className="mt-3 px-1 text-xs leading-relaxed text-ink/75">
                    <span className="font-serif-display italic text-sm text-ink">Detail study.</span> {project.galleryNotes[1]}
                  </figcaption>
                </figure>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Outcome */}
      <section className="bg-forest py-16 text-cream sm:py-24" aria-labelledby="outcome-title">
        <div className="mx-auto max-w-[1340px] px-4 sm:px-6 lg:px-10">
          <SectionTag label="Chapter 03 · The outcome" number="03" dark />
          <div className="mt-4 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <h2 id="outcome-title" className="font-serif-display text-4xl font-medium leading-tight text-cream sm:text-5xl lg:col-span-7">
              Results that <em className="font-normal italic text-ochre">mattered.</em>
            </h2>
            <p className="text-base leading-relaxed text-paper/85 sm:text-lg lg:col-span-5">{project.outcomeIntro}</p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-3">
            {project.metrics.map((m, i) => (
              <Reveal key={m.label} delay={i * 90}>
                <div className="h-full rounded-2xl border-[1.5px] border-cream/30 bg-forest-deep p-6 sm:p-8">
                  <p className="font-serif-display text-5xl font-semibold tracking-tight text-ochre sm:text-6xl">{m.value}</p>
                  <p className="mt-4 text-sm leading-relaxed text-cream/85 sm:text-base">{m.label}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <figure className="mt-12 rounded-2xl border-[1.5px] border-ink bg-cream p-6 text-ink hard-shadow sm:p-10">
            <Quote className="h-8 w-8 text-maroon" aria-hidden="true" />
            <blockquote className="mt-4 font-serif-display text-2xl italic leading-snug text-ink sm:text-3xl lg:text-4xl">
              “{project.quote.text}”
            </blockquote>
            <figcaption className="mt-6 flex flex-wrap items-center gap-3 border-t border-ink/15 pt-4 text-sm">
              <span className="font-semibold text-ink">{project.quote.author}</span>
              <span className="text-ink/40">·</span>
              <span className="text-ink/70">{project.quote.role}</span>
            </figcaption>
          </figure>

          {/* Two detail plates */}
          <div className="mt-12 grid grid-cols-1 items-start gap-6 md:grid-cols-12">
            <figure className="rounded-xl border-[1.5px] border-ink bg-cream p-2.5 shadow-[5px_5px_0_rgba(0,0,0,0.2)] md:col-span-7">
              <img
                src={project.image2x}
                width={1600}
                height={1200}
                loading="lazy"
                decoding="async"
                alt={`${project.title} wide scene`}
                className="aspect-[16/10] w-full rounded-lg object-cover"
              />
              <figcaption className="px-2 pb-1 pt-3 text-xs text-ink/75">
                <strong className="font-mono text-[10px] text-maroon">FIG. 01</strong> · {project.galleryNotes[0]}
              </figcaption>
            </figure>
            <div className="rounded-xl border-[1.5px] border-cream/30 bg-forest-deep p-6 text-cream md:col-span-5">
              <p className="font-mono-label text-[10px] text-ochre">Want to feel it instead of just looking?</p>
              <p className="mt-3 font-serif-display text-2xl font-semibold leading-snug">Run the {project.title} prototype right in your browser.</p>
              <p className="mt-3 text-sm leading-relaxed text-paper/80">
                No sign-up, no iframe to a broken URL — a compact interactive model of {project.subtitle.toLowerCase()}, running locally.
              </p>
              <div className="mt-6 flex items-center gap-2 text-xs text-[#8FC4A4]">
                <Check className="h-4 w-4" /> Works on mobile & desktop · respects reduced motion
              </div>
              <div className="mt-6">
                <PillButton onClick={() => onPreview(project.slug)} variant="maroon">
                  <Play className="h-3.5 w-3.5 fill-current" /> Open live prototype
                </PillButton>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Next project card */}
      <section className="bg-paper py-16 sm:py-24" aria-labelledby="next-project-title">
        <div className="mx-auto max-w-[1340px] px-4 sm:px-6 lg:px-10">
          <AppLink
            to={`/work/${next.slug}`}
            className="group grid grid-cols-1 overflow-hidden rounded-[26px] border-2 border-ink bg-cream hard-shadow transition-transform duration-300 hover:-translate-y-1 lg:grid-cols-12"
          >
            <div className="flex flex-col justify-between p-6 sm:p-10 lg:col-span-7 lg:p-12">
              <div>
                <p className="font-mono-label text-xs text-maroon">
                  Next project · {String(((idx + 1) % projects.length) + 1).padStart(2, "0")} of {String(projects.length).padStart(2, "0")}
                </p>
                <h2 id="next-project-title" className="mt-4 font-serif-display text-[clamp(2.4rem,6vw,5.2rem)] font-semibold leading-[1] tracking-tight text-ink transition-colors group-hover:text-maroon">
                  {next.title}
                </h2>
                <p className="mt-4 font-serif-display text-xl italic text-ink/75 sm:text-2xl">{next.subtitle}</p>
              </div>
              <div className="mt-8 inline-flex items-center gap-3 font-semibold text-ink">
                <span className="flex h-12 w-12 items-center justify-center rounded-full border-[1.5px] border-ink bg-maroon text-cream transition-transform duration-300 group-hover:translate-x-2 group-hover:bg-forest">
                  <ArrowRight className="h-5 w-5" />
                </span>
                <span>Turn the page</span>
              </div>
            </div>

            <div className="overflow-hidden border-t-2 border-ink bg-paper lg:col-span-5 lg:border-l-2 lg:border-t-0">
              <img
                src={next.image}
                srcSet={`${next.image} 800w, ${next.image2x} 1600w`}
                sizes="(max-width: 1024px) 92vw, 40vw"
                width={800}
                height={600}
                loading="lazy"
                decoding="async"
                alt={`${next.title} preview`}
                className="aspect-[4/3] h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
              />
            </div>
          </AppLink>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
            <p className="font-mono-label text-[10px] text-ink/60">Or jump straight to another chapter</p>
            <div className="flex flex-wrap gap-2">
              {others.map((o) => (
                <AppLink
                  key={o.slug}
                  to={`/work/${o.slug}`}
                  className="rounded-full border border-ink/25 bg-cream px-3.5 py-2 text-xs font-medium text-ink transition-colors hover:border-maroon hover:text-maroon"
                >
                  {o.title}
                </AppLink>
              ))}
            </div>
          </div>
        </div>
      </section>
    </article>
  );
}
