import fo800 from "../assets/folio-800.webp";
import fo1600 from "../assets/folio-1600.webp";
import foTall from "../assets/folio-tall.webp";

import ai800 from "../assets/aichat-800.webp";
import ai1600 from "../assets/aichat-1600.webp";
import aiTall from "../assets/aichat-tall.webp";

import bx800 from "../assets/buildx-800.webp";
import bx1600 from "../assets/buildx-1600.webp";
import bxTall from "../assets/buildx-tall.webp";

export const phone = {
  display: "+91 8102883782",
  href: "tel:+918102883782",
  label: "Phone",
};

export const profiles = {
  name: "Aashish Mandal",
  firstName: "Aashish",
  initials: "AM",
  role: "Frontend Developer",
  location: "Noida, Uttar Pradesh, India",
  locationShort: "Noida, India",

  summary:
    "Frontend Developer with 2+ years of experience building responsive, scalable and user-friendly web interfaces using React.js, Next.js, TypeScript and JavaScript — skilled in reusable UI components, REST API integration, state management and performance optimization.",
  tagline: "Code. Build. Innovate. Grow.",
};

export interface Project {
  slug: string;
  title: string;
  monogram: string;
  subtitle: string;
  summary: string;
  role: string;
  roleGroup: "Frontend Developer" | "Frontend Engineer";
  year: number;
  duration: string;
  client: string;
  stack: string[];
  stackGroups: string[];
  image: string;
  image2x: string;
  tallImage: string;
  accent: string;
  surface: string;
  problemIntro: string;
  problemPoints: string[];
  approachIntro: string;
  approachSteps: { title: string; detail: string }[];
  outcomeIntro: string;
  metrics: { value: string; label: string }[];
  quote: { text: string; author: string; role: string };
  prototypeLabel: string;
  galleryNotes: [string, string];
}

