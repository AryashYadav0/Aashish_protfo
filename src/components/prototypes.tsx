import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Check, Monitor, RefreshCw, Smartphone, Square, Tablet, WifiOff, X } from "lucide-react";
import { useReducedMotion } from "../hooks/useMotion";

/* ------------------------------------------------------------------ */
/* 1. Large-Scale Client Website — responsive UI kit sandbox           */
/* ------------------------------------------------------------------ */
const BREAKPOINTS = [
  { key: "mobile", label: "Mobile", width: 375, icon: Smartphone },
  { key: "tablet", label: "Tablet", width: 768, icon: Tablet },
  { key: "desktop", label: "Desktop", width: 1280, icon: Monitor },
] as const;

type SectionKey = "hero" | "cards" | "form" | "footer";

const BROWSERS = [
  { name: "Chrome", ok: true },
  { name: "Firefox", ok: true },
  { name: "Safari", ok: true },
  { name: "Edge", ok: true },
];

export function ClientSiteDemo() {
  const [bpKey, setBpKey] = useState<(typeof BREAKPOINTS)[number]["key"]>("tablet");
  const [visible, setVisible] = useState<Record<SectionKey, boolean>>({
    hero: true,
    cards: true,
    form: true,
    footer: true,
  });
  const stageRef = useRef<HTMLDivElement>(null);
  const [stageWidth, setStageWidth] = useState(700);

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const measure = () => {
      const w = el.clientWidth;
      if (w > 80) setStageWidth(w);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const bp = BREAKPOINTS.find((b) => b.key === bpKey)!;
  const scale = Math.min(1, stageWidth / bp.width);
  const frameHeight = Math.round(470 * scale);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border-[1.5px] border-ink bg-cream p-3">
        <div className="flex items-center gap-2">
          <span className="font-mono-label mr-1 text-[10px] text-ink/60">Breakpoint</span>
          {BREAKPOINTS.map((b) => {
            const Icon = b.icon;
            const on = bpKey === b.key;
            return (
              <button
                key={b.key}
                type="button"
                aria-pressed={on}
                onClick={() => setBpKey(b.key)}
                className={`inline-flex items-center gap-1.5 rounded-full border-[1.5px] px-3 py-1.5 text-xs font-semibold transition-colors ${
                  on ? "border-ink bg-forest text-cream" : "border-ink/25 bg-paper text-ink hover:border-ink"
                }`}
              >
                <Icon className="h-3.5 w-3.5" /> {b.label}
                <span className="hidden font-mono text-[10px] opacity-70 sm:inline">{b.width}</span>
              </button>
            );
          })}
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="font-mono-label mr-1 text-[10px] text-ink/60">Sections</span>
          {(["hero", "cards", "form", "footer"] as SectionKey[]).map((s) => {
            const on = visible[s];
            return (
              <button
                key={s}
                type="button"
                aria-pressed={on}
                onClick={() => setVisible((v) => ({ ...v, [s]: !v[s] }))}
                className={`rounded-full border px-2.5 py-1 font-mono text-[10px] font-medium capitalize transition-colors ${
                  on ? "border-maroon bg-maroon text-cream" : "border-ink/25 bg-paper text-ink/70"
                }`}
              >
                {s}
              </button>
            );
          })}
        </div>
      </div>

      <div ref={stageRef} className="overflow-hidden rounded-2xl border-[1.5px] border-ink bg-paper-deep/60 p-3">
        <div style={{ height: frameHeight }} className="relative w-full">
          <div
            style={{
              width: bp.width,
              transform: `scale(${scale})`,
              transformOrigin: "top left",
            }}
            className="absolute left-0 top-0 overflow-hidden rounded-xl border-[1.5px] border-ink bg-cream"
          >
            {/* fake browser chrome */}
            <div className="flex items-center gap-1.5 border-b border-ink/15 bg-paper px-3 py-2">
              <span className="h-2.5 w-2.5 rounded-full bg-maroon" />
              <span className="h-2.5 w-2.5 rounded-full bg-ochre" />
              <span className="h-2.5 w-2.5 rounded-full bg-forest" />
              <span className="ml-2 truncate rounded-full bg-cream px-2 py-0.5 font-mono text-[10px] text-ink/60">
                client-site / {bpKey} · {bp.width}px
              </span>
            </div>

            <div className="px-4 py-3">
              {visible.hero && (
                <div className="mb-3 rounded-xl border border-ink/20 bg-paper p-4">
                  <p className="font-mono-label text-[10px] text-maroon">Hero · reusable</p>
                  <p className="mt-1.5 font-serif-display text-xl font-semibold text-ink sm:text-2xl">
                    Reliable infrastructure, delivered on schedule.
                  </p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    <span className="rounded-full bg-ink px-3 py-1.5 text-[11px] font-semibold text-cream">Get a quote</span>
                    <span className="rounded-full border border-ink/40 px-3 py-1.5 text-[11px] font-semibold text-ink">Our services</span>
                  </div>
                </div>
              )}

              {visible.cards && (
                <div
                  className="mb-3 grid gap-2"
                  style={{ gridTemplateColumns: bpKey === "mobile" ? "1fr" : bpKey === "tablet" ? "repeat(2, 1fr)" : "repeat(3, 1fr)" }}
                >
                  {["Design", "Execution", "Handover"].map((t) => (
                    <div key={t} className="rounded-xl border border-ink/20 bg-cream p-3">
                      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-forest text-cream">
                        <Square className="h-3.5 w-3.5" />
                      </span>
                      <p className="mt-2 text-sm font-semibold text-ink">{t}</p>
                      <div className="mt-1.5 space-y-1">
                        <div className="h-1.5 w-full rounded bg-ink/15" />
                        <div className="h-1.5 w-4/5 rounded bg-ink/15" />
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {visible.form && (
                <div className="mb-3 rounded-xl border border-ink/20 bg-paper p-4">
                  <p className="font-mono-label text-[10px] text-forest">Request form · shared fields</p>
                  <div className="mt-2 grid gap-2" style={{ gridTemplateColumns: bpKey === "mobile" ? "1fr" : "1fr 1fr" }}>
                    {["Name", "Email", "Phone", "Project type"].map((f) => (
                      <div key={f} className="rounded-lg border border-ink/25 bg-cream px-2.5 py-2 text-[11px] text-ink/60">
                        {f}
                      </div>
                    ))}
                  </div>
                  <div className="mt-2 rounded-lg bg-maroon px-3 py-2 text-center text-[11px] font-semibold text-cream">Submit request</div>
                </div>
              )}

              {visible.footer && (
                <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-ink px-4 py-3 text-cream">
                  <span className="text-[11px] font-semibold">Client site footer</span>
                  <span className="font-mono text-[10px] opacity-70">4 links · reused everywhere</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border-[1.5px] border-ink bg-cream p-4">
          <p className="font-mono-label text-[10px] text-maroon">Cross-browser verified</p>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {BROWSERS.map((b) => (
              <span key={b.name} className="inline-flex items-center gap-1.5 rounded-full border border-forest/40 bg-paper px-2.5 py-1.5 text-xs font-medium text-forest">
                <Check className="h-3 w-3" /> {b.name}
              </span>
            ))}
          </div>
          <p className="mt-3 text-xs leading-relaxed text-ink/70">
            Device emulation plus real handsets — the shared breakpoint scale removed the tablet-only horizontal scroll.
          </p>
        </div>
        <div className="rounded-2xl border-[1.5px] border-ink bg-cream p-4">
          <p className="font-mono-label text-[10px] text-forest">Library at a glance</p>
          <ul className="mt-2.5 space-y-1.5 text-xs text-ink/80">
            <li className="flex items-center gap-2"><Check className="h-3 w-3 text-forest" /> 40+ typed, props-driven components</li>
            <li className="flex items-center gap-2"><Check className="h-3 w-3 text-forest" /> One breakpoint scale, no per-page media queries</li>
            <li className="flex items-center gap-2"><Check className="h-3 w-3 text-forest" /> Single REST service layer with shared states</li>
            <li className="flex items-center gap-2"><Check className="h-3 w-3 text-forest" /> Flexbox + Grid layout primitives</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 2. AI-Powered Chat Application — working chat sandbox               */
/* ------------------------------------------------------------------ */
type ChatRole = "user" | "ai" | "error";
interface ChatMsg {
  id: number;
  role: ChatRole;
  text: string;
}

const CHAT_REPLIES: { match: string[]; reply: string }[] = [
  {
    match: ["react", "component", "hook"],
    reply:
      "Reusable React components start with props-driven design. Keep state as close to where it is used as possible, lift it only when two siblings genuinely need it, and derive values during render instead of storing duplicates in state.",
  },
  {
    match: ["api", "rest", "fetch", "axios"],
    reply:
      "For REST integration I keep one service layer: request building, timeouts, aborting stale calls and mapping errors into plain language. Components then only ever see loading, data or error — never raw fetch plumbing.",
  },
  {
    match: ["state", "redux", "context"],
    reply:
      "Redux Toolkit suits cross-feature state with clear slices and async thunks. Context API is better for low-frequency values like theme or auth. For anything local, useState plus derived values is usually the cleanest answer.",
  },
  {
    match: ["responsive", "css", "tailwind", "layout"],
    reply:
      "Mobile-first means designing the 320px layout first, then adding breakpoints only where content genuinely needs to reflow. Flexbox for one-dimensional rows, CSS Grid for two-dimensional page structure.",
  },
  {
    match: ["performance", "render", "slow"],
    reply:
      "Measure before optimising: React DevTools Profiler shows exactly which component re-rendered. The usual wins are memoised list items, stable callback identities and windowed rendering for long lists.",
  },
  {
    match: ["accessibility", "a11y", "focus"],
    reply:
      "Semantic HTML first — landmarks, headings in order, real buttons. Then visible focus states, keyboard operability for every interaction, and ARIA only where semantics alone cannot express the behaviour.",
  },
];

const FALLBACK_REPLIES = [
  "That's a good question. In practice I'd start with the smallest change that proves the idea, then measure it in Chrome DevTools before scaling it up.",
  "Here's how I'd approach it: define the states first (loading, empty, error, success), then build the interface around them so failure is never a surprise.",
  "From what you've described, the cleanest path is a shared component with sensible defaults and props for the parts that genuinely differ.",
];

type ChatState = "idle" | "sending" | "streaming" | "complete" | "error";

export function AIChatDemo() {
  const reduced = useReducedMotion();
  const [messages, setMessages] = useState<ChatMsg[]>([
    { id: 1, role: "ai", text: "Hi! I'm a sandbox assistant running this chat UI. Ask me about React state, REST integration, Tailwind or accessibility." },
  ]);
  const [input, setInput] = useState("");
  const [state, setState] = useState<ChatState>("idle");
  const [failNext, setFailNext] = useState(false);
  const [pendingText, setPendingText] = useState<string | null>(null);
  const timers = useRef<number[]>([]);
  const listRef = useRef<HTMLDivElement>(null);
  const nextId = useRef(2);

  useEffect(() => {
    const el = listRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages, state]);

  useEffect(() => () => timers.current.forEach((t) => window.clearTimeout(t)), []);

  const answerFor = (q: string) => {
    const lower = q.toLowerCase();
    const hit = CHAT_REPLIES.find((r) => r.match.some((m) => lower.includes(m)));
    if (hit) return hit.reply;
    return FALLBACK_REPLIES[Math.floor(Math.random() * FALLBACK_REPLIES.length)];
  };

  const respond = useCallback(
    (question: string, forceSuccess = false) => {
      const aiId = ++nextId.current;
      if (failNext && !forceSuccess) {
        setMessages((m) => [...m, { id: aiId, role: "error", text: "Request to the AI service failed (504 gateway timeout)." }]);
        setState("error");
        setPendingText(question);
        return;
      }
      setMessages((m) => [...m, { id: aiId, role: "ai", text: "" }]);
      setState("streaming");
      const full = answerFor(question);

      if (reduced) {
        setMessages((m) => m.map((msg) => (msg.id === aiId ? { ...msg, text: full } : msg)));
        setState("complete");
        return;
      }

      const words = full.split(" ");
      let i = 0;
      const stream = () => {
        i += Math.max(1, Math.round(words.length / 14));
        const chunk = words.slice(0, i).join(" ");
        setMessages((m) => m.map((msg) => (msg.id === aiId ? { ...msg, text: chunk } : msg)));
        if (i >= words.length) {
          setState("complete");
        } else {
          timers.current.push(window.setTimeout(stream, 90));
        }
      };
      timers.current.push(window.setTimeout(stream, 90));
    },
    [failNext, reduced]
  );

  const send = () => {
    const text = input.trim();
    if (!text || state === "sending" || state === "streaming") return;
    const userId = ++nextId.current;
    setMessages((m) => [...m, { id: userId, role: "user", text }]);
    setInput("");
    setState("sending");
    const t = window.setTimeout(() => respond(text), reduced ? 120 : 520);
    timers.current.push(t);
  };

  const retry = () => {
    const q = pendingText;
    if (!q) return;
    setPendingText(null);
    // A retry is an explicit user action — it always goes through, so the
    // simulated-failure toggle is bypassed for this one request.
    setFailNext(false);
    setMessages((m) => m.filter((msg, i) => !(msg.role === "error" && i === m.length - 1)));
    setState("sending");
    const t = window.setTimeout(() => respond(q, true), reduced ? 120 : 420);
    timers.current.push(t);
  };

  const stop = () => {
    timers.current.forEach((t) => window.clearTimeout(t));
    timers.current = [];
    setMessages((m) => m.map((msg) => (msg.role === "ai" && !msg.text ? { ...msg, role: "error", text: "Response stopped before completion." } : msg)));
    setState("idle");
  };

  const stateLabel: Record<ChatState, string> = {
    idle: "idle",
    sending: "sending → awaiting service",
    streaming: "streaming response",
    complete: "complete",
    error: "error · retry available",
  };

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
      <div className="md:col-span-8 overflow-hidden rounded-2xl border-[1.5px] border-ink bg-cream">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-ink/15 bg-paper px-4 py-2.5">
          <span className="inline-flex items-center gap-2 font-mono-label text-[10px] text-ink/70">
            <span className="h-2 w-2 rounded-full bg-forest" /> Chat composer · reusable components
          </span>
          <span className="font-mono text-[10px] text-maroon">state: {stateLabel[state]}</span>
        </div>

        <div ref={listRef} className="max-h-[300px] min-h-[220px] space-y-3 overflow-y-auto px-4 py-4">
          {messages.map((m) => (
            <div key={m.id} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
              {m.role === "error" ? (
                <div className="flex max-w-[85%] items-start gap-2 rounded-xl border-[1.5px] border-maroon bg-maroon/10 px-3 py-2.5">
                  <WifiOff className="mt-0.5 h-3.5 w-3.5 shrink-0 text-maroon" />
                  <div>
                    <p className="text-xs font-semibold text-maroon">{m.text}</p>
                    {pendingText && (
                      <button
                        type="button"
                        onClick={retry}
                        className="mt-1.5 inline-flex items-center gap-1.5 rounded-full bg-maroon px-2.5 py-1 text-[11px] font-semibold text-cream hover:bg-forest"
                      >
                        <RefreshCw className="h-3 w-3" /> Retry request
                      </button>
                    )}
                  </div>
                </div>
              ) : (
                <div
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
                    m.role === "user" ? "bg-ink text-cream" : "border border-ink/15 bg-paper text-ink"
                  }`}
                >
                  {m.text || (
                    <span className="inline-flex items-center gap-1 py-1" aria-label="Assistant is typing">
                      {[0, 1, 2].map((d) => (
                        <span
                          key={d}
                          className="h-1.5 w-1.5 rounded-full bg-ink/50"
                          style={{ animation: reduced ? undefined : `caretBlink 1s ${d * 0.18}s infinite` }}
                        />
                      ))}
                    </span>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="border-t border-ink/15 bg-paper px-3 py-3">
          <div className="flex items-center gap-2">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  send();
                }
              }}
              placeholder="Ask about React, REST APIs or Tailwind…"
              aria-label="Message the sandbox assistant"
              className="min-w-0 flex-1 rounded-full border-[1.5px] border-ink bg-cream px-4 py-2.5 text-sm text-ink focus:outline-none focus:ring-2 focus:ring-forest"
            />
            {state === "streaming" ? (
              <button
                type="button"
                onClick={stop}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-full border-[1.5px] border-maroon bg-paper px-3.5 py-2.5 text-xs font-semibold text-maroon hover:bg-maroon hover:text-cream"
              >
                <X className="h-3.5 w-3.5" /> Stop
              </button>
            ) : (
              <button
                type="button"
                onClick={send}
                disabled={state === "sending"}
                className="shrink-0 rounded-full bg-forest px-4 py-2.5 text-xs font-semibold text-cream transition-colors hover:bg-maroon disabled:opacity-50"
              >
                Send
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-4 md:col-span-4">
        <div className="rounded-2xl border-[1.5px] border-ink bg-paper p-4">
          <p className="font-mono-label text-[10px] text-maroon">Designed states</p>
          <ul className="mt-2.5 space-y-1.5 text-xs text-ink/80">
            {["idle", "sending", "streaming", "complete", "error"].map((s) => (
              <li key={s} className={`flex items-center gap-2 ${state === s ? "font-semibold text-forest" : ""}`}>
                <span className={`h-1.5 w-1.5 rounded-full ${state === s ? "bg-forest" : "bg-ink/25"}`} /> {s}
              </li>
            ))}
          </ul>
        </div>

        <label className="flex cursor-pointer items-center justify-between rounded-2xl border-[1.5px] border-ink bg-cream p-4 text-xs">
          <span className="font-medium leading-snug">
            Simulate API failure
            <span className="mt-0.5 block text-[11px] text-ink/60">Next request returns a 504 to test the retry flow.</span>
          </span>
          <input type="checkbox" checked={failNext} onChange={(e) => setFailNext(e.target.checked)} className="h-4 w-4 accent-[#6D2628]" />
        </label>

        <div className="rounded-2xl border-[1.5px] border-ink bg-forest p-4 text-cream">
          <p className="font-mono-label text-[10px] text-ochre">Reused components</p>
          <p className="mt-2 text-xs leading-relaxed text-paper/85">
            MessageList, MessageBubble, TypingIndicator, Composer and ErrorBanner — each prop-driven and reused in a second product surface unchanged.
          </p>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 3. Build-X Website & Portfolio — section builder sandbox             */
/* ------------------------------------------------------------------ */
const ACCENTS = [
  { key: "terra", label: "Terracotta", hex: "#BC5A37" },
  { key: "forest", label: "Forest", hex: "#2C4B3B" },
  { key: "maroon", label: "Maroon", hex: "#6D2628" },
] as const;

const BX_SECTIONS = ["hero", "services", "projects", "contact"] as const;
type BxSection = (typeof BX_SECTIONS)[number];

export function BuildXDemo() {
  const [sections, setSections] = useState<Record<BxSection, boolean>>({
    hero: true,
    services: true,
    projects: true,
    contact: true,
  });
  const [accent, setAccent] = useState<(typeof ACCENTS)[number]["key"]>("terra");
  const [mobile, setMobile] = useState(false);
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (count >= 128) return;
    const t = window.setTimeout(() => setCount((c) => Math.min(128, c + 8)), 70);
    return () => window.clearTimeout(t);
  }, [count]);

  const hex = ACCENTS.find((a) => a.key === accent)!.hex;
  const ordered = useMemo(() => BX_SECTIONS.filter((s) => sections[s]), [sections]);

  const toggle = (s: BxSection) => setSections((v) => ({ ...v, [s]: !v[s] }));

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border-[1.5px] border-ink bg-cream p-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono-label mr-1 text-[10px] text-ink/60">Sections</span>
          {BX_SECTIONS.map((s) => {
            const on = sections[s];
            return (
              <button
                key={s}
                type="button"
                aria-pressed={on}
                onClick={() => toggle(s)}
                className={`rounded-full border-[1.5px] px-3 py-1.5 text-xs font-semibold capitalize transition-colors ${
                  on ? "border-ink bg-ink text-cream" : "border-ink/25 bg-paper text-ink/70"
                }`}
              >
                {s}
              </button>
            );
          })}
        </div>
        <div className="flex items-center gap-2">
          <span className="font-mono-label text-[10px] text-ink/60">Accent</span>
          {ACCENTS.map((a) => (
            <button
              key={a.key}
              type="button"
              aria-label={`${a.label} accent`}
              aria-pressed={accent === a.key}
              onClick={() => setAccent(a.key)}
              className={`h-7 w-7 rounded-full border-2 transition-transform ${accent === a.key ? "scale-110 border-ink" : "border-ink/30"}`}
              style={{ background: a.hex }}
            />
          ))}
          <button
            type="button"
            onClick={() => setMobile((m) => !m)}
            aria-pressed={mobile}
            className={`ml-1 inline-flex items-center gap-1.5 rounded-full border-[1.5px] px-3 py-1.5 text-xs font-semibold ${
              mobile ? "border-ink bg-forest text-cream" : "border-ink/25 bg-paper text-ink"
            }`}
          >
            {mobile ? <Smartphone className="h-3.5 w-3.5" /> : <Monitor className="h-3.5 w-3.5" />}
            {mobile ? "Mobile" : "Desktop"}
          </button>
        </div>
      </div>

      <div className="rounded-2xl border-[1.5px] border-ink bg-paper-deep/60 p-3">
        <div className={`mx-auto overflow-hidden rounded-xl border-[1.5px] border-ink bg-cream ${mobile ? "max-w-[340px]" : "w-full"}`}>
          <div className="flex items-center justify-between border-b border-ink/15 bg-paper px-3 py-2">
            <span className="font-serif-display text-sm font-bold text-ink">BUILD<span style={{ color: hex }}>X</span></span>
            <span className="hidden gap-3 text-[11px] font-medium text-ink/70 sm:flex">
              <span>Services</span>
              <span>Projects</span>
              <span>Contact</span>
            </span>
            <span className="rounded-full px-2.5 py-1 text-[10px] font-semibold text-cream" style={{ background: hex }}>
              Get a quote
            </span>
          </div>

          {ordered.length === 0 && (
            <p className="px-4 py-10 text-center text-sm text-ink/60">No sections selected — toggle one above to compose the page.</p>
          )}

          {ordered.includes("hero") && (
            <div className="border-b border-ink/10 px-5 py-6" style={{ background: "#FAF6EE" }}>
              <p className="font-mono-label text-[10px]" style={{ color: hex }}>
                Construction services
              </p>
              <p className="mt-2 font-serif-display text-2xl font-semibold leading-tight text-ink sm:text-3xl">
                Built to last. Delivered on time.
              </p>
              <p className="mt-2 max-w-md text-xs leading-relaxed text-ink/70 sm:text-sm">
                Residential and commercial construction handled end to end — planning, execution and handover.
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                <span className="rounded-full px-3.5 py-2 text-[11px] font-semibold text-cream" style={{ background: hex }}>
                  View projects
                </span>
                <span className="rounded-full border border-ink/35 px-3.5 py-2 text-[11px] font-semibold text-ink">Our process</span>
              </div>
            </div>
          )}

          {ordered.includes("services") && (
            <div className="border-b border-ink/10 px-5 py-5">
              <p className="font-mono-label text-[10px] text-ink/60">Services · section</p>
              <div className={`mt-2.5 grid gap-2.5 ${mobile ? "grid-cols-1" : "grid-cols-3"}`}>
                {["Planning", "Execution", "Handover"].map((s) => (
                  <div key={s} className="rounded-xl border border-ink/20 bg-paper p-3">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg text-cream" style={{ background: hex }}>
                      <Square className="h-3.5 w-3.5" />
                    </span>
                    <p className="mt-2 text-sm font-semibold text-ink">{s}</p>
                    <div className="mt-1.5 space-y-1">
                      <div className="h-1.5 w-full rounded bg-ink/15" />
                      <div className="h-1.5 w-3/4 rounded bg-ink/15" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {ordered.includes("projects") && (
            <div className="border-b border-ink/10 px-5 py-5">
              <p className="font-mono-label text-[10px] text-ink/60">Projects · section</p>
              <div className={`mt-2.5 grid gap-2.5 ${mobile ? "grid-cols-1" : "grid-cols-2"}`}>
                {["Residential tower", "Retail complex"].map((p) => (
                  <div key={p} className="overflow-hidden rounded-xl border border-ink/20">
                    <div className="h-16 w-full" style={{ background: `linear-gradient(0deg, ${hex}22, ${hex}22), #E6DDCC` }} />
                    <div className="flex items-center justify-between bg-cream px-3 py-2">
                      <span className="text-xs font-semibold text-ink">{p}</span>
                      <span className="font-mono text-[10px] text-ink/60">2025</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {ordered.includes("contact") && (
            <div className="px-5 py-5">
              <div className="rounded-xl border-[1.5px] border-ink p-4 text-cream" style={{ background: hex }}>
                <p className="font-serif-display text-lg font-semibold">Start your build with us</p>
                <div className="mt-3 flex flex-wrap items-center gap-3">
                  <div className="flex-1 rounded-lg border border-cream/40 px-3 py-2 text-[11px] text-cream/80">your@email.com</div>
                  <span className="rounded-full bg-cream px-3.5 py-2 text-[11px] font-semibold text-ink">Request callback</span>
                </div>
                <p className="mt-3 font-mono text-[10px] text-cream/75">Projects delivered: {count}</p>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border-[1.5px] border-ink bg-cream p-4">
          <p className="font-mono-label text-[10px] text-maroon">Why sections?</p>
          <p className="mt-2 text-xs leading-relaxed text-ink/75">
            Composing pages from self-contained sections means marketing can reorder the page without a developer re-checking layout — spacing rhythm lives inside each section.
          </p>
        </div>
        <div className="rounded-2xl border-[1.5px] border-ink bg-cream p-4">
          <p className="font-mono-label text-[10px] text-forest">Shared with this portfolio</p>
          <ul className="mt-2 space-y-1.5 text-xs text-ink/80">
            <li className="flex items-center gap-2"><Check className="h-3 w-3 text-forest" /> One Tailwind type scale and spacing rhythm</li>
            <li className="flex items-center gap-2"><Check className="h-3 w-3 text-forest" /> Semantic landmarks and visible focus states</li>
            <li className="flex items-center gap-2"><Check className="h-3 w-3 text-forest" /> Responsive images with explicit dimensions</li>
            <li className="flex items-center gap-2"><Check className="h-3 w-3 text-forest" /> Lazy loading below the fold</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
