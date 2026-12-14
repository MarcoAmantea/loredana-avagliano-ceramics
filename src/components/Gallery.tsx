"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useState } from "react";
import type { Photograph, Work } from "@/data/siteContent";
import { useLanguage } from "@/context/LanguageContext";

export function Photo({ item, sizes = "100vw", hero = false, contain = false }: {
  item: Photograph; sizes?: string; hero?: boolean; contain?: boolean;
}) {
  const { content } = useLanguage();
  const [failed, setFailed] = useState<string | null>(null);
  const width = 1800;
  const srcSet = item.src.endsWith(".webp") && !item.src.includes("/opere/")
    ? [640, 1200, width].map(w => (w === width ? item.src : item.src.replace(".webp", "-" + w + ".webp")) + " " + w + "w").join(", ")
    : undefined;
  return <div className={`photo${contain ? " contain" : ""}`}>
    {failed === item.src ? <span className="image-fallback">{content.editorial.missingImage}</span> :
      <img src={item.src} srcSet={srcSet} sizes={sizes} alt={item.alt} loading={hero ? "eager" : "lazy"}
        fetchPriority={hero ? "high" : "auto"} decoding="async" onError={() => setFailed(item.src)} />}
  </div>;
}

export function Credit({ item }: { item: Photograph }) {
  const { content } = useLanguage();
  return <span className="credit">{item.illustrative && <>{content.ui.imageNote} · </>}
    {item.sourceUrl ? <a href={item.sourceUrl} target="_blank" rel="noreferrer">{item.credit}</a> : item.credit}
  </span>;
}

export function WorkCard({ work }: { work: Work }) {
  const { content: c } = useLanguage();
  const series = c.series.find(s => s.id === work.series)!;
  return <Link className="work-card" href={`/opere/${work.slug}/`}
    onPointerMove={event => {
      if(event.pointerType !== "mouse") return;
      const card = event.currentTarget;
      const bounds = card.getBoundingClientRect();
      card.style.setProperty("--x", (event.clientX - bounds.left) + "px");
      card.style.setProperty("--y", (event.clientY - bounds.top) + "px");
    }}>
    <span className="lens" aria-hidden="true"><ArrowUpRight /></span>
    <Photo item={work.image} sizes="(max-width: 700px) 90vw, 32vw" />
    <div className="work-title"><h3>{work.title}</h3><ArrowUpRight size={21} strokeWidth={1.3} /></div>
    <p>{series.title}{work.year && <> · {work.year}</>}{work.status === "example" && <> · {c.ui.example}</>}</p>
  </Link>;
}

export function ProcessPhotos({ complete = false }: { complete?: boolean }) {
  const { content: c } = useLanguage();
  return <div className="process-grid">{c.process.images.slice(0, complete ? 3 : 2).map(item =>
    <figure key={item.intendedPath}><Photo item={item} sizes="(max-width: 650px) 90vw, 40vw" />
      <figcaption className="photo-caption"><span>{item.alt}</span><Credit item={item} /></figcaption>
    </figure>)}</div>;
}