export const projects: Project[] = [
  {
    slug: "large-scale-client-website",
    title: "Large-Scale Client Website",
    monogram: "LW",
    subtitle: "Production-facing website built on reusable UI",
    summary:
      "Responsive interfaces and a reusable component layer for a high-traffic production client site — built to stay consistent across browsers, breakpoints and the whole team.",
    role: "Frontend Developer",
    roleGroup: "Frontend Developer",
    year: 2024,
    duration: "Client engagement · SSK BYTES Pvt. Ltd., Noida",
    client: "SSK BYTES Pvt. Ltd. · Client Services",
    stack: ["React.js", "JavaScript", "HTML5", "CSS3", "REST APIs", "Git/GitHub"],
    stackGroups: ["React.js", "JavaScript", "REST APIs"],
    image: fo800,
    image2x: fo1600,
    tallImage: foTall,
    accent: "#6D2628",
    surface: "#E6DDCC",
    problemIntro:
      "A production-facing client website had grown feature by feature, leaving duplicated markup, inconsistent spacing and layout bugs that only appeared on certain browsers and mid-size viewports.",
    problemPoints: [
      "The same hero, card and form patterns were rebuilt in several places, so every design change meant edits scattered across many files.",
      "Layouts broke on older browsers and tablet widths, with horizontal scroll appearing only between certain breakpoints.",
      "REST calls were written per page with no shared layer, so loading and error states were handled differently everywhere.",
    ],
    approachIntro:
      "We rebuilt the front end around a small, well-documented component library and one responsive layout system that every page could compose from.",
    approachSteps: [
      {
        title: "Reusable component library",
        detail:
          "Extracted buttons, cards, form fields, navigation and layout shells into typed, props-driven React components reused across every page of the site.",
      },
      {
        title: "Mobile-first responsive system",
        detail:
          "Standardised on Flexbox and CSS Grid with a shared breakpoint scale, removing page-specific media queries and the tablet-only horizontal scroll.",
      },
      {
        title: "Centralised REST data layer",
        detail:
          "Moved fetching into a single service layer with loading, empty and error states handled once instead of being re-implemented per page.",
      },
      {
        title: "Cross-browser & device QA",
        detail:
          "Debugged with Chrome DevTools device emulation and real handsets, then locked regressions down with component tests before each release.",
      },
    ],
    outcomeIntro:
      "The site shipped to production with a component library that later features could build on without re-inventing markup or restyling from scratch.",
    metrics: [
      { value: "40+", label: "Reusable UI components powering every page" },
      { value: "0px", label: "Horizontal overflow from 320px up to 4K" },
      { value: "3×", label: "Faster page assembly once the library landed" },
    ],
    quote: {
      text: "The new component library meant our marketing pages finally looked like one product instead of five.",
      author: "Product Team",
      role: "SSK BYTES Pvt. Ltd.",
    },
    prototypeLabel: "Open the responsive UI kit sandbox",
    galleryNotes: [
      "Component library documented page by page for the whole team",
      "Production client site verified on real devices and browsers",
    ],
  },
  {
    slug: "ai-powered-chat-application",
    title: "AI-Powered Chat Application",
    monogram: "AI",
    subtitle: "Conversational UI with designed failure states",
    summary:
      "Reusable chat components with dynamic message, loading and error states — wired to a REST-backed AI service and tuned so nothing ever appears stuck.",
    role: "Frontend Engineer",
    roleGroup: "Frontend Engineer",
    year: 2025,
    duration: "Product build · ElevaBe Digital Pvt. Ltd., New Delhi",
    client: "ElevaBe Digital Pvt. Ltd. · Product Engineering",
    stack: ["React.js", "REST APIs", "Fetch/Axios", "Redux Toolkit", "Tailwind CSS", "Vite"],
    stackGroups: ["React.js", "REST APIs", "Tailwind CSS"],
    image: ai800,
    image2x: ai1600,
    tallImage: aiTall,
    accent: "#2C4B3B",
    surface: "#FAF6EE",
    problemIntro:
      "Chat interfaces look simple until every state has to survive reality — slow model responses, dropped requests, long conversations and users who send three messages in a row.",
    problemPoints: [
      "Message, loading and error states were handled inline, so failures showed up as stuck spinners or silently empty threads.",
      "Long conversations re-rendered the entire list on every keystroke, making the composer feel sluggish.",
      "Conversation history and prompt context were assembled ad hoc at each call site instead of in one place.",
    ],
    approachIntro:
      "I built the chat as a small set of composable components driven by one explicit reducer, so every possible state — including failure — has a designed response.",
    approachSteps: [
      {
        title: "Composable chat components",
        detail:
          "MessageList, MessageBubble, TypingIndicator, Composer and ErrorBanner built as reusable, prop-driven pieces rather than one tangled screen.",
      },
      {
        title: "Explicit state reducer",
        detail:
          "idle → sending → streaming → complete / error transitions with retry, so the interface can never get caught between two states.",
      },
      {
        title: "REST integration with the AI service",
        detail:
          "Fetch/Axios client handling request timeouts, aborting stale requests and mapping raw API failures into plain-language messages.",
      },
      {
        title: "Performance on long threads",
        detail:
          "Windowed message rendering and memoised bubbles keeping typing responsive with hundreds of messages in the transcript.",
      },
    ],
    outcomeIntro:
      "The chat shipped with failure states users actually understand, and its components were reused in a second product surface without changes.",
    metrics: [
      { value: "5", label: "Explicit chat states, including designed errors" },
      { value: "100%", label: "Failed requests recovered by retry or a clear message" },
      { value: "60fps", label: "Typing responsiveness on long conversations" },
    ],
    quote: {
      text: "Even when the AI service hiccups, users always know what happened and what to do next.",
      author: "Engineering Lead",
      role: "ElevaBe Digital Pvt. Ltd.",
    },
    prototypeLabel: "Chat with the sandbox assistant",
    galleryNotes: [
      "Conversation states designed up front: sending, streaming, retry",
      "Reusable chat components running on a production REST AI service",
    ],
  },
  {
    slug: "build-x-website-and-portfolio",
    title: "Build-X Website & Portfolio",
    monogram: "BX",
    subtitle: "Construction services site and personal portfolio",
    summary:
      "Two responsive builds sharing one design language — a construction-services marketing site and this portfolio, both in React.js with Tailwind CSS.",
    role: "Frontend Developer",
    roleGroup: "Frontend Developer",
    year: 2026,
    duration: "Independent build · Build-X & self-initiated",
    client: "Build-X Construction Services · Personal Portfolio",
    stack: ["React.js", "JavaScript", "HTML5/CSS3", "Tailwind CSS", "Vite", "Git/GitHub"],
    stackGroups: ["React.js", "Tailwind CSS", "JavaScript"],
    image: bx800,
    image2x: bx1600,
    tallImage: bxTall,
    accent: "#BC5A37",
    surface: "#E6DDCC",
    problemIntro:
      "Two very different briefs — a construction-services marketing site and a personal portfolio — needed to feel intentional on every device, without a design team or a heavyweight framework.",
    problemPoints: [
      "Construction content is image-heavy and section-driven, which easily turns into slow, cluttered pages on mobile.",
      "A portfolio has to present experience, skills and projects clearly without reading like a purchased template.",
      "Both needed consistent typography, spacing and accents despite starting with no shared code between them.",
    ],
    approachIntro:
      "I designed one shared visual language in React + Tailwind CSS, then composed two sites from it — a section-driven marketing site and this portfolio.",
    approachSteps: [
      {
        title: "Section-driven architecture",
        detail:
          "Build-X pages composed from hero, services, projects and contact sections that can be reordered without breaking layout or spacing rhythm.",
      },
      {
        title: "Shared design tokens in Tailwind",
        detail:
          "One type scale, spacing rhythm and accent palette reused by both sites, so every page feels deliberately part of the same brand.",
      },
      {
        title: "Mobile-first performance",
        detail:
          "Responsive images with explicit dimensions, lazy loading and lean markup keeping both sites fast on mid-range Android phones.",
      },
      {
        title: "Accessible interaction",
        detail:
          "Semantic landmarks, visible focus states, keyboard-friendly navigation and contrast-checked colour pairs throughout both builds.",
      },
    ],
    outcomeIntro:
      "Both sites shipped fully responsive and fast, and this portfolio now reuses the exact same component patterns every day.",
    metrics: [
      { value: "2", label: "Production sites from one shared design language" },
      { value: "100%", label: "Responsive layouts from 320px upward" },
      { value: "AA", label: "WCAG-conscious contrast, focus and semantics" },
    ],
    quote: {
      text: "The site finally explains our services the way we explain them in person — clear, quick and easy to scan.",
      author: "Build-X Team",
      role: "Construction Services",
    },
    prototypeLabel: "Preview the Build-X section builder",
    galleryNotes: [
      "Section-based pages that reorder without any layout risk",
      "Shared type scale and accent palette carried across both builds",
    ],
  },
];

