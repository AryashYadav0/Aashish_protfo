import { useState } from "react";
import { ImagePlus } from "lucide-react";
import type { PortraitState } from "../hooks/usePortrait";

export const portraitAlt = "Aashish Mandal wearing his delegate badge outside Exhibition Hall H2, New Delhi.";

export function OriginalPortrait({ src, eager = false }: { src: string; eager?: boolean }) {
  return (
    <figure className="mx-auto w-full max-w-[440px] rounded-2xl border-[1.5px] border-ink bg-cream p-3.5 hard-shadow sm:p-5">
      <img
        src={src}
        alt={portraitAlt}
        width={3024}
        height={4032}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        className="block h-auto w-full object-contain"
      />
      <figcaption className="px-1 pt-4">
        <p className="font-serif-display text-xl italic text-ink">Outside Exhibition Hall H2</p>
        <p className="mt-1 font-mono-label text-[10px] text-maroon">Bharat Mandapam, New Delhi</p>
      </figcaption>
    </figure>
  );
}

export function OriginalPhotoPicker({ portrait }: { portrait: PortraitState }) {
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState("");
  if (portrait.published) return null;

  return (
    <div className="mt-6">
      <label className="relative inline-flex cursor-pointer items-center gap-2 rounded-full border border-ink/30 bg-cream px-4 py-2.5 text-sm font-medium text-ink hover:border-maroon focus-within:outline-2 focus-within:outline-maroon">
        <ImagePlus size={16} aria-hidden="true" />
        <span>{busy ? "Opening photo..." : "Choose original photo"}</span>
        <input
          type="file"
          accept="image/jpeg,image/png,image/webp"
          disabled={busy}
          aria-label="Choose original photo"
          className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
          onChange={async (event) => {
            const file = event.currentTarget.files?.[0];
            event.currentTarget.value = "";
            if (!file) return;
            setBusy(true);
            setNotice("");
            try {
              const saved = await portrait.selectOriginal(file);
              setNotice(saved ? "Original photo saved for this browser." : "Preview available for this visit only.");
            } catch (error) {
              setNotice(error instanceof Error ? error.message : "The photo could not be opened.");
            } finally {
              setBusy(false);
            }
          }}
        />
      </label>
      <p role="status" className="mt-2 text-xs leading-relaxed text-ink/65">
        {notice || "Local preview only. Choose your original Hall H2 photograph."}
      </p>
    </div>
  );
}