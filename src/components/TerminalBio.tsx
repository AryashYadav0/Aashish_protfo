import { useEffect, useRef, useState } from "react";
import { Terminal as TerminalIcon } from "lucide-react";
import { contactEmail, phone, profiles, projects, socials } from "../data/portfolio";

interface Line {
  id: number;
  kind: "input" | "out" | "accent" | "dim";
  text: string;
}

const FILES: Record<string, string[]> = {
  "about.sh": [
    "#!/usr/bin/env bash",
    "# Aashish Mandal — frontend developer, component nerd",
    "",
    'NAME="Aashish Mandal"',
    'ROLE="Frontend Developer"',
    'BASE="Noida, Uttar Pradesh, India (IST)"',
    'EXPERIENCE="2+ years building production interfaces"',
    'STACK="React.js · Next.js · TypeScript · Tailwind CSS"',
    "",
    "echo \"I build responsive, reusable UI components, wire them to REST APIs,",
    "     manage state cleanly, and optimise for performance across devices.\"",
  ],
  "stack.json": [
    "{",
    '  "languages":  ["JavaScript (ES6+)", "TypeScript", "HTML5", "CSS3"],',
    '  "frameworks": ["React.js", "Next.js", "React Router", "Redux Toolkit", "Context API"],',
    '  "styling":    ["Tailwind CSS", "Bootstrap", "Flexbox", "Grid", "Mobile-first", "Accessibility"],',
    '  "api":        ["REST", "GraphQL", "Fetch/Axios", "WebSockets", "JSON", "CORS"],',
    '  "tooling":    ["Jest", "React Testing Library", "Git/GitHub", "Vite", "DevTools", "Postman"],',
    '  "other":      ["DSA", "OOP", "Generative AI", "Prompt Engineering", "AI API Integration"]',
    "}",
  ],
  "experience.log": [
    "> FRONTEND ENGINEER — ElevaBe Digital Pvt. Ltd., New Delhi   Mar 2026 – Present",
    "  Production interfaces · reusable modular components · REST + dynamic data",
    "",
    "> FRONTEND DEVELOPER — SSK BYTES Pvt. Ltd., Noida             May 2023 – Mar 2026",
    "  Client websites · React state · cross-browser compatibility",
    "",
    "> FRONTEND ENGINEER INTERN — Yaitken Software Solutions       Jun 2024 – May 2025",
    "  Responsive websites · API integration · debugging · Git",
  ],
  "now.txt": [
    "> CURRENTLY ON MY DESK",
    "",
    "• Building reusable component libraries for production React apps.",
    "• Wiring REST and AI service endpoints into calm, explicit UI states.",
    "• Deepening Jest + React Testing Library coverage on shared components.",
    "• Weekend ritual: filter coffee, a paper notebook and a refactor sprint.",
  ],
};

const COMMANDS = ["help", "whoami", "skills", "projects", "contact", "motto", "ls", "clear"];

let lineId = 100;

