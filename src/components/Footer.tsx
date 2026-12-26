import { useEffect, useRef, useState } from "react";
import { ArrowUp, ArrowUpRight, Check, Copy } from "lucide-react";
import { contactEmail, phone, profiles, projects, socials } from "../data/portfolio";
import { useReducedMotion } from "../hooks/useMotion";
import { AppLink, BookplateSeal, PillLink, RollingLabel, SectionTag } from "./ui";

const STATIC_WAVE = "M0 48.00 C 240 24.00, 480 76.00, 720 46.00 C 960 24.00, 1200 74.00, 1440 50.00 L1440 120 L0 120 Z";

export function Footer() {
  const reduced = useReducedMotion();
  const wavePathRef = useRef<SVGPathElement>(null);
  const footerRef = useRef<HTMLElement>(null);
  const [copied, setCopied] = useState(false);
  const [istTime, setIstTime] = useState("");

  useEffect(() => {
    const update = () => {
      try {
        setIstTime(
          new Intl.DateTimeFormat("en-IN", {
            timeZone: "Asia/Kolkata",
            hour: "2-digit",
            minute: "2-digit",
            hour12: true,
          }).format(new Date())
        );
      } catch {
        setIstTime("IST");
      }
    };
    update();
    const id = window.setInterval(update, 20000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    if (reduced) {
      wavePathRef.current?.setAttribute("d", STATIC_WAVE);
      return;
    }

    let lastY = window.scrollY;
    let lastTime = performance.now();
    let displacement = 0;
    let velocity = 0;
    let target = 0;
    let raf = 0;
    let running = false;
    let nearViewport = false;

    const renderWave = (a: number) => {
      const left = 48 + a;
      const y1 = 24 - a * 1.2;
      const y2 = 76 + a * 0.6;
      const mid = 46 + a;
      const y3 = 24 - a * 1.2;
      const y4 = 74 + a * 0.7;
      const end = 50 - a;
      const d = `M0 ${left.toFixed(2)} C 240 ${y1.toFixed(2)}, 480 ${y2.toFixed(2)}, 720 ${mid.toFixed(2)} C 960 ${y3.toFixed(2)}, 1200 ${y4.toFixed(2)}, 1440 ${end.toFixed(2)} L1440 120 L0 120 Z`;
      wavePathRef.current?.setAttribute("d", d);
    };

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.04);
      lastTime = now;

      // Scroll velocity feeds the spring target
      const y = window.scrollY;
      const dy = y - lastY;
      lastY = y;

      if (nearViewport) {
        target = Math.max(-46, Math.min(46, dy * 1.45));
      } else {
        target = 0;
      }

      // Spring-damper: bounces up with scroll velocity, overshoots & settles
      const stiffness = 165;
      const damping = 9.5;
      const accel = -stiffness * (displacement - target * 0.25) - damping * velocity + (target - displacement) * 42;
      velocity += accel * dt;
      displacement += velocity * dt;

      renderWave(displacement);

      const settled = Math.abs(displacement) < 0.08 && Math.abs(velocity) < 0.08 && Math.abs(dy) < 0.5;
      if (settled) {
        displacement = 0;
        velocity = 0;
        renderWave(0);
        running = false;
        raf = 0;
        return;
      }
      raf = requestAnimationFrame(tick);
    };

    const wake = () => {
      if (!running) {
        running = true;
        lastTime = performance.now();
        raf = requestAnimationFrame(tick);
      }
    };

    const onScroll = () => {
      if (!nearViewport) {
        lastY = window.scrollY;
        return;
      }
      wake();
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    const io = new IntersectionObserver(
      (entries) => {
        nearViewport = entries[0]?.isIntersecting ?? false;
        if (!nearViewport) {
          lastY = window.scrollY;
        }
      },
      { rootMargin: "500px 0px 500px 0px" }
    );
    if (footerRef.current) io.observe(footerRef.current);

    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
      if (raf) cancelAnimationFrame(raf);
    };
  }, [reduced]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contactEmail);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${contactEmail}`;
    }
  };

  return (
    <footer ref={footerRef} className="relative mt-0 overflow-hidden bg-paper" aria-label="Site footer">
      <div className="relative -mb-px">
        <svg
          viewBox="0 -45 1440 165"
          preserveAspectRatio="none"
          className="block h-[64px] w-full sm:h-[92px] lg:h-[120px]"
          aria-hidden="true"
        >
          <path ref={wavePathRef} d={STATIC_WAVE} fill="#1F362A" />
        </svg>
      </div>

      <div className="bg-forest-deep text-paper">
        <div className="mx-auto max-w-[1480px] px-4 pb-10 pt-6 sm:px-6 sm:pt-10 lg:px-10">
          <div className="grid grid-cols-1 items-start gap-10 border-b border-paper/20 pb-12 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-8">
              <SectionTag label="Next chapter" number="05" dark />
              <h2 className="mt-5 font-serif-display text-[clamp(2.1rem,5.4vw,4.8rem)] font-medium leading-[1.03] tracking-tight text-cream">
                Have a stubborn idea you can’t stop{" "}
                <em className="font-normal italic text-ochre">thinking about?</em>
              </h2>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-paper/80 sm:text-lg">
                I’m always glad to hear from teams building thoughtful products — or fellow builders with an unreasonable idea in mind.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <PillLink to="/contact" variant="primary" size="lg" className="border-cream/20">
                  Let’s build it <ArrowUpRight className="h-5 w-5" />
                </PillLink>
                <button
                  type="button"
                  onClick={copyEmail}
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-full border-[1.5px] border-paper/45 px-5 py-3 text-sm font-medium text-paper transition-colors hover:bg-paper hover:text-forest-deep"
                >
                  {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                  {copied ? "Copied to clipboard!" : contactEmail}
                </button>
                <a
                  href={phone.href}
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-full border-[1.5px] border-paper/45 px-5 py-3 text-sm font-medium text-paper transition-colors hover:bg-paper hover:text-forest-deep"
                >
                  {phone.display}
                </a>
              </div>
            </div>

            <div className="flex items-center justify-start lg:col-span-4 lg:justify-end">
              <BookplateSeal className="h-32 w-32 sm:h-40 sm:w-40" color="#C8953D" label="AM" />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 py-10 sm:grid-cols-4 sm:gap-6">
            <div>
              <p className="font-mono-label mb-4 text-[11px] text-ochre">Index</p>
              <ul className="space-y-2.5 text-sm text-paper/85">
                <li><AppLink to="/" className="inline-block hover:text-cream"><RollingLabel text="Home" /></AppLink></li>
                <li><AppLink to="/about" className="inline-block hover:text-cream"><RollingLabel text="About" /></AppLink></li>
                <li><AppLink to="/work" className="inline-block hover:text-cream"><RollingLabel text="Work" /></AppLink></li>
                <li><AppLink to="/contact" className="inline-block hover:text-cream"><RollingLabel text="Contact" /></AppLink></li>
              </ul>
            </div>

            <div className="col-span-1 sm:col-span-1">
              <p className="font-mono-label mb-4 text-[11px] text-ochre">Case Studies</p>
              <ul className="space-y-2.5 text-sm text-paper/85">
                {projects.map((p) => (
                  <li key={p.slug}>
                    <AppLink to={`/work/${p.slug}`} className="inline-block hover:text-cream">
                      <RollingLabel text={p.title} />
                    </AppLink>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="font-mono-label mb-4 text-[11px] text-ochre">Elsewhere</p>
              <ul className="space-y-2.5 text-sm text-paper/85">
                {socials.map((s) => (
                  <li key={s.label}>
                    <a href={s.href} target="_blank" rel="noreferrer" className="group inline-flex items-center gap-1 hover:text-cream">
                      <RollingLabel text={s.label} />
                      <ArrowUpRight className="h-3.5 w-3.5 opacity-70 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="font-mono-label mb-4 text-[11px] text-ochre">Studio Notes</p>
              <p className="text-sm leading-relaxed text-paper/80">
                {profiles.location}.
                <br />
                Open to onsite, hybrid & remote roles.
              </p>
              <p className="mt-3 font-mono text-xs text-paper/65">{istTime} · IST</p>
              <p className="mt-3 text-xs text-paper/65">Usually replies within 24–48 hrs.</p>
            </div>
          </div>

          <div className="flex flex-col items-start justify-between gap-4 border-t border-paper/15 pt-6 text-xs text-paper/70 sm:flex-row sm:items-center">
            <p>© {new Date().getFullYear()} {profiles.name}. Set in Fraunces & DM Sans. Built with React.</p>
            <div className="flex items-center gap-4">
              <span className="font-serif-display italic text-sm text-paper/85">{profiles.tagline}</span>
              <button
                type="button"
                onClick={() => window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" })}
                className="inline-flex items-center gap-1.5 rounded-full border border-paper/35 px-3.5 py-2 text-xs text-paper transition-colors hover:bg-paper hover:text-forest-deep"
              >
                Back to top <ArrowUp className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
