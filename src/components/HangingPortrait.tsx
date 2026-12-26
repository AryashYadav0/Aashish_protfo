import { useEffect, useRef } from "react";
import { useReducedMotion } from "../hooks/useMotion";

interface HangingPortraitProps {
  src: string;
  srcSet?: string;
  alt: string;
  caption: string;
  subCaption: string;
  badge?: string;
  stringLength?: number; // px
  swingFactor?: number; // relative inertia
  initialTilt?: number;
  className?: string;
  priority?: boolean;
}

export function HangingPortrait({
  src,
  srcSet,
  alt,
  caption,
  subCaption,
  badge,
  stringLength = 86,
  swingFactor = 1,
  initialTilt = 0,
  className = "",
  priority = false,
}: HangingPortraitProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const pendulumRef = useRef<HTMLDivElement>(null);
  const tagRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const root = rootRef.current;
    const pendulum = pendulumRef.current;
    if (!root || !pendulum || reduced) {
      if (pendulum) pendulum.style.transform = "none";
      return;
    }

    let theta = initialTilt * 0.4; // degrees
    let omega = 0;
    let tagAngle = initialTilt * 0.7;
    let tagOmega = 0;
    let raf = 0;
    let running = false;
    let lastTime = performance.now();
    let lastScrollY = window.scrollY;
    let lastPointerX: number | null = null;
    let visible = false;
    let restStyleApplied = false;

    const apply = () => {
      pendulum.style.transform = `rotate(${theta.toFixed(3)}deg)`;
      if (tagRef.current) {
        tagRef.current.style.transform = `rotate(${tagAngle.toFixed(3)}deg)`;
      }
    };

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.035);
      lastTime = now;

      const y = window.scrollY;
      const dy = y - lastScrollY;
      lastScrollY = y;
      if (visible && Math.abs(dy) > 0.4) {
        // Air drag from scrolling downward pushes the hanging frame sideways, then spring settles it
        omega -= Math.max(-40, Math.min(40, dy)) * 0.55 * swingFactor;
      }

      // Main string pendulum spring (natural frequency scales with string length)
      const k = 26 / (swingFactor * swingFactor);
      const c = 2.6;
      const alpha = -k * theta - c * omega;
      omega += alpha * dt;
      theta += omega * dt;

      // Secondary tag lags behind main card motion — double pendulum feel
      const tAlpha = -34 * (tagAngle - theta * 0.55) - 3.4 * tagOmega - omega * 0.18;
      tagOmega += tAlpha * dt;
      tagAngle += tagOmega * dt;

      theta = Math.max(-24, Math.min(24, theta));
      tagAngle = Math.max(-32, Math.min(32, tagAngle));
      apply();

      const calm = Math.abs(theta) < 0.03 && Math.abs(omega) < 0.06 && Math.abs(tagAngle) < 0.05 && Math.abs(tagOmega) < 0.1 && Math.abs(dy) < 0.5;
      if (calm) {
        theta = 0;
        omega = 0;
        tagAngle = 0;
        tagOmega = 0;
        apply();
        running = false;
        restStyleApplied = true;
        raf = 0;
        return;
      }
      raf = requestAnimationFrame(tick);
    };

    const wake = () => {
      if (!running && !document.hidden) {
        if (restStyleApplied) restStyleApplied = false;
        running = true;
        lastTime = performance.now();
        lastScrollY = window.scrollY;
        raf = requestAnimationFrame(tick);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      if (lastPointerX !== null) {
        const dx = Math.max(-45, Math.min(45, e.clientX - lastPointerX));
        const r = pendulum.getBoundingClientRect();
        const relY = (e.clientY - r.top) / Math.max(1, r.height);
        const push = dx * 1.15 * (0.45 + Math.max(0, Math.min(1.2, relY)) * 0.8);
        omega -= push;
        tagOmega -= push * 0.35;
        wake();
      }
      lastPointerX = e.clientX;
    };
    const onPointerLeave = () => {
      lastPointerX = null;
    };

    root.addEventListener("pointermove", onPointerMove);
    root.addEventListener("pointerleave", onPointerLeave);

    const io = new IntersectionObserver(
      (entries) => {
        const isIn = entries[0]?.isIntersecting ?? false;
        if (isIn && !visible) {
          // Gentle welcome nudge when portrait scrolls into view
          visible = true;
          omega = 22 * swingFactor;
          lastScrollY = window.scrollY;
          wake();
        }
        visible = isIn;
      },
      { rootMargin: "60px 0px 60px 0px", threshold: 0.05 }
    );
    io.observe(root);

    apply();

    return () => {
      if (raf) cancelAnimationFrame(raf);
      io.disconnect();
      root.removeEventListener("pointermove", onPointerMove);
      root.removeEventListener("pointerleave", onPointerLeave);
    };
  }, [reduced, swingFactor, initialTilt]);

  return (
    <div ref={rootRef} className={`relative mx-auto w-full max-w-[330px] select-none ${className}`}>
      {/* Wall pin / nail */}
      <div className="relative z-20 mx-auto flex h-6 w-6 items-center justify-center rounded-full border-[2px] border-ink bg-ochre shadow-[2px_2px_0_#261C16]" aria-hidden="true">
        <span className="h-1.5 w-1.5 rounded-full bg-ink/70" />
      </div>

      {/* Pivot origin is right at the pin centre */}
      <div
        ref={pendulumRef}
        className="relative will-change-transform"
        style={{ transformOrigin: `50% ${initialTilt ? -4 : -4}px`, marginTop: "-20px", paddingTop: "4px" }}
      >
        {/* String coming down from pin */}
        <div className="mx-auto flex justify-center" style={{ height: stringLength }} aria-hidden="true">
          <div className="w-[2px] bg-[#5B4332]" />
        </div>

        {/* Wooden binder clip at top of portrait */}
        <div className="relative z-10 mx-auto -mb-3 flex h-8 w-12 items-center justify-center rounded-t-lg border-[2px] border-ink bg-[#B8843C] shadow-[2px_2px_0_#261C16]" aria-hidden="true">
          <div className="h-2.5 w-7 rounded-t-full border-2 border-ink/75 bg-transparent" />
        </div>

        {/* Portrait card */}
        <figure className="rounded-lg border-[1.5px] border-ink bg-cream p-3 pb-5 hard-shadow sm:p-3.5 sm:pb-6">
          <div className="overflow-hidden rounded-sm border border-ink/20 bg-paper">
            <img
              src={src}
              srcSet={srcSet}
              sizes="(max-width: 640px) 80vw, 330px"
              width={3024}
              height={4032}
              alt={alt}
              loading={priority ? "eager" : "lazy"}
              decoding="async"
              draggable={false}
              className="block h-auto w-full object-contain"
            />
          </div>
          <figcaption className="mt-3.5 text-center">
            <p className="font-serif-display text-xl font-semibold leading-tight text-ink sm:text-2xl">{caption}</p>
            <p className="mt-1.5 font-mono-label text-[9px] leading-relaxed text-ink/65">{subCaption}</p>
          </figcaption>
        </figure>

        {/* Little luggage tag hanging off the bottom on its own twine */}
        {badge && (
          <div className="relative mx-auto flex w-full justify-end pr-4">
            <div ref={tagRef} className="origin-top pt-5">
              <div className="mx-auto h-5 w-[1.5px] bg-[#5B4332]" aria-hidden="true" />
              <div className="rounded-md border-[1.5px] border-ink bg-maroon px-3 py-1.5 font-mono text-[10px] font-semibold text-cream shadow-[3px_3px_0_#261C16]">
                {badge}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
