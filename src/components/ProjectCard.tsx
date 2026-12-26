import { ArrowUpRight, Play } from "lucide-react";
import type { Project } from "../data/portfolio";
import { AppLink } from "./ui";

export function ProjectCard({
  project,
  index,
  onPreview,
  sizes = "(max-width: 768px) 92vw, (max-width: 1200px) 46vw, 30vw",
  eager = false,
  compact = false,
}: {
  project: Project;
  index: number;
  onPreview?: (slug: string) => void;
  sizes?: string;
  eager?: boolean;
  compact?: boolean;
}) {
  const num = String(index + 1).padStart(2, "0");

  return (
    <article className="group flex h-full flex-col rounded-2xl border-[1.5px] border-ink bg-cream p-3 transition-all duration-500 ease-out hover:-translate-y-1.5 hover:shadow-[10px_10px_0_var(--ink)] hard-shadow-sm sm:p-4">
      {/* Framed showcase plate */}
      <div className="relative overflow-hidden rounded-xl border-[1.5px] border-ink bg-paper">
        <div className="flex items-center justify-between border-b border-ink/20 bg-paper px-3 py-2 font-mono-label text-[9px] text-ink/70">
          <span className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-maroon" />
            <span className="h-2 w-2 rounded-full bg-ochre" />
            <span className="h-2 w-2 rounded-full bg-forest" />
          </span>
          <span>Case {num} · {project.year}</span>
        </div>

        <AppLink to={`/work/${project.slug}`} className="block aspect-[4/3] overflow-hidden" tabIndex={-1} aria-hidden="true">
          <img
            src={project.image}
            srcSet={`${project.image} 800w, ${project.image2x} 1600w`}
            sizes={sizes}
            width={800}
            height={600}
            loading={eager ? "eager" : "lazy"}
            decoding="async"
            alt={`${project.title} showcase visual`}
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.045]"
          />
        </AppLink>

        <span className="pointer-events-none absolute left-3 top-10 rounded-md border border-ink bg-maroon px-2 py-0.5 font-mono text-[10px] font-semibold text-cream">
          {num}
        </span>
      </div>

      {/* Caption arrives last on reveal; crisp meta here */}
      <div className={`caption-late flex flex-1 flex-col ${compact ? "pt-4" : "pt-5"} pb-2 px-1`}>
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-ink/65">
          <span className="font-mono-label text-[10px] text-forest">{project.role}</span>
          <span className="font-mono text-[11px]">{project.year}</span>
        </div>

        <h3 className={`mt-2 font-serif-display font-semibold leading-tight text-ink ${compact ? "text-2xl" : "text-[1.7rem] sm:text-3xl"}`}>
          <AppLink to={`/work/${project.slug}`} className="transition-colors group-hover:text-maroon">
            {project.title}
          </AppLink>
        </h3>

        {!compact && (
          <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-ink/75">
            {project.summary}
          </p>
        )}

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.stack.slice(0, compact ? 3 : 4).map((tech) => (
            <span key={tech} className="rounded-full border border-ink/20 bg-paper px-2.5 py-1 font-mono text-[10px] text-ink/80">
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-auto flex flex-wrap items-center gap-2 pt-5">
          <AppLink
            to={`/work/${project.slug}`}
            className="inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-ink bg-ink px-4 py-2 text-xs font-semibold text-cream transition-colors hover:bg-maroon"
          >
            Read case study <ArrowUpRight className="h-3.5 w-3.5" />
          </AppLink>
          {onPreview && (
            <button
              type="button"
              onClick={() => onPreview(project.slug)}
              className="inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-forest/60 bg-paper px-3.5 py-2 text-xs font-semibold text-forest transition-colors hover:bg-forest hover:text-cream"
            >
              <Play className="h-3 w-3 fill-current" /> Prototype
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
