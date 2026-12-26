import { useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  Copy,
  Mail,
  Pencil,
  Send,
} from "lucide-react";
import { contactEmail, phone, profiles, socials } from "../data/portfolio";
import { OriginalPortrait } from "../components/OriginalPortrait";
import { AppLink, MaskedWords, PillButton, RollingLabel, SectionTag } from "../components/ui";

const PROJECT_TYPES = [
  "Web App (React)",
  "Design System",
  "Payments / Fintech",
  "3D / Interactive",
  "Booking / Healthcare",
  "Advisory / Audit",
];

const BUDGETS = ["Under ₹50k", "₹50k – ₹1.5L", "₹1.5L – ₹4L", "₹4L+"];
const TIMELINES = ["Within 2–4 weeks", "1–2 months", "This quarter", "Just exploring"];

const AVAILABILITY_POINTS = [
  "Full-time Frontend Developer / Frontend Engineer roles",
  "Freelance & contract React builds — web apps, client sites, dashboards",
  "Reusable component libraries, REST API integration & UI performance work",
];

const FAQS = [
  {
    q: "What does a typical engagement look like?",
    a: "Usually a 4–12 week focused build with weekly demos, a shared Figma/Linear board and clean pull requests your team can review. I can also join an existing squad for a few days a week.",
  },
  {
    q: "Do you work with designers or handle design too?",
    a: "Both! I love pairing with a brand or product designer — and for founders starting from zero, I design directly in Figma and code so typography, colour and components stay coherent.",
  },
  {
    q: "Where are you based, and can you relocate?",
    a: "I’m based in Noida, Uttar Pradesh (IST, UTC+5:30) and I’m comfortable with onsite, hybrid or remote work. I already collaborate with teams across India and keep flexible overlap windows for international calls.",
  },
  {
    q: "How soon can you start?",
    a: "For freelance work I usually book 2–4 weeks ahead so current clients keep my full attention. For full-time roles, mention your joining window in step 3 of the brief and I’ll be straight with you about timing.",
  },
];

interface BriefState {
  name: string;
  email: string;
  company: string;
  types: string[];
  budget: string;
  timeline: string;
  brief: string;
  links: string;
}

const INITIAL_BRIEF: BriefState = {
  name: "",
  email: "",
  company: "",
  types: [],
  budget: "",
  timeline: "",
  brief: "",
  links: "",
};

const STEP_TITLES = ["About you", "Scope & budget", "Timeline & story", "Review & send"];

