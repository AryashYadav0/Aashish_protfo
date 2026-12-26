import { useCallback, useEffect, useState } from "react";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { LivePreviewModal } from "./components/LivePreview";
import { projects } from "./data/portfolio";
import { usePortrait } from "./hooks/usePortrait";
import { useRouter } from "./hooks/useRouter";
import { Home } from "./pages/Home";
import { About } from "./pages/About";
import { Work } from "./pages/Work";
import { ProjectDetail } from "./pages/ProjectDetail";
import { Contact } from "./pages/Contact";

const BASE_TITLE = "Aashish Mandal — Frontend Developer · Code. Build. Innovate. Grow.";

export function App() {
  const { route } = useRouter();
  const portrait = usePortrait();
  const [previewSlug, setPreviewSlug] = useState<string | null>(null);

  const openPreview = useCallback((slug: string) => setPreviewSlug(slug), []);
  const closePreview = useCallback(() => setPreviewSlug(null), []);

  useEffect(() => {
    setPreviewSlug(null);
    switch (route.name) {
      case "home":
        document.title = BASE_TITLE;
        break;
      case "about":
        document.title = "About Aashish Mandal — Frontend Developer";
        break;
      case "work":
        document.title = "Things I’ve Shipped — Work by Aashish Mandal";
        break;
      case "contact":
        document.title = "Contact Aashish Mandal — Let’s Build Something";
        break;
      case "project": {
        const p = projects.find((item) => item.slug === route.slug);
        document.title = p ? `${p.title} — Case Study · Aashish Mandal` : "Case Study Not Found — Aashish Mandal";
        break;
      }
    }
  }, [route]);

  return (
    <div className="min-h-screen bg-paper text-ink">
      <button
        type="button"
        onClick={() => {
          const main = document.getElementById("main-content");
          main?.focus();
          main?.scrollIntoView();
        }}
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:border-2 focus:border-ink focus:bg-maroon focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-cream"
      >
        Skip to main content
      </button>

      <Navbar route={route} />

      <main id="main-content" tabIndex={-1} className="outline-none">
        <div key={route.key} className="page-enter">
          {route.name === "home" && <Home onPreview={openPreview} portraitSrc={portrait.src} />}
          {route.name === "about" && <About portrait={portrait} />}
          {route.name === "work" && <Work onPreview={openPreview} />}
          {route.name === "project" && <ProjectDetail slug={route.slug} onPreview={openPreview} />}
          {route.name === "contact" && <Contact portraitSrc={portrait.src} />}
        </div>
      </main>

      <Footer />
      <LivePreviewModal slug={previewSlug} onClose={closePreview} />
    </div>
  );
}

export default App;
