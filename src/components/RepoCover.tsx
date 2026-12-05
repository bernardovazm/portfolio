"use client";

import { useCallback, useState } from "react";
import { languageColor } from "@/lib/languages";

type Status = "loading" | "loaded" | "error";

/**
 * GitHub's generated preview layered over a placeholder built from the repo name and language
 * color. The placeholder shows while loading and stays when the image fails; alt="" keeps
 * browsers from drawing a broken-image icon even before hydration (the card title already
 * names the repo).
 */
export default function RepoCover({
  src,
  name,
  language,
}: {
  readonly src: string;
  readonly name: string;
  readonly language: string | null;
}) {
  const [status, setStatus] = useState<Status>("loading");
  const color = languageColor(language);

  // Handles images that settled before hydration, when onLoad/onError have already fired.
  const ref = useCallback((img: HTMLImageElement | null) => {
    if (img?.complete) setStatus(img.naturalWidth > 0 ? "loaded" : "error");
  }, []);

  return (
    <div className="relative aspect-[2/1] overflow-hidden border-b border-zinc-800 bg-zinc-900">
      <div
        aria-hidden="true"
        className={`absolute inset-0 flex flex-col items-center justify-center gap-3 px-6 transition-opacity duration-500 ${status === "loaded" ? "opacity-0" : ""}`}
        style={{
          backgroundImage: `radial-gradient(120% 120% at 0% 0%, ${color}38, transparent 55%), radial-gradient(circle at 1px 1px, rgb(255 255 255 / 0.07) 1px, transparent 0)`,
          backgroundSize: "auto, 16px 16px",
        }}
      >
        <span className="max-w-full text-center text-xl font-bold tracking-tight [overflow-wrap:anywhere] text-zinc-100">{name}</span>
        <span className="h-1 w-10 rounded-full" style={{ backgroundColor: color }} />
      </div>
      {status !== "error" && (
        // eslint-disable-next-line @next/next/no-img-element -- static export has no image optimizer; the remote PNG is served as-is.
        <img
          ref={ref}
          src={src}
          alt=""
          width={1200}
          height={600}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          onLoad={() => setStatus("loaded")}
          onError={() => setStatus("error")}
          className={`absolute inset-0 size-full object-cover transition-[opacity,scale] duration-500 group-hover:scale-[1.05] ${status === "loaded" ? "opacity-100" : "opacity-0"}`}
        />
      )}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-linear-to-t from-zinc-900/60 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />
    </div>
  );
}