export const roleFilters = ["All roles", "Frontend Developer", "Frontend Engineer"] as const;
export const stackFilters = ["All stacks", "React.js", "JavaScript", "REST APIs", "Tailwind CSS"] as const;
export const yearFilters = ["All years", "2026", "2025", "2024"] as const;

export const skillWaveTags = [
  "React.js",
  "TypeScript",
  "Next.js",
  "JavaScript",
  "Tailwind CSS",
  "Redux Toolkit",
  "REST APIs",
  "HTML5",
  "CSS3",
  "Bootstrap",
  "GraphQL",
  "WebSockets",
  "Jest",
  "Vite",
  "DSA",
  "Gen AI & Prompts",
];

export const skillsLedger = [
  {
    group: "Languages",
    code: "01",
    items: [
      { name: "JavaScript (ES6+)", note: "Modern syntax, async/await, modules, destructuring", level: "Daily driver" },
      { name: "TypeScript", note: "Typing props, API contracts and reusable component signatures", level: "Daily driver" },
      { name: "HTML5", note: "Semantic markup, landmarks, forms and document structure", level: "Daily driver" },
      { name: "CSS3", note: "Selectors, custom properties, transitions and layout primitives", level: "Daily driver" },
    ],
  },
  {
    group: "Frameworks & Libraries",
    code: "02",
    items: [
      { name: "React.js", note: "Function components, hooks, composition and reusable UI patterns", level: "Daily driver" },
      { name: "Next.js", note: "Routing, rendering strategies and production-ready page structure", level: "Production" },
      { name: "React Router", note: "Nested routes, protected routes and navigation state", level: "Production" },
      { name: "Redux Toolkit", note: "Slices, async thunks and predictable application state", level: "Production" },
      { name: "Context API", note: "Theme, auth and shared UI state without prop drilling", level: "Production" },
    ],
  },
  {
    group: "UI & Styling",
    code: "03",
    items: [
      { name: "Tailwind CSS", note: "Utility-first component styling and design-token consistency", level: "Daily driver" },
      { name: "Bootstrap", note: "Rapid prototyping and utility grid for legacy-compatible builds", level: "Applied" },
      { name: "Flexbox & Grid", note: "Complex responsive layout systems without fragile hacks", level: "Craft level" },
      { name: "Responsive & Mobile-First", note: "Breakpoint scales from 320px phones to large desktops", level: "Non-negotiable" },
      { name: "Accessibility", note: "Semantic HTML, focus management, contrast and ARIA where needed", level: "Non-negotiable" },
    ],
  },
  {
    group: "API & Web",
    code: "04",
    items: [
      { name: "REST APIs", note: "Integration, request/response mapping, pagination and caching", level: "Daily driver" },
      { name: "Fetch & Axios", note: "Interceptors, timeouts, cancellation and error normalisation", level: "Daily driver" },
      { name: "GraphQL", note: "Queries, fragments and typed client consumption", level: "Applied" },
      { name: "WebSockets", note: "Live updates, chat streaming and reconnect handling", level: "Applied" },
      { name: "JSON & CORS", note: "Payload shaping, credentials and cross-origin debugging", level: "Daily driver" },
    ],
  },
  {
    group: "Testing & Tools",
    code: "05",
    items: [
      { name: "Jest", note: "Unit tests for utilities, reducers and component logic", level: "Production" },
      { name: "React Testing Library", note: "Behaviour-focused component tests users actually feel", level: "Production" },
      { name: "Git & GitHub", note: "Branching, pull requests, reviews and release hygiene", level: "Daily driver" },
      { name: "Vite", note: "Fast dev server, bundle splitting and build optimisation", level: "Daily driver" },
      { name: "Chrome DevTools", note: "Device emulation, performance and cross-browser debugging", level: "Daily driver" },
      { name: "Postman", note: "API exploration, contract checks and endpoint verification", level: "Applied" },
    ],
  },
  {
    group: "CS Foundations & AI",
    code: "06",
    items: [
      { name: "Data Structures & Algorithms", note: "Arrays, maps, trees and complexity-aware UI logic", level: "Strong" },
      { name: "Object-Oriented Programming", note: "Encapsulation and reusable class design in JavaScript", level: "Strong" },
      { name: "Generative AI & Prompt Engineering", note: "Structured prompts, context design and evaluation of outputs", level: "Applied" },
      { name: "AI API Integration", note: "Chat and completion endpoints wired into product interfaces", level: "Applied" },
    ],
  },
];

