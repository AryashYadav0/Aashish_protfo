import { useEffect, useRef } from "react";
import { ExternalLink, X } from "lucide-react";
import { projects } from "../data/portfolio";
import { AppLink } from "./ui";
import { AIChatDemo, BuildXDemo, ClientSiteDemo } from "./prototypes";

export function LivePreviewModal({
  slug,
  onClose,
}: {
  slug: string | null;
  onClose: () => void;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const project = projects.find((p) => p.slug === slug) ?? null;

  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-[80] flex items-center justify-center bg-ink/75 p-2 sm:p-5 lg:p-8"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="live-preview-title"
    >
      <div className="flex max-h-[94svh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border-2 border-ink bg-paper shadow-[10px_10px_0_#6D2628]">
        <div className="flex shrink-0 items-center justify-between gap-3 border-b-2 border-ink bg-cream px-4 py-3 sm:px-6 sm:py-4">
          <div className="flex min-w-0 items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border-[1.5px] border-ink bg-maroon font-serif-display text-base font-bold text-cream">
              {project.monogram}
            </span>
            <div className="min-w-0">
              <h2 id="live-preview-title" className="truncate font-serif-display text-xl font-semibold text-ink sm:text-2xl">
                {project.title}
              </h2>
              <p className="truncate text-xs text-ink/70">{project.prototypeLabel}</p>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <AppLink
              to={`/work/${project.slug}`}
              onClick={onClose}
              className="hidden items-center gap-1.5 rounded-full border border-ink/30 px-3.5 py-2 text-xs font-semibold text-ink hover:border-maroon hover:text-maroon md:inline-flex"
            >
              Full case study <ExternalLink className="h-3.5 w-3.5" />
            </AppLink>
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label="Close prototype preview"
              className="flex h-10 w-10 items-center justify-center rounded-full border-[1.5px] border-ink bg-paper text-ink transition-colors hover:bg-maroon hover:text-cream"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="overflow-y-auto p-3 sm:p-6">
          {project.slug === "large-scale-client-website" && <ClientSiteDemo />}
          {project.slug === "ai-powered-chat-application" && <AIChatDemo />}
          {project.slug === "build-x-website-and-portfolio" && <BuildXDemo />}
        </div>
      </div>
    </div>
  );
}
