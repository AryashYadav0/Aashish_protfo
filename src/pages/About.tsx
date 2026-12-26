import { useState } from "react";
import { Award, Check, Copy, GraduationCap } from "lucide-react";
import {
  certifications,
  education,
  skillsLedger,
  timeline,
} from "../data/portfolio";
import { HangingPortrait } from "../components/HangingPortrait";
import { OriginalPhotoPicker, portraitAlt } from "../components/OriginalPortrait";
import type { PortraitState } from "../hooks/usePortrait";
import { SkillWave } from "../components/SkillWave";
import { TerminalBio } from "../components/TerminalBio";
import { MaskedWords, PillLink, Reveal, SectionTag } from "../components/ui";

function levelBadgeClass(level: string): string {
  if (level === "Daily driver" || level === "Craft level" || level === "Obsessive" || level === "Non-negotiable") {
    return "bg-forest text-cream border-forest";
  }
  if (level === "Production" || level === "Strong") return "bg-maroon text-cream border-maroon";
  return "bg-paper text-ink/80 border-ink/25";
}

export function About({ portrait }: { portrait: PortraitState }) {
  const [openCert, setOpenCert] = useState<string | null>(certifications[0].id);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const copyCredential = async (id: string) => {
    try {
      await navigator.clipboard.writeText(id);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId(null), 1800);
    } catch {
      setCopiedId(null);
    }
  };

  return (
    <div className="pt-[88px] sm:pt-[108px]">
      {/* Intro */}
      <section className="border-b border-ink/15 pb-12 pt-10 sm:pb-16 sm:pt-14">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
          <SectionTag label="About Aashish · Chapter zero" />
          <MaskedWords
            className="mt-5 max-w-5xl font-serif-display text-[clamp(2.6rem,7vw,5.8rem)] font-medium leading-[1.03] tracking-tight text-ink"
            segments={[
              { text: "The" },
              { text: "person" },
              { text: "behind" },
              { text: "the", className: "" },
              { text: "commits.", className: "italic font-normal text-maroon" },
            ]}
          />
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-ink/80 sm:text-lg lg:text-xl">
            I'm Aashish Mandal, a frontend developer based in Noida. Here's the work, experience and learning behind my interfaces.
          </p>
        </div>
      </section>

      <section className="overflow-x-clip bg-paper py-14 sm:py-20" aria-labelledby="hang-title">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
          <div className={`grid grid-cols-1 items-center gap-12 ${portrait.src ? "lg:grid-cols-12 lg:gap-10" : "max-w-3xl"}`}>
            <div className={portrait.src ? "lg:col-span-7" : ""}>
              <SectionTag label="About my practice" />
              <h2 id="hang-title" className="mt-4 font-serif-display text-3xl font-medium leading-tight text-ink sm:text-5xl">
                Learning beyond <em className="font-normal italic text-forest">the screen.</em>
              </h2>
              <p className="mt-5 text-base leading-relaxed text-ink/80">
                I build responsive interfaces with React and TypeScript. Away from the keyboard, meeting other developers at events like the one at Bharat Mandapam gives me a different perspective on the problems we solve.
              </p>
              <p className="mt-4 text-base leading-relaxed text-ink/80">
                My path ran through C++ algorithms and late-night hackathons before settling into React’s component model — and I still reach for DSA and system design whenever a UI needs to handle ten thousand rows instead of ten.
              </p>
              <OriginalPhotoPicker portrait={portrait} />
            </div>

            {portrait.src && (
              <div className="lg:col-span-5">
                <HangingPortrait
                  src={portrait.src}
                  alt={portraitAlt}
                  caption="Outside Exhibition Hall H2"
                  subCaption="Bharat Mandapam, New Delhi"
                  stringLength={78}
                  priority
                />
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 2. Skill tags on elastic wave */}
      <section className="border-y-2 border-ink bg-cream py-14 sm:py-20" aria-labelledby="wave-title">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
          <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <SectionTag label="String theory" number="01" />
              <h2 id="wave-title" className="mt-3 font-serif-display text-4xl font-medium tracking-tight text-ink sm:text-5xl">
                Skills on an <em className="font-normal italic text-maroon">elastic wave.</em>
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-ink/75 sm:text-base">
              Sixteen tags strung along coupled spring strings. Give the page a scroll and watch the ripple travel and damp out naturally.
            </p>
          </div>
          <SkillWave />
        </div>
      </section>

      {/* 3. Skill Inventory */}
      <section className="bg-paper py-16 sm:py-24" aria-labelledby="inventory-title">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <SectionTag label="Skill inventory" number="02" />
              <h2 id="inventory-title" className="mt-3 font-serif-display text-4xl font-medium tracking-tight text-ink sm:text-5xl">
                What’s in the toolbox.
              </h2>
            </div>
            <p className="font-serif-display text-base italic text-ink/70">Catalogued by where I actually use them.</p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {skillsLedger.map((cat, i) => (
              <Reveal key={cat.group} delay={i * 70}>
                <div className="h-full rounded-2xl border-[1.5px] border-ink bg-cream p-5 hard-shadow-sm sm:p-6">
                  <div className="flex items-center justify-between border-b-2 border-ink pb-3">
                    <h3 className="font-serif-display text-2xl font-semibold text-ink">{cat.group}</h3>
                    <span className="rounded-md bg-maroon px-2 py-1 font-mono text-xs font-semibold text-cream">{cat.code}</span>
                  </div>
                  <ul className="divide-y divide-ink/10">
                    {cat.items.map((item) => (
                      <li key={item.name} className="flex flex-col justify-between gap-2 py-3.5 sm:flex-row sm:items-center">
                        <div className="min-w-0">
                          <p className="font-semibold text-ink">{item.name}</p>
                          <p className="text-xs leading-relaxed text-ink/65">{item.note}</p>
                        </div>
                        <span className={`shrink-0 self-start rounded-full border px-2.5 py-1 font-mono text-[10px] font-medium sm:self-auto ${levelBadgeClass(item.level)}`}>
                          {item.level}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Experience Timeline */}
      <section className="border-y-2 border-ink bg-paper-deep/70 py-16 sm:py-24" aria-labelledby="timeline-title">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10">
          <SectionTag label="The road so far" number="03" />
          <h2 id="timeline-title" className="mt-3 font-serif-display text-4xl font-medium tracking-tight text-ink sm:text-5xl">
            Experience & chapters.
          </h2>

          <div className="relative mt-12 space-y-8 before:absolute before:bottom-6 before:left-[15px] before:top-2 before:w-[2px] before:bg-ink/25 sm:before:left-[21px] lg:space-y-10">
            {timeline.map((t, i) => (
              <Reveal key={t.period} className="relative pl-11 sm:pl-16" delay={i * 60}>
                <span
                  className="absolute left-0 top-2 flex h-8 w-8 items-center justify-center rounded-full border-2 border-ink bg-maroon font-mono text-[10px] font-semibold text-cream sm:h-11 sm:w-11 sm:text-xs"
                  aria-hidden="true"
                >
                  0{i + 1}
                </span>
                <article className="rounded-2xl border-[1.5px] border-ink bg-cream p-5 shadow-[5px_5px_0_rgba(38,28,22,0.18)] sm:p-8">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="rounded-full bg-forest px-3.5 py-1 font-mono text-xs font-medium text-cream">{t.period}</span>
                    <span className="font-mono-label text-[10px] text-ink/60">Chapter 0{i + 1}</span>
                  </div>
                  <h3 className="mt-4 font-serif-display text-2xl font-semibold text-ink sm:text-3xl">{t.role}</h3>
                  <p className="mt-1 text-sm font-medium text-maroon">{t.org}</p>
                  <p className="mt-3 max-w-3xl text-sm leading-relaxed text-ink/80 sm:text-base">{t.summary}</p>

                  <ul className="mt-4 space-y-2.5">
                    {t.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2.5 text-sm leading-relaxed text-ink/80">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-forest" aria-hidden="true" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 flex flex-wrap gap-2 border-t border-ink/10 pt-4">
                    {t.tags.map((tag) => (
                      <span key={tag} className="rounded-md bg-paper px-2.5 py-1 font-mono text-[10px] text-ink/80">{tag}</span>
                    ))}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Terminal Bio */}
      <section className="bg-forest py-16 text-cream sm:py-24" aria-labelledby="terminal-title">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-10">
          <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <SectionTag label="Bio in monospace" number="04" dark />
              <h2 id="terminal-title" className="mt-3 font-serif-display text-4xl font-medium text-cream sm:text-5xl">
                Prefer a terminal?
              </h2>
            </div>
            <p className="max-w-sm text-sm text-paper/80">Switch tabs to read profile files, or type your own commands at the prompt.</p>
          </div>
          <TerminalBio />
        </div>
      </section>

      {/* 6. Education & Certifications */}
      <section className="bg-paper py-16 sm:py-24" aria-labelledby="edu-title">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
          <SectionTag label="Credentials & study" number="05" />
          <h2 id="edu-title" className="mt-3 font-serif-display text-4xl font-medium tracking-tight text-ink sm:text-5xl">
            Education & certifications.
          </h2>

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Education plate */}
            <div className="lg:col-span-5">
              <div className="h-full rounded-2xl border-2 border-ink bg-maroon p-6 text-cream hard-shadow sm:p-8">
                <div className="flex items-center justify-between">
                  <GraduationCap className="h-10 w-10 text-ochre" />
                  <span className="rounded-full bg-maroon-deep border border-cream/30 px-3 py-1 font-mono text-xs text-cream">{education.period}</span>
                </div>
                <h3 className="mt-6 font-serif-display text-3xl font-semibold leading-tight text-cream">{education.degree}</h3>
                <p className="mt-2 font-medium text-ochre">{education.school}</p>
                <p className="mt-4 text-sm leading-relaxed text-paper/85 sm:text-base">{education.detail}</p>

                <div className="mt-6 grid grid-cols-2 gap-3">
                  {education.marks.map((m) => (
                    <div key={m.label} className="rounded-xl border border-cream/25 bg-maroon-deep p-3.5">
                      <p className="font-mono-label text-[9px] leading-tight text-ochre">{m.label}</p>
                      <p className="mt-1.5 font-serif-display text-2xl font-semibold text-cream">{m.value}</p>
                    </div>
                  ))}
                </div>

                <p className="mt-6 font-mono-label text-[10px] text-cream/70">Core coursework</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {education.coursework.map((c) => (
                    <span key={c} className="rounded-full bg-maroon-deep px-3 py-1.5 text-xs text-cream/90">{c}</span>
                  ))}
                </div>
              </div>
            </div>

            {/* Certification cards with expand */}
            <div className="space-y-4 lg:col-span-7">
              {certifications.map((c) => {
                const open = openCert === c.id;
                return (
                  <article key={c.id} className={`overflow-hidden rounded-2xl border-[1.5px] transition-colors ${open ? "border-ink bg-cream hard-shadow-sm" : "border-ink/30 bg-cream/80 hover:border-ink"}`}>
                    <button
                      type="button"
                      onClick={() => setOpenCert(open ? null : c.id)}
                      aria-expanded={open}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-5"
                    >
                      <div className="flex items-start gap-4">
                        <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-ink bg-paper text-maroon">
                          <Award className="h-5 w-5" />
                        </span>
                        <div>
                          <h3 className="font-serif-display text-lg font-semibold leading-snug text-ink sm:text-xl">{c.title}</h3>
                          <p className="mt-1 text-xs text-ink/70 sm:text-sm">{c.issuer}</p>
                        </div>
                      </div>
                      <div className="flex shrink-0 flex-col items-end gap-1.5">
                        <span className="font-mono text-xs font-semibold text-maroon">{c.year}</span>
                        <span className="font-mono text-[10px] text-ink/55">{open ? "− close" : "+ details"}</span>
                      </div>
                    </button>

                    {open && (
                      <div className="border-t border-ink/15 bg-paper/60 px-5 pb-5 pt-4 sm:px-6">
                        <p className="text-sm leading-relaxed text-ink/80">{c.summary}</p>
                        <div className="mt-3 flex flex-wrap gap-2">
                          {c.skills.map((s) => (
                            <span key={s} className="rounded-md border border-forest/30 bg-cream px-2.5 py-1 font-mono text-[10px] text-forest">{s}</span>
                          ))}
                        </div>
                        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-ink/20 bg-cream px-3 py-2 font-mono text-xs">
                          <span className="text-ink/75">ID: {c.id}</span>
                          <button
                            type="button"
                            onClick={() => copyCredential(c.id)}
                            className="inline-flex items-center gap-1.5 rounded-md bg-ink px-2.5 py-1 text-[11px] font-medium text-cream hover:bg-maroon"
                          >
                            {copiedId === c.id ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                            {copiedId === c.id ? "Copied" : "Copy ID"}
                          </button>
                        </div>
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          </div>

          <div className="mt-14 flex flex-wrap items-center justify-between gap-6 rounded-2xl border-[1.5px] border-ink bg-cream p-6 hard-shadow-sm sm:p-8">
            <div>
              <h3 className="font-serif-display text-2xl font-semibold text-ink sm:text-3xl">Want to see what this background produces?</h3>
              <p className="mt-1 text-sm text-ink/75">Five deep case studies, or say hello directly.</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <PillLink to="/work" variant="primary">See my work</PillLink>
              <PillLink to="/contact" variant="outline">Get in touch</PillLink>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