export const timeline = [
  {
    period: "Mar 2026 — Present",
    role: "Frontend Engineer",
    org: "ElevaBe Digital Pvt. Ltd. · New Delhi, India",
    summary:
      "Building production-facing web interfaces and the reusable component layer that the team's features are composed from.",
    highlights: [
      "Developing responsive, production-facing web interfaces and reusable, modular UI components using JavaScript, TypeScript and React.js.",
      "Integrating REST APIs and dynamic data, implementing UI enhancements and optimizing interfaces for usability and performance across devices.",
      "Using browser developer tools for debugging and collaborating with designers and developers throughout feature development.",
    ],
    tags: ["React.js", "TypeScript", "REST APIs", "Performance"],
  },
  {
    period: "May 2023 — Mar 2026",
    role: "Frontend Developer",
    org: "SSK BYTES Pvt. Ltd. · Noida, India",
    summary:
      "Shipped client-facing websites and internal interfaces, carrying projects from markup through API integration and release.",
    highlights: [
      "Built responsive, interactive web interfaces and reusable UI components using HTML5, CSS3, JavaScript and React.js.",
      "Integrated REST APIs, managed React state, and improved UI consistency, responsiveness and cross-browser compatibility.",
      "Handled debugging and browser-compatibility work on a large-scale client website in production.",
    ],
    tags: ["React.js", "JavaScript", "HTML5", "CSS3"],
  },
  {
    period: "Jun 2024 — May 2025",
    role: "Frontend Engineer Intern",
    org: "Yaitken Software Solutions Pvt. Ltd. · India",
    summary:
      "Started on real production code early — supporting senior developers on websites, React components and release debugging.",
    highlights: [
      "Assisted in developing responsive websites and React-based UI components, supporting API integration and dynamic data handling.",
      "Worked on frontend debugging, browser compatibility testing and version control (Git) alongside senior developers.",
      "Learned code-review discipline and the difference between working code and maintainable code.",
    ],
    tags: ["React.js", "Responsive UI", "Debugging", "Git"],
  },
  {
    period: "2021 — 2025",
    role: "B.Tech Foundations & First Builds",
    org: "Datta Meghe Institute of Higher Education and Research",
    summary:
      "Computer Science fundamentals, data structures and object-oriented programming — plus the first websites and interfaces I ever shipped.",
    highlights: [
      "Studied Data Structures & Algorithms and OOP, which still shape how I structure components and state.",
      "Built the first responsive websites and React interfaces that turned coursework into a career direction.",
      "Earned an Innovation Excellence Award at Patent Fest 2023 for an early product idea.",
    ],
    tags: ["DSA", "OOP", "HTML/CSS", "JavaScript"],
  },
];

