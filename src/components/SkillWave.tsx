import { useEffect, useRef, useState } from "react";
import { skillWaveTags } from "../data/portfolio";
import { useReducedMotion } from "../hooks/useMotion";

interface WaveRowProps {
  tags: string[];
  width: number;
  compactTags: boolean;
  tint?: boolean;
  rowSeed?: number;
}

const NODES = 23;

function chunkBalanced<T>(arr: T[], maxPer: number): T[][] {
  const rows = Math.ceil(arr.length / maxPer);
  const out: T[][] = [];
  let idx = 0;
  for (let r = 0; r < rows; r++) {
    const remainingRows = rows - r;
    const take = Math.max(1, Math.ceil((arr.length - idx) / remainingRows));
    out.push(arr.slice(idx, idx + take));
    idx += take;
  }
  return out;
}

function WaveStringRow({ tags, width, compactTags, tint = false, rowSeed = 1 }: WaveRowProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const underPathRef = useRef<SVGPathElement>(null);
  const lineRefs = useRef<(SVGLineElement | null)[]>([]);
  const tagRefs = useRef<(HTMLDivElement | null)[]>([]);
  const reduced = useReducedMotion();

  const rowH = compactTags ? 205 : 248;
  const h = rowH;
  const w = Math.max(240, width);
  const restBaseY = Math.round(h * 0.24);
  const sag = Math.min(42, h * 0.17);
  const count = tags.length;
  const spacingFrac = Math.min(0.26, 0.84 / Math.max(1, count - 1));
  const xs = tags.map((_, i) => w * (0.5 + (i - (count - 1) / 2) * spacingFrac));
  const hangLens = tags.map((_, i) => 24 + ((i * 13 + rowSeed * 11) % 26));

  const restYAt = (x: number) => {
    const u = Math.max(0, Math.min(1, x / w));
    return restBaseY + Math.sin(u * Math.PI) * sag;
  };

  const makePath = (offsetFn?: (x: number) => number) => {
    const pts: string[] = [];
    for (let s = 0; s <= 56; s++) {
      const x = (w * s) / 56;
      const y = restYAt(x) + (offsetFn ? offsetFn(x) : 0);
      pts.push(`${s === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)}`);
    }
    return pts.join(" ");
  };

  useEffect(() => {
    if (reduced) {
      const d = makePath();
      pathRef.current?.setAttribute("d", d);
      underPathRef.current?.setAttribute("d", d);
      xs.forEach((x, i) => {
        const y0 = restYAt(x);
        const len = hangLens[i];
        const ln = lineRefs.current[i];
        if (ln) {
          ln.setAttribute("x1", String(x));
          ln.setAttribute("y1", String(y0));
          ln.setAttribute("x2", String(x));
          ln.setAttribute("y2", String(y0 + len));
        }
        const tag = tagRefs.current[i];
        if (tag) {
          tag.style.left = `${x}px`;
          tag.style.top = `${y0 + len}px`;
          tag.style.transform = `translate(-50%, 0px) rotate(${i % 2 === 0 ? -2 : 2}deg)`;
        }
      });
      return;
    }

    const d = new Float32Array(NODES);
    const v = new Float32Array(NODES);
    const swing = new Float32Array(count);
    const swingV = new Float32Array(count);

    let raf = 0;
    let running = false;
    let lastTime = performance.now();
    let lastY = window.scrollY;
    let visible = false;

    const render = () => {
      const dispAtX = (x: number) => {
        const pos = (x / Math.max(1, w)) * (NODES - 1);
        const j0 = Math.max(0, Math.min(NODES - 1, Math.floor(pos)));
        const j1 = Math.min(NODES - 1, j0 + 1);
        const t = pos - j0;
        return d[j0] * (1 - t) + d[j1] * t;
      };

      pathRef.current?.setAttribute("d", makePath(dispAtX));
      underPathRef.current?.setAttribute("d", makePath(dispAtX));

      xs.forEach((x, i) => {
        const y0 = restYAt(x) + dispAtX(x);
        const L = hangLens[i];
        const a = swing[i];
        const tx = x + Math.sin(a) * L;
        const ty = y0 + Math.cos(a) * L;

        const ln = lineRefs.current[i];
        if (ln) {
          ln.setAttribute("x1", x.toFixed(1));
          ln.setAttribute("y1", y0.toFixed(1));
          ln.setAttribute("x2", tx.toFixed(1));
          ln.setAttribute("y2", ty.toFixed(1));
        }
        const tag = tagRefs.current[i];
        if (tag) {
          tag.style.left = `${tx.toFixed(1)}px`;
          tag.style.top = `${ty.toFixed(1)}px`;
          tag.style.transform = `translate(-50%, 0px) rotate(${((a * 180) / Math.PI).toFixed(2)}deg)`;
        }
      });
    };

    const step = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.03);
      lastTime = now;

      const y = window.scrollY;
      const dy = y - lastY;
      lastY = y;
      if (visible && Math.abs(dy) > 0.2) {
        const impulse = Math.max(-34, Math.min(34, dy)) * 0.85;
        for (let j = 2; j < NODES - 2; j++) {
          const phase = Math.sin(j * 0.55 + now * 0.006);
          v[j] += impulse * (0.6 + 0.4 * phase);
        }
      }

      const k = 110;
      const tension = 520;
      const damp = 5.4;
      for (let j = 1; j < NODES - 1; j++) {
        const neighbour = tension * (d[j - 1] + d[j + 1] - 2 * d[j]);
        const accel = -k * d[j] + neighbour - damp * v[j];
        v[j] += accel * dt;
      }
      for (let j = 1; j < NODES - 1; j++) {
        d[j] += v[j] * dt;
        d[j] = Math.max(-72, Math.min(72, d[j]));
      }

      let energy = 0;
      xs.forEach((x) => {
        const nj = Math.max(0, Math.min(NODES - 1, Math.round((x / Math.max(1, w)) * (NODES - 1))));
        energy += Math.abs(d[nj]);
      });

      for (let i = 0; i < count; i++) {
        const nj = Math.max(0, Math.min(NODES - 1, Math.round((xs[i] / Math.max(1, w)) * (NODES - 1))));
        const targetAngle = d[nj] * 0.012 + v[nj] * 0.0022;
        const tAcc = -95 * (swing[i] - targetAngle) - 4.8 * swingV[i];
        swingV[i] += tAcc * dt;
        swing[i] += swingV[i] * dt;
        swing[i] = Math.max(-0.55, Math.min(0.55, swing[i]));
        energy += Math.abs(swing[i]) * 60;
      }

      render();

      if (energy < 0.18 && Math.abs(dy) < 0.5) {
        d.fill(0);
        v.fill(0);
        swing.fill(0);
        swingV.fill(0);
        render();
        running = false;
        raf = 0;
        return;
      }
      raf = requestAnimationFrame(step);
    };

    const wake = () => {
      if (!running && !document.hidden) {
        running = true;
        lastTime = performance.now();
        lastY = window.scrollY;
        raf = requestAnimationFrame(step);
      }
    };

    const onScroll = () => {
      if (visible) wake();
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const r = wrapRef.current?.getBoundingClientRect();
      if (!r) return;
      const px = e.clientX - r.left;
      const py = e.clientY - r.top;
      if (py < 0 || py > r.height * 0.72) return;
      for (let j = 1; j < NODES - 1; j++) {
        const nodeX = (w * j) / (NODES - 1);
        const dist = Math.abs(nodeX - px);
        if (dist < 100) {
          v[j] += (100 - dist) * 0.08 * (e.movementY || 4);
        }
      }
      wake();
    };
    const el = wrapRef.current;
    el?.addEventListener("pointermove", onMove);

    const io = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? false;
      },
      { rootMargin: "80px 0px 80px 0px", threshold: 0.05 }
    );
    if (el) io.observe(el);

    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      el?.removeEventListener("pointermove", onMove);
      io.disconnect();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [w, h, compactTags, reduced, count]);

  const initialPath = makePath();

  return (
    <div ref={wrapRef} style={{ height: rowH }} className="relative w-full" aria-label="Skills on an elastic string">
      <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} className="pointer-events-none absolute inset-0 overflow-visible" aria-hidden="true">
        <path ref={underPathRef} d={initialPath} fill="none" stroke="#261C16" strokeOpacity="0.16" strokeWidth="5" strokeLinecap="round" />
        <path ref={pathRef} d={initialPath} fill="none" stroke={tint ? "#2C4B3B" : "#6D2628"} strokeWidth="2.5" strokeLinecap="round" />
        {xs.map((_, i) => (
          <line
            key={i}
            ref={(node) => {
              lineRefs.current[i] = node;
            }}
            x1={xs[i]}
            y1={restYAt(xs[i])}
            x2={xs[i]}
            y2={restYAt(xs[i]) + hangLens[i]}
            stroke="#5B4332"
            strokeWidth="1.5"
          />
        ))}
        {/* Brass pins holding the ends of the string into the corkboard */}
        <circle cx={3} cy={restYAt(3)} r="6.5" fill="#C8953D" stroke="#261C16" strokeWidth="1.5" />
        <circle cx={3} cy={restYAt(3)} r="2" fill="#261C16" />
        <circle cx={w - 3} cy={restYAt(w - 3)} r="6.5" fill="#C8953D" stroke="#261C16" strokeWidth="1.5" />
        <circle cx={w - 3} cy={restYAt(w - 3)} r="2" fill="#261C16" />
      </svg>

      {tags.map((tag, i) => (
        <div
          key={tag}
          ref={(node) => {
            tagRefs.current[i] = node;
          }}
          style={{
            left: xs[i],
            top: restYAt(xs[i]) + hangLens[i],
            transform: `translate(-50%, 0px) rotate(${i % 2 === 0 ? -2 : 2}deg)`,
          }}
          className={`pointer-events-auto absolute flex items-center justify-center rounded-lg border-[1.5px] border-ink text-center font-mono font-medium leading-tight shadow-[3px_3px_0_#261C16] will-change-transform ${
            compactTags ? "w-[72px] min-h-[38px] whitespace-normal px-1.5 py-1.5 text-[10px]" : "w-auto whitespace-nowrap px-3 py-2 text-xs lg:text-[13px]"
          } ${
            i % 3 === 0
              ? "bg-maroon text-cream"
              : i % 3 === 1
                ? "bg-cream text-ink"
                : "bg-forest text-cream"
          }`}
        >
          {tag}
        </div>
      ))}
    </div>
  );
}