export function TerminalBio() {
  const [tab, setTab] = useState<keyof typeof FILES>("about.sh");
  const [input, setInput] = useState("");
  const [lines, setLines] = useState<Line[]>([
    { id: 1, kind: "accent", text: "Welcome to aashish@dev — Frontend Developer interactive shell." },
    { id: 2, kind: "dim", text: "Type a command below or tap a chip. Start with 'help'." },
  ]);
  const bodyRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const el = bodyRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [lines]);

  const push = (items: Omit<Line, "id">[]) => {
    setLines((prev) => [...prev, ...items.map((it) => ({ ...it, id: ++lineId }))].slice(-90));
  };

  const runCommand = (raw: string) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;
    push([{ kind: "input", text: `aashish@dev:~$ ${raw}` }]);

    switch (cmd) {
      case "help":
        push([
          { kind: "out", text: "Available commands:" },
          { kind: "accent", text: "  whoami    who is Aashish and what does he build" },
          { kind: "accent", text: "  skills    core stack & tools (or see Skill Inventory above)" },
          { kind: "accent", text: "  projects  list the five featured case studies" },
          { kind: "accent", text: "  contact   email & social handles" },
          { kind: "accent", text: "  motto     the four words on the wall above my desk" },
          { kind: "accent", text: "  clear     wipe terminal output" },
        ]);
        break;
      case "whoami":
        push([
          { kind: "accent", text: "Aashish Mandal — Frontend Developer based in Noida, Uttar Pradesh, India." },
          { kind: "out", text: "2+ years building responsive, scalable, user-friendly web interfaces." },
          { kind: "out", text: "Sweet spot: reusable UI components, REST API integration, state management and performance optimization." },
        ]);
        break;
      case "skills":
        push([
          { kind: "accent", text: "Languages:  JavaScript (ES6+), TypeScript, HTML5, CSS3" },
          { kind: "out", text: "Frameworks: React.js, Next.js, React Router, Redux Toolkit, Context API" },
          { kind: "out", text: "Styling:    Tailwind CSS, Bootstrap, Flexbox, Grid, Mobile-first, Accessibility" },
          { kind: "out", text: "API & Web:  REST APIs, GraphQL, Fetch/Axios, WebSockets, JSON, CORS" },
          { kind: "out", text: "Tools:      Jest, React Testing Library, Git/GitHub, Vite, DevTools, Postman" },
          { kind: "dim", text: "Other:      DSA, OOP, Generative AI & Prompt Engineering, AI API Integration" },
        ]);
        break;
      case "projects":
        push([
          ...projects.map((p, i) => ({
            kind: i % 2 === 0 ? ("accent" as const) : ("out" as const),
            text: `0${i + 1} · ${p.title.padEnd(19, " ")} (${p.year}) — ${p.subtitle}`,
          })),
          { kind: "dim", text: "Open the Work page to filter and read each full case study." },
        ]);
        break;
      case "contact":
        push([
          { kind: "accent", text: `Email: ${contactEmail}` },
          { kind: "accent", text: `Phone: ${phone.display}` },
          { kind: "out", text: `Location: ${profiles.location}` },
          { kind: "out", text: `Socials: ${socials.map((s) => s.label).join(" · ")}` },
          { kind: "dim", text: "Open the Contact page for a 4-step project brief builder." },
        ]);
        break;
      case "motto":
      case "code": 
        push([
          { kind: "accent", text: "Code.  Build.  Innovate.  Grow." },
          { kind: "dim", text: "— Painted on the poster above my desk." },
        ]);
        break;
      case "ls":
        push([{ kind: "out", text: "about.sh    stack.json    experience.log    now.txt    case-studies/" }]);
        break;
      case "clear":
        setLines([]);
        break;
      default:
        push([
          { kind: "out", text: `Command not found: ${raw.trim()}. Try 'help'.` },
        ]);
    }
    setInput("");
  };

  return (
    <div className="overflow-hidden rounded-2xl border-2 border-ink bg-[#231A15] text-cream shadow-[8px_8px_0_#6D2628]">
      {/* Flat title bar — solid squares, no glow */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-cream/15 bg-[#2E221B] px-4 py-3">
        <div className="flex items-center gap-2" aria-hidden="true">
          <span className="h-3 w-3 rounded-sm bg-maroon" />
          <span className="h-3 w-3 rounded-sm bg-ochre" />
          <span className="h-3 w-3 rounded-sm bg-forest" />
        </div>
        <div className="flex items-center gap-1.5 font-mono text-xs text-cream/75">
          <TerminalIcon className="h-3.5 w-3.5" /> aashish@dev: ~
        </div>
        <span className="hidden font-mono text-[10px] text-cream/45 sm:inline">zsh · utf-8</span>
      </div>

      {/* File tabs */}
      <div role="tablist" aria-label="Bio files" className="flex flex-wrap border-b border-cream/15 bg-[#261C16] px-2 pt-2">
        {(Object.keys(FILES) as (keyof typeof FILES)[]).map((f) => (
          <button
            key={f}
            role="tab"
            aria-selected={tab === f}
            type="button"
            onClick={() => setTab(f)}
            className={`rounded-t-lg px-3.5 py-2 font-mono text-xs transition-colors sm:px-4 ${
              tab === f ? "bg-[#231A15] text-ochre border-t-2 border-maroon" : "text-cream/60 hover:text-cream"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <div ref={bodyRef} className="max-h-[420px] min-h-[330px] overflow-y-auto px-4 py-4 font-mono text-xs leading-relaxed sm:px-6 sm:py-5 sm:text-[13px]">
        <pre className="whitespace-pre-wrap font-mono text-cream/85">
          {FILES[tab].map((line, i) => (
            <div
              key={`${tab}-${i}`}
              className={
                line.startsWith("#") || line.startsWith(">")
                  ? "text-ochre"
                  : line.includes("ROLE") || line.includes("MOTTO")
                    ? "text-[#8FC4A4]"
                    : "text-cream/85"
              }
            >
              {line || " "}
            </div>
          ))}
        </pre>

        <div className="my-4 border-t border-cream/10 pt-4" aria-live="polite">
          {lines.map((l) => (
            <p
              key={l.id}
              className={`whitespace-pre-wrap break-words py-0.5 ${
                l.kind === "input"
                  ? "mt-2 font-semibold text-cream"
                  : l.kind === "accent"
                    ? "text-[#8FC4A4]"
                    : l.kind === "dim"
                      ? "text-cream/50"
                      : "text-[#E7B68A]"
              }`}
            >
              {l.text}
            </p>
          ))}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            runCommand(input);
          }}
          className="mt-3 flex items-center gap-2 border-t border-cream/10 pt-3"
        >
          <label htmlFor="terminal-input" className="shrink-0 text-[#8FC4A4]">
            aashish@dev:~$
          </label>
          <input
            id="terminal-input"
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            autoComplete="off"
            spellCheck={false}
            placeholder="type 'help'…"
            className="min-w-0 flex-1 bg-transparent font-mono text-cream placeholder:text-cream/30 focus:outline-none"
          />
        </form>
      </div>

      <div className="flex flex-wrap items-center gap-2 border-t border-cream/15 bg-[#2E221B] px-3 py-3 sm:px-4">
        <span className="font-mono text-[10px] text-cream/55">Run:</span>
        {COMMANDS.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => {
              runCommand(c);
              inputRef.current?.focus();
            }}
            className="rounded-md border border-cream/20 bg-[#231A15] px-2.5 py-1.5 font-mono text-[11px] text-cream/85 transition-colors hover:border-ochre hover:text-ochre"
          >
            {c}
          </button>
        ))}
      </div>
    </div>
  );
}