export const education = {
  degree: "Bachelor of Technology (B.Tech)",
  school: "Datta Meghe Institute of Higher Education and Research",
  period: "2021 — 2025",
  detail:
    "Four years of Computer Science covering data structures & algorithms, object-oriented programming, DBMS, operating systems and web technologies — alongside the freelance and internship work that turned into a full-time frontend career.",
  marks: [
    { label: "Senior Secondary (CBSE)", value: "61.4%" },
    { label: "Secondary (BSEE)", value: "62%" },
  ],
  coursework: ["Data Structures & Algorithms", "Object-Oriented Programming", "DBMS", "Operating Systems", "Web Technologies"],
};

export const certifications = [
  {
    title: "Prompt Engineering for ChatGPT",
    issuer: "Vanderbilt University",
    year: "2025",
    id: "CERT-VANDERBILT-PE-2025",
    skills: ["Prompt Design", "ChatGPT Workflows", "AI API Integration", "Output Evaluation"],
    summary:
      "Coursework covering prompt pattern design, structured reasoning prompts and applying ChatGPT reliably inside real product interfaces.",
  },
  {
    title: "Innovation Excellence Award",
    issuer: "Patent Fest 2023 · Priyadarshini College of Engineering, Nagpur",
    year: "2023",
    id: "AWARD-PATENTFEST-2023",
    skills: ["Product Thinking", "Innovation", "Presentation", "Prototyping"],
    summary:
      "Recognised for an innovative technical solution presented at Patent Fest 2023, competing against entries from engineering colleges across the region.",
  },
  {
    title: "Impact Award",
    issuer: "Wiltzend Startup Expo Summit 2024",
    year: "2024",
    id: "AWARD-WILTZEND-2024",
    skills: ["Startup Building", "Demonstration", "User Focus", "Delivery"],
    summary:
      "Awarded for measurable impact demonstrated at the Wiltzend Startup Expo Summit 2024, where the built product was evaluated for real-world usefulness.",
  },
];

export const socials = [
  { label: "LinkedIn", handle: "in/aashishmandal", href: "https://www.linkedin.com/in/aashishmandal", short: "IN" },
  { label: "GitHub", handle: "@aashishmandal", href: "https://github.com/aashishmandal", short: "GH" },
  { label: "X / Twitter", handle: "@aashishmandal", href: "https://x.com/aashishmandal", short: "X" },
  { label: "Portfolio", handle: "aashishmandal.dev", href: "#/", short: "PF" },
];

export const contactEmail = "aashishmandal3316@gmail.com";

export const services = [
  {
    num: "I.",
    title: "Reusable UI, built properly",
    body: "Typed, props-driven React components and a shared responsive layout system — so the tenth page ships as cleanly as the first one did.",
    tags: ["React.js", "TypeScript", "Component library", "Responsive"],
  },
  {
    num: "II.",
    title: "APIs wired into calm state",
    body: "REST integration with real loading, empty and error states. Redux Toolkit or Context API where it helps — never where it hurts.",
    tags: ["REST APIs", "Redux Toolkit", "Fetch/Axios", "WebSockets"],
  },
  {
    num: "III.",
    title: "Fast on every device",
    body: "Mobile-first layouts from 320px up, cross-browser debugging in Chrome DevTools, and tests that keep regressions out of production.",
    tags: ["Performance", "Cross-browser", "Jest", "React Testing Library"],
  },
];