export function Contact({ portraitSrc }: { portraitSrc: string | null }) {
  const [step, setStep] = useState(0);
  const [maxVisited, setMaxVisited] = useState(0);
  const [data, setData] = useState<BriefState>(INITIAL_BRIEF);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [emailCopied, setEmailCopied] = useState(false);
  const [briefCopied, setBriefCopied] = useState(false);
  const [sending, setSending] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [refCode, setRefCode] = useState("");
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const progress = ((step + 1) / 4) * 100;

  const plainBrief = useMemo(() => {
    return [
      `PROJECT BRIEF — ${refCode || "New Inquiry"}`,
      `From: ${data.name} <${data.email}>`,
      data.company ? `Company / Studio: ${data.company}` : "",
      `Project types: ${data.types.join(", ")}`,
      `Budget range: ${data.budget}`,
      `Target timeline: ${data.timeline}`,
      "",
      "Project story & goals:",
      data.brief,
      data.links ? `\nReference links: ${data.links}` : "",
      "",
      "Sent from Aashish Mandal's portfolio.",
    ]
      .filter(Boolean)
      .join("\n");
  }, [data, refCode]);

  const mailtoHref = useMemo(() => {
    const subject = `Project brief: ${data.types.join(" + ") || "Collaboration"} — ${data.name || "Hello Aashish"}`;
    return `mailto:${contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(plainBrief)}`;
  }, [data, plainBrief]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contactEmail);
      setEmailCopied(true);
      window.setTimeout(() => setEmailCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${contactEmail}`;
    }
  };

  const copyBrief = async () => {
    try {
      await navigator.clipboard.writeText(plainBrief);
      setBriefCopied(true);
      window.setTimeout(() => setBriefCopied(false), 2200);
    } catch {
      // Fallback: open mailto
      window.location.href = mailtoHref;
    }
  };

  const validateStep = (s: number): boolean => {
    const nextErrors: Record<string, string> = {};
    if (s === 0 || s === 3) {
      if (data.name.trim().length < 2) nextErrors.name = "Please enter your name (at least 2 characters).";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) nextErrors.email = "Please enter a valid email address so I can reply.";
    }
    if (s === 1 || s === 3) {
      if (data.types.length === 0) nextErrors.types = "Choose at least one thing we’re building.";
      if (!data.budget) nextErrors.budget = "Pick a rough budget band — it helps me scope honestly.";
    }
    if (s === 2 || s === 3) {
      if (!data.timeline) nextErrors.timeline = "Choose the timeline that feels closest.";
      if (data.brief.trim().length < 20) nextErrors.brief = "Tell me a little more — at least 20 characters (goals, users, the problem).";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const goToStep = (target: number) => {
    setErrors({});
    setStep(target);
    setMaxVisited((m) => Math.max(m, target));
    const el = document.getElementById("brief-builder");
    if (el && target !== step) {
      const top = el.getBoundingClientRect().top + window.scrollY - 100;
      if (Math.abs(window.scrollY - top) > 40) window.scrollTo({ top, behavior: "smooth" });
    }
  };

  const nextStep = () => {
    if (!validateStep(step)) return;
    const next = Math.min(3, step + 1);
    setErrors({});
    setStep(next);
    setMaxVisited((m) => Math.max(m, next));
  };

  const submitBrief = () => {
    if (!validateStep(3)) {
      // Find the first step with an issue and take user there
      if (!validateStep(0)) goToStep(0);
      else if (!validateStep(1)) goToStep(1);
      else goToStep(2);
      return;
    }
    setSending(true);
    window.setTimeout(() => {
      setSending(false);
      setRefCode(`AKS-${Math.floor(10000 + Math.random() * 89999)}`);
      setSubmitted(true);
    }, 650);
  };

  const toggleType = (t: string) => {
    setData((prev) => ({
      ...prev,
      types: prev.types.includes(t) ? prev.types.filter((x) => x !== t) : [...prev.types, t],
    }));
    setErrors((e) => ({ ...e, types: "" }));
  };

  return (
    <div className="pt-[92px] sm:pt-[112px]">
      {/* Intro */}
      <section className="pb-12 pt-6 sm:pb-16 sm:pt-10">
        <div className="mx-auto max-w-[1340px] px-4 sm:px-6 lg:px-10">
          <SectionTag label="Contact · Open a conversation" />
          <MaskedWords
            className="mt-5 max-w-4xl font-serif-display text-[clamp(2.6rem,7.4vw,6.2rem)] font-medium leading-[1.02] tracking-[-0.03em] text-ink"
            segments={[
              { text: "Say" },
              { text: "hello", className: "italic font-normal text-maroon" },
              { text: "before" },
              { text: "the" },
              { text: "chai", className: "text-forest" },
              { text: "cools." },
            ]}
          />
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink/80 sm:text-lg">
            Whether you have a fully written spec or just a stubborn idea scribbled on a napkin — my inbox and my phone are both open.
          </p>
        </div>
      </section>

      <section className="pb-16 sm:pb-24" aria-label="Direct contact details">
        <div className={`mx-auto grid grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:px-10 ${portraitSrc ? "max-w-[1340px] lg:grid-cols-12 lg:gap-16" : "max-w-[980px]"}`}>
          {portraitSrc && (
            <div className="lg:col-span-5">
              <OriginalPortrait src={portraitSrc} eager />
            </div>
          )}

          <div className={portraitSrc ? "lg:col-span-7" : ""}>
            <div className="rounded-2xl border-[1.5px] border-ink bg-cream p-6 hard-shadow sm:p-9">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 rounded-full bg-forest px-3.5 py-1.5 text-xs font-semibold text-cream">
                  <span className="h-2 w-2 rounded-full bg-ochre" /> Available for new projects
                </span>
                <span className="font-mono text-xs text-ink/65">Replies in 24–48h</span>
              </div>

              <h2 className="mt-6 font-serif-display text-3xl font-semibold text-ink sm:text-4xl">Straight to the inbox</h2>

              <div className="mt-4 flex flex-col items-start gap-3 rounded-xl border-[1.5px] border-ink bg-paper p-4 sm:flex-row sm:items-center sm:justify-between">
                <a href={`mailto:${contactEmail}`} className="break-all font-serif-display text-xl font-semibold text-maroon underline-offset-4 hover:underline sm:text-2xl">
                  {contactEmail}
                </a>
                <button
                  type="button"
                  onClick={copyEmail}
                  className="inline-flex shrink-0 items-center gap-2 rounded-full bg-ink px-4 py-2.5 text-xs font-semibold text-cream transition-colors hover:bg-maroon"
                >
                  {emailCopied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                  {emailCopied ? "Email copied!" : "Copy email"}
                </button>
              </div>

              <div className="mt-3 flex flex-col items-start gap-3 rounded-xl border-[1.5px] border-ink bg-paper p-4 sm:flex-row sm:items-center sm:justify-between">
                <a href={phone.href} className="font-serif-display text-xl font-semibold text-forest underline-offset-4 hover:underline sm:text-2xl">
                  {phone.display}
                </a>
                <span className="rounded-full bg-cream px-3.5 py-1.5 font-mono text-[10px] font-medium text-ink/70">
                  {profiles.locationShort} · IST (UTC+5:30)
                </span>
              </div>

              <ul className="mt-6 space-y-3">
                {AVAILABILITY_POINTS.map((p) => (
                  <li key={p} className="flex items-start gap-2.5 text-sm leading-relaxed text-ink/80">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-forest text-cream">
                      <Check className="h-3 w-3" />
                    </span>
                    <span>{p}</span>
                  </li>
                ))}
              </ul>

              {/* Rolling label social buttons */}
              <div className="mt-8">
                <p className="font-mono-label mb-3 text-[10px] text-ink/60">Find me elsewhere</p>
                <div className="grid grid-cols-1 gap-3 min-[420px]:grid-cols-2">
                  {socials.map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      target="_blank"
                      rel="noreferrer"
                      className="group flex items-center justify-between rounded-xl border-[1.5px] border-ink bg-paper px-4 py-3.5 transition-all duration-300 hover:-translate-y-0.5 hover:border-maroon hover:bg-maroon hover:text-cream"
                    >
                      <div>
                        <p className="text-sm font-semibold">
                          <RollingLabel text={s.label} />
                        </p>
                        <p className="font-mono text-[10px] opacity-65">{s.handle}</p>
                      </div>
                      <ArrowUpRight className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4-step brief form */}
      <section id="brief-builder" className="border-y-2 border-ink bg-paper-deep/70 py-16 sm:py-24 scroll-mt-24" aria-labelledby="brief-title">
        <div className="mx-auto max-w-[980px] px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <SectionTag label="The four-step brief" className="justify-center" />
            <h2 id="brief-title" className="mt-3 font-serif-display text-4xl font-medium tracking-tight text-ink sm:text-5xl">
              Tell me what’s on your mind.
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm text-ink/75 sm:text-base">
              Takes about two minutes. Validation guides you step by step so nothing important gets lost.
            </p>
          </div>

          <div className="mt-10 overflow-hidden rounded-[24px] border-2 border-ink bg-cream hard-shadow">
            {submitted ? (
              <div className="p-6 sm:p-10">
                <div className="rounded-2xl border-[1.5px] border-forest bg-paper p-6 text-center sm:p-10">
                  <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-forest text-cream">
                    <Check className="h-8 w-8" />
                  </span>
                  <p className="mt-4 font-mono-label text-[11px] text-forest">Brief packed · Ref {refCode}</p>
                  <h3 className="mt-2 font-serif-display text-3xl font-semibold text-ink sm:text-4xl">
                    Ready when you are, {data.name.split(" ")[0]}!
                  </h3>
                  <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-ink/80 sm:text-base">
                    This portfolio runs completely in your browser — so one tap below opens your mail app with this entire brief pre-addressed to me (or copy it straight into your own email client).
                  </p>

                  <pre className="mx-auto mt-6 max-w-xl overflow-x-auto whitespace-pre-wrap rounded-xl border border-ink/20 bg-cream p-4 text-left font-mono text-[11px] leading-relaxed text-ink/85 sm:text-xs">
                    {plainBrief}
                  </pre>

                  <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                    <AppLink to={mailtoHref} className="btn-pill btn-maroon px-6 py-3.5 text-sm sm:text-base">
                      <span className="btn-fill" aria-hidden="true" />
                      <span className="relative z-10 inline-flex items-center gap-2">
                        <Mail className="h-4 w-4" /> Open in my email app
                      </span>
                    </AppLink>
                    <PillButton variant="outline" onClick={copyBrief}>
                      {briefCopied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                      {briefCopied ? "Brief copied!" : "Copy brief"}
                    </PillButton>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-center gap-5 text-xs font-medium text-ink/70">
                    <button type="button" onClick={() => setSubmitted(false)} className="underline-offset-4 hover:text-maroon hover:underline">
                      Edit my answers
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setData(INITIAL_BRIEF);
                        setSubmitted(false);
                        setStep(0);
                        setMaxVisited(0);
                        setErrors({});
                        setRefCode("");
                      }}
                      className="underline-offset-4 hover:text-maroon hover:underline"
                    >
                      Start a fresh brief
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <>
                {/* Progress header */}
                <div className="border-b-2 border-ink bg-paper px-5 pb-5 pt-5 sm:px-8 sm:pt-6">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-mono font-semibold text-ink">
                      Step {step + 1} of 4 · <span className="text-maroon">{STEP_TITLES[step]}</span>
                    </span>
                    <span className="font-mono font-semibold text-maroon">{progress}% complete</span>
                  </div>
                  <div
                    className="mt-3 h-2.5 w-full overflow-hidden rounded-full border border-ink/25 bg-cream"
                    role="progressbar"
                    aria-valuenow={step + 1}
                    aria-valuemin={1}
                    aria-valuemax={4}
                    aria-label={`Step ${step + 1} of 4`}
                  >
                    <div className="h-full bg-forest transition-all duration-500 ease-out" style={{ width: `${progress}%` }} />
                  </div>

                  {/* Step pills — visited steps clickable */}
                  <div className="mt-4 grid grid-cols-4 gap-2">
                    {STEP_TITLES.map((t, i) => {
                      const canJump = i <= maxVisited || i === step;
                      const isCurrent = i === step;
                      return (
                        <button
                          key={t}
                          type="button"
                          disabled={!canJump}
                          onClick={() => canJump && goToStep(i)}
                          className={`rounded-lg px-1 py-2 font-mono text-[10px] font-medium transition-colors sm:text-xs ${
                            isCurrent
                              ? "bg-maroon text-cream"
                              : i < maxVisited || (maxVisited === 3 && i < 3)
                                ? "bg-paper-deep text-ink hover:bg-forest hover:text-cream"
                                : "bg-paper text-ink/45"
                          } ${canJump ? "cursor-pointer" : "cursor-default"}`}
                        >
                          <span className="hidden sm:inline">{i + 1}. </span>
                          <span className="sm:hidden">{i + 1}</span>
                          <span className="hidden md:inline">{t}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (step < 3) nextStep();
                    else submitBrief();
                  }}
                  noValidate
                  className="p-5 sm:p-8"
                >
                  {/* Step 0 */}
                  {step === 0 && (
                    <div className="fade-up space-y-5">
                      <h3 className="font-serif-display text-2xl font-semibold text-ink sm:text-3xl">First, who am I building with?</h3>
                      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                        <div>
                          <label htmlFor="b-name" className="mb-2 block text-sm font-semibold text-ink">
                            Your name <span className="text-maroon">*</span>
                          </label>
                          <input
                            id="b-name"
                            type="text"
                            value={data.name}
                            aria-invalid={!!errors.name}
                            aria-describedby={errors.name ? "err-name" : undefined}
                            onChange={(e) => {
                              setData((p) => ({ ...p, name: e.target.value }));
                              if (errors.name) setErrors((er) => ({ ...er, name: "" }));
                            }}
                            placeholder="e.g. Priya Sharma"
                            className="ledger-input"
                            autoComplete="name"
                          />
                          {errors.name && <p id="err-name" role="alert" className="mt-1.5 text-xs font-medium text-maroon">{errors.name}</p>}
                        </div>
                        <div>
                          <label htmlFor="b-email" className="mb-2 block text-sm font-semibold text-ink">
                            Your email <span className="text-maroon">*</span>
                          </label>
                          <input
                            id="b-email"
                            type="email"
                            value={data.email}
                            aria-invalid={!!errors.email}
                            aria-describedby={errors.email ? "err-email" : undefined}
                            onChange={(e) => {
                              setData((p) => ({ ...p, email: e.target.value }));
                              if (errors.email) setErrors((er) => ({ ...er, email: "" }));
                            }}
                            placeholder="priya@company.com"
                            className="ledger-input"
                            autoComplete="email"
                          />
                          {errors.email && <p id="err-email" role="alert" className="mt-1.5 text-xs font-medium text-maroon">{errors.email}</p>}
                        </div>
                      </div>
                      <div>
                        <label htmlFor="b-company" className="mb-2 block text-sm font-semibold text-ink">
                          Company or studio <span className="font-normal text-ink/50">(optional)</span>
                        </label>
                        <input
                          id="b-company"
                          type="text"
                          value={data.company}
                          onChange={(e) => setData((p) => ({ ...p, company: e.target.value }))}
                          placeholder="Startup, agency, non-profit, or just yourself"
                          className="ledger-input"
                          autoComplete="organization"
                        />
                      </div>
                    </div>
                  )}

                  {/* Step 1 */}
                  {step === 1 && (
                    <div className="fade-up space-y-6">
                      <div>
                        <h3 className="font-serif-display text-2xl font-semibold text-ink sm:text-3xl">What are we putting out into the world?</h3>
                        <p className="mt-1 text-xs text-ink/65">Pick as many as apply.</p>
                        <div className="mt-4 grid grid-cols-1 gap-2.5 min-[480px]:grid-cols-2 sm:grid-cols-3" role="group" aria-label="Project types">
                          {PROJECT_TYPES.map((t) => {
                            const on = data.types.includes(t);
                            return (
                              <button
                                key={t}
                                type="button"
                                aria-pressed={on}
                                onClick={() => toggleType(t)}
                                className={`flex min-h-[52px] items-center justify-between rounded-xl border-[1.5px] px-4 py-3 text-left text-xs font-semibold transition-colors sm:text-sm ${
                                  on ? "border-forest bg-forest text-cream" : "border-ink/25 bg-paper text-ink hover:border-ink"
                                }`}
                              >
                                <span>{t}</span>
                                {on && <Check className="h-4 w-4 shrink-0" />}
                              </button>
                            );
                          })}
                        </div>
                        {errors.types && <p role="alert" className="mt-2 text-xs font-medium text-maroon">{errors.types}</p>}
                      </div>

                      <div>
                        <p className="text-sm font-semibold text-ink">Rough budget band <span className="text-maroon">*</span></p>
                        <p className="text-xs text-ink/65">USD, EUR & GBP equivalents are completely welcome.</p>
                        <div className="mt-3 flex flex-wrap gap-2.5" role="radiogroup" aria-label="Budget range">
                          {BUDGETS.map((b) => (
                            <button
                              key={b}
                              type="button"
                              role="radio"
                              aria-checked={data.budget === b}
                              onClick={() => {
                                setData((p) => ({ ...p, budget: b }));
                                setErrors((e) => ({ ...e, budget: "" }));
                              }}
                              className={`rounded-full border-[1.5px] px-4 py-2.5 text-xs font-semibold transition-colors sm:text-sm ${
                                data.budget === b ? "border-maroon bg-maroon text-cream" : "border-ink/25 bg-paper text-ink hover:border-ink"
                              }`}
                            >
                              {b}
                            </button>
                          ))}
                        </div>
                        {errors.budget && <p role="alert" className="mt-2 text-xs font-medium text-maroon">{errors.budget}</p>}
                      </div>
                    </div>
                  )}

                  {/* Step 2 */}
                  {step === 2 && (
                    <div className="fade-up space-y-6">
                      <div>
                        <p className="text-sm font-semibold text-ink">When would you like to launch? <span className="text-maroon">*</span></p>
                        <div className="mt-3 flex flex-wrap gap-2.5" role="radiogroup" aria-label="Timeline">
                          {TIMELINES.map((t) => (
                            <button
                              key={t}
                              type="button"
                              role="radio"
                              aria-checked={data.timeline === t}
                              onClick={() => {
                                setData((p) => ({ ...p, timeline: t }));
                                setErrors((e) => ({ ...e, timeline: "" }));
                              }}
                              className={`rounded-full border-[1.5px] px-4 py-2.5 text-xs font-semibold sm:text-sm ${
                                data.timeline === t ? "border-forest bg-forest text-cream" : "border-ink/25 bg-paper text-ink hover:border-ink"
                              }`}
                            >
                              {t}
                            </button>
                          ))}
                        </div>
                        {errors.timeline && <p role="alert" className="mt-2 text-xs font-medium text-maroon">{errors.timeline}</p>}
                      </div>

                      <div>
                        <div className="mb-2 flex items-center justify-between">
                          <label htmlFor="b-brief" className="text-sm font-semibold text-ink">
                            The story & the goal <span className="text-maroon">*</span>
                          </label>
                          <span className={`font-mono text-[10px] ${data.brief.trim().length >= 20 ? "text-forest" : "text-ink/50"}`}>
                            {data.brief.trim().length} / 20+ chars
                          </span>
                        </div>
                        <textarea
                          id="b-brief"
                          rows={6}
                          value={data.brief}
                          aria-invalid={!!errors.brief}
                          aria-describedby={errors.brief ? "err-brief" : undefined}
                          onChange={(e) => {
                            setData((p) => ({ ...p, brief: e.target.value }));
                            if (errors.brief) setErrors((er) => ({ ...er, brief: "" }));
                          }}
                          placeholder="What are you building, who is it for, and what does success look like? Mention any must-have features, integrations or inspirations…"
                          className="ledger-input resize-y leading-relaxed"
                        />
                        {errors.brief && <p id="err-brief" role="alert" className="mt-1.5 text-xs font-medium text-maroon">{errors.brief}</p>}
                      </div>

                      <div>
                        <label htmlFor="b-links" className="mb-2 block text-sm font-semibold text-ink">
                          Reference links or Figma <span className="font-normal text-ink/50">(optional)</span>
                        </label>
                        <input
                          id="b-links"
                          type="text"
                          value={data.links}
                          onChange={(e) => setData((p) => ({ ...p, links: e.target.value }))}
                          placeholder="https://figma.com/… or sites you admire"
                          className="ledger-input"
                        />
                      </div>
                    </div>
                  )}

                  {/* Step 3 — Review */}
                  {step === 3 && (
                    <div className="fade-up space-y-5">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <h3 className="font-serif-display text-2xl font-semibold text-ink sm:text-3xl">Give it one last proof-read.</h3>
                        <span className="font-mono text-xs text-forest">Everything editable below</span>
                      </div>

                      <div className="divide-y divide-ink/15 overflow-hidden rounded-2xl border-[1.5px] border-ink bg-paper">
                        {[
                          {
                            label: "Contact",
                            value: `${data.name} <${data.email}>${data.company ? ` — ${data.company}` : ""}`,
                            target: 0,
                          },
                          {
                            label: "Scope",
                            value: data.types.join(" · ") || "—",
                            target: 1,
                          },
                          {
                            label: "Budget & timing",
                            value: `${data.budget || "—"} · ${data.timeline || "—"}`,
                            target: 1,
                          },
                          {
                            label: "The brief",
                            value: data.brief || "—",
                            target: 2,
                          },
                        ].map((row) => (
                          <div key={row.label} className="flex flex-col justify-between gap-3 p-4 sm:flex-row sm:items-start sm:px-5">
                            <div className="min-w-0 flex-1">
                              <p className="font-mono-label text-[10px] text-maroon">{row.label}</p>
                              <p className="mt-1.5 whitespace-pre-wrap text-sm leading-relaxed text-ink">{row.value}</p>
                              {row.label === "The brief" && data.links && (
                                <p className="mt-2 break-words font-mono text-xs text-forest">{data.links}</p>
                              )}
                            </div>
                            <button
                              type="button"
                              onClick={() => goToStep(row.target)}
                              className="inline-flex shrink-0 items-center gap-1 self-start rounded-full border border-ink/25 bg-cream px-3 py-1.5 text-xs font-semibold text-ink hover:border-maroon hover:text-maroon"
                            >
                              <Pencil className="h-3 w-3" /> Edit
                            </button>
                          </div>
                        ))}
                      </div>

                      {Object.values(errors).filter(Boolean).length > 0 && (
                        <p role="alert" className="rounded-xl border border-maroon bg-maroon/10 px-4 py-3 text-xs font-medium text-maroon">
                          One or two fields still need attention — tap “Edit” beside them above, or use the numbered tabs.
                        </p>
                      )}

                      <p className="text-xs leading-relaxed text-ink/70">
                        Clicking “Pack my brief” prepares a clean summary you can send straight from your own email app with one tap — nothing is stored on external servers.
                      </p>
                    </div>
                  )}

                  {/* Form nav buttons */}
                  <div className="mt-8 flex items-center justify-between gap-3 border-t border-ink/15 pt-6">
                    {step > 0 ? (
                      <PillButton type="button" variant="outline" onClick={() => goToStep(step - 1)}>
                        <ArrowLeft className="h-4 w-4" /> Back
                      </PillButton>
                    ) : (
                      <span className="font-mono text-[11px] text-ink/50">No commitment required</span>
                    )}

                    {step < 3 ? (
                      <PillButton type="submit" variant="primary">
                        Continue <ArrowRight className="h-4 w-4" />
                      </PillButton>
                    ) : (
                      <PillButton type="submit" variant="maroon" disabled={sending}>
                        {sending ? "Sealing the envelope…" : <><Send className="h-4 w-4" /> Pack my brief</>}
                      </PillButton>
                    )}
                  </div>
                </form>
              </>
            )}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="bg-paper py-16 sm:py-24" aria-labelledby="faq-title">
        <div className="mx-auto max-w-[900px] px-4 sm:px-6">
          <SectionTag label="Before you ask" className="justify-center" />
          <h2 id="faq-title" className="mt-3 text-center font-serif-display text-4xl font-medium text-ink sm:text-5xl">
            Common questions.
          </h2>
          <div className="mt-10 space-y-3">
            {FAQS.map((f, i) => {
              const open = openFaq === i;
              return (
                <div key={f.q} className={`overflow-hidden rounded-2xl border-[1.5px] ${open ? "border-ink bg-cream hard-shadow-sm" : "border-ink/25 bg-cream/80"}`}>
                  <button
                    type="button"
                    aria-expanded={open}
                    onClick={() => setOpenFaq(open ? null : i)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-5"
                  >
                    <span className="font-serif-display text-lg font-semibold text-ink sm:text-xl">{f.q}</span>
                    <ChevronDown className={`h-5 w-5 shrink-0 text-maroon transition-transform duration-300 ${open ? "rotate-180" : ""}`} />
                  </button>
                  {open && <p className="px-5 pb-5 text-sm leading-relaxed text-ink/80 sm:px-6 sm:text-base">{f.a}</p>}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
