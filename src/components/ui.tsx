import React, { useId } from "react";
import { useInView } from "../hooks/useMotion";

export function toHash(to: string): string {
  if (to.startsWith("#")) return to;
  if (to.startsWith("http") || to.startsWith("mailto:") || to.startsWith("tel:")) return to;
  const clean = to === "/" ? "/" : to.startsWith("/") ? to : "/" + to;
  return `#${clean}`;
}

interface AppLinkProps extends Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href"> {
  to: string;
  children: React.ReactNode;
}

export function AppLink({ to, children, onClick, ...rest }: AppLinkProps) {
  const isExternal = to.startsWith("http") || to.startsWith("mailto:") || to.startsWith("tel:");
  return (
    <a
      href={isExternal ? to : toHash(to)}
      target={to.startsWith("http") ? "_blank" : undefined}
      rel={to.startsWith("http") ? "noreferrer" : undefined}
      onClick={(e) => {
        onClick?.(e);
      }}
      {...rest}
    >
      {children}
    </a>
  );
}

type ButtonVariant = "primary" | "maroon" | "outline" | "outline-light";

const variantClass: Record<ButtonVariant, string> = {
  primary: "btn-primary",
  maroon: "btn-maroon",
  outline: "btn-outline",
  "outline-light": "btn-outline-light",
};

export function PillLink({
  to,
  children,
  variant = "primary",
  className = "",
  size = "md",
  onClick,
  ariaLabel,
}: {
  to: string;
  children: React.ReactNode;
  variant?: ButtonVariant;
  className?: string;
  size?: "sm" | "md" | "lg";
  onClick?: () => void;
  ariaLabel?: string;
}) {
  const sizing =
    size === "lg"
      ? "px-7 py-4 text-base sm:text-lg"
      : size === "sm"
        ? "px-4 py-2.5 text-xs sm:text-sm"
        : "px-5 py-3 text-sm sm:px-6 sm:py-3.5 sm:text-base";
  return (
    <AppLink to={to} onClick={onClick} aria-label={ariaLabel} className={`btn-pill ${variantClass[variant]} ${sizing} ${className}`}>
      <span className="btn-fill" aria-hidden="true" />
      <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
    </AppLink>
  );
}

export function PillButton({
  children,
  variant = "primary",
  className = "",
  size = "md",
  onClick,
  type = "button",
  disabled = false,
  ariaLabel,
}: {
  children: React.ReactNode;
  variant?: ButtonVariant;
  className?: string;
  size?: "sm" | "md" | "lg";
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  ariaLabel?: string;
}) {
  const sizing =
    size === "lg"
      ? "px-7 py-4 text-base sm:text-lg"
      : size === "sm"
        ? "px-4 py-2.5 text-xs sm:text-sm"
        : "px-5 py-3 text-sm sm:px-6 sm:py-3.5 sm:text-base";
  return (
    <button
      type={type}
      disabled={disabled}
      aria-label={ariaLabel}
      onClick={onClick}
      className={`btn-pill ${variantClass[variant]} ${sizing} ${disabled ? "opacity-45 cursor-not-allowed" : ""} ${className}`}
    >
      <span className="btn-fill" aria-hidden="true" />
      <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
    </button>
  );
}

export function RollingLabel({ text }: { text: string }) {
  return (
    <span className="roll-box">
      <span className="roll-a">{text}</span>
      <span className="roll-b" aria-hidden="true">
        {text}
      </span>
    </span>
  );
}

export function SectionTag({
  label,
  dark = false,
  number,
  className = "",
}: {
  label: string;
  dark?: boolean;
  number?: string;
  className?: string;
}) {
  return (
    <div className={`font-mono-label inline-flex items-center gap-2.5 text-[11px] sm:text-xs ${dark ? "text-paper/85" : "text-ink/80"} ${className}`}>
      <span className={`inline-block h-2.5 w-2.5 rounded-full ${dark ? "bg-ochre" : "bg-maroon"}`} aria-hidden="true" />
      {number && <span className={dark ? "text-ochre" : "text-maroon"}>{number}</span>}
      <span>{label}</span>
    </div>
  );
}

export function BookplateSeal({
  className = "",
  color = "#6D2628",
  label = "AM",
}: {
  className?: string;
  color?: string;
  label?: string;
}) {
  const rawId = useId();
  const arcId = `seal-arc-${rawId.replace(/[^a-zA-Z0-9]/g, "")}`;
  return (
    <svg viewBox="0 0 120 120" className={`select-none ${className}`} aria-hidden="true">
      <circle cx="60" cy="60" r="56" fill="none" stroke={color} strokeWidth="2" />
      <circle cx="60" cy="60" r="48" fill="none" stroke={color} strokeWidth="1" strokeDasharray="3 3" />
      <defs>
        <path id={arcId} d="M 60, 60 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0" />
      </defs>
      <text fill={color} fontSize="9.2" fontFamily="IBM Plex Mono, monospace" fontWeight="600" letterSpacing="2.1">
        <textPath href={`#${arcId}`} startOffset="2%">
          FRONTEND DEVELOPER · REACT ·
        </textPath>
      </text>
      <text
        x="60"
        y="71"
        textAnchor="middle"
        fill={color}
        fontFamily="Fraunces, Georgia, serif"
        fontWeight="700"
        fontSize="30"
      >
        {label.slice(0, 2)}
      </text>
    </svg>
  );
}

export function Reveal({
  children,
  className = "",
  delay = 0,
  startRot,
  endRot,
  threshold = 0.15,
  as: Tag = "div",
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  startRot?: number;
  endRot?: number;
  threshold?: number;
  as?: "div" | "article" | "li" | "section";
}) {
  const { ref, inView } = useInView<HTMLDivElement>({ threshold });
  const style = {
    "--delay": `${delay}ms`,
    ...(startRot !== undefined ? { "--start-rot": `${startRot}deg` } : {}),
    ...(endRot !== undefined ? { "--end-rot": `${endRot}deg` } : {}),
  } as React.CSSProperties;

  const Comp = Tag as React.ElementType;
  return (
    <Comp
      ref={ref}
      style={style}
      className={`${startRot !== undefined ? "settle-item" : ""} ${inView ? "is-inview" : ""} ${className}`}
    >
      {children}
    </Comp>
  );
}

export interface WordSegment {
  text: string;
  className?: string;
}

export function MaskedWords({
  segments,
  className = "",
  baseDelay = 0,
  step = 58,
  immediate = false,
}: {
  segments: WordSegment[];
  className?: string;
  baseDelay?: number;
  step?: number;
  immediate?: boolean;
}) {
  const { ref, inView } = useInView<HTMLDivElement>({ threshold: 0.2 });
  const active = immediate ? true : inView;
  return (
    <div ref={ref} className={`${active ? "is-inview" : ""} ${className}`} aria-label={segments.map((s) => s.text).join(" ")}>
      {segments.map((seg, i) => (
        <React.Fragment key={`${seg.text}-${i}`}>
          <span className={`word-mask ${seg.className ?? ""}`} aria-hidden="true">
            <span
              className="word-rise"
              style={{ "--d": `${baseDelay + i * step}ms` } as React.CSSProperties}
            >
              {seg.text}
            </span>
          </span>
          {i < segments.length - 1 ? " " : null}
        </React.Fragment>
      ))}
    </div>
  );
}