export function SkillWave() {
  const outerRef = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(1200);

  useEffect(() => {
    const el = outerRef.current;
    if (!el) return;
    const measure = () => {
      const inner = el.clientWidth;
      if (inner > 100) setWidth(inner);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const maxPerRow = width < 420 ? 3 : width < 680 ? 4 : width < 1050 ? 6 : 8;
  const rows = chunkBalanced(skillWaveTags, maxPerRow);
  const compactTags = width < 680;

  return (
    <div className="rounded-[24px] border-[1.5px] border-ink bg-[#EAE2D2] p-4 sm:rounded-[32px] sm:p-6 lg:p-8">
      <div className="flex flex-wrap items-center justify-between gap-2 px-1 pt-1">
        <p className="font-mono-label text-[10px] text-ink/65">Specimen strings · {rows.length} threads</p>
        <p className="font-serif-display text-xs italic text-maroon sm:text-sm">Scroll past or brush the twine — it springs back.</p>
      </div>
      <div ref={outerRef} className="mt-3 space-y-1 sm:mt-4 sm:space-y-2">
        {rows.map((row, idx) => (
          <WaveStringRow
            key={`${maxPerRow}-${idx}`}
            tags={row}
            width={width}
            compactTags={compactTags}
            tint={idx % 2 === 1}
            rowSeed={idx + 2}
          />
        ))}
      </div>
    </div>
  );
}
