"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Expand, X, ZoomIn, ZoomOut } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { Photo, Credit } from "./Gallery";

export function WorkView({ slug }: { slug: string }) {
  const { content: c } = useLanguage();
  const index = c.works.findIndex(w => w.slug === slug);
  const work = c.works[index];
  const series = c.series.find(s => s.id === work.series)!;
  const previous = c.works[(index + c.works.length - 1) % c.works.length];
  const next = c.works[(index + 1) % c.works.length];
  const dialog = useRef<HTMLDialogElement>(null);
  const [zoom, setZoom] = useState(false);
  return <main className="page wrap work-page" id="main">
    <div className="work-nav"><Link href="/opere/" className="text-link"><ArrowLeft />{c.editorial.back}</Link>
      <span>{String(index + 1).padStart(2, "0")} &nbsp; / &nbsp; {String(c.works.length).padStart(2, "0")}</span></div>
    <article className="work-layout">
      <figure><button type="button" className="detail-image" onClick={() => dialog.current?.showModal()} aria-label={c.editorial.viewPhoto}>
        <Photo hero item={work.image} contain sizes="(max-width: 800px) 92vw, 48vw" />
        <span className="open-photo"><Expand size={18} /></span></button>
        <figcaption><Credit item={work.image} /></figcaption>
      </figure>
      <div className="work-info"><Link className="eyebrow" href={"/opere/?serie=" + series.id}>{series.title}</Link><h1>{work.title}</h1>
        {work.status === "example" && <p className="example">{c.ui.example}</p>}
        <p className="body-copy">{work.description}</p>
        <dl>{[[c.ui.year, work.year], [c.editorial.dimensions, work.dimensions], [c.ui.materials, work.materials]].map(([label, value]) =>
          value ? <div key={label}><dt>{label}</dt><dd>{value}</dd></div> : null)}</dl>
        <Link className="text-link" href={"/contatti/?opera=" + work.slug}>{c.editorial.more}<ArrowUpRight /></Link>
      </div>
    </article>
    <nav className="work-nav paging">
      <Link href={"/opere/" + previous.slug + "/"}><ArrowLeft /><span><small>{c.editorial.prevWork}</small>{previous.title}</span></Link>
      <Link href={"/opere/" + next.slug + "/"}><span><small>{c.editorial.nextWork}</small>{next.title}</span><ArrowRight /></Link>
    </nav>
    <dialog ref={dialog} className="viewer" onClose={() => setZoom(false)} aria-label={work.title}>
      <button className="icon-button" autoFocus aria-label={c.editorial.dismiss} onClick={() => dialog.current?.close()}><X /></button>
      <div className="pan">
        <button className={zoom ? "zoom active" : "zoom"} aria-label={zoom ? c.editorial.reduce : c.editorial.enlarge} onClick={e => {
            const panel = e.currentTarget.parentElement!;
            const box = e.currentTarget.getBoundingClientRect();
            const x = e.detail ? (e.clientX - box.left) / box.width : .5;
            const y = e.detail ? (e.clientY - box.top) / box.height : .5;
            setZoom(!zoom);
            if (!zoom) requestAnimationFrame(() => panel.scrollTo({
              left: panel.scrollWidth * x - panel.clientWidth / 2,
              top: panel.scrollHeight * y - panel.clientHeight / 2
            }));
          }}>
          <img alt={work.image.alt} src={work.image.src}/>{zoom ? <ZoomOut/> : <ZoomIn/>}
        </button>
      </div>
      <p>{work.title} · {work.image.credit}</p>
    </dialog>
  </main>;
}

