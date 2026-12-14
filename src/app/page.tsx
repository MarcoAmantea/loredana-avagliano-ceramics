"use client";

import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { Photo, WorkCard } from "@/components/Gallery";
import { Cover, StudioFilm } from "@/components/Film";

function Vessel() {
  return <svg className="vessel" viewBox="0 0 120 102" fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="1.5" aria-hidden="true">
    <path pathLength="1" d="M5 89C22 83 65 93 78 87 101 75 107 52 88 37 74 26 69 22 78 13 83 7 47 7 42 13 38 18 80 14 78 10 76 8 50 6 42 12 38 17 58 22 31 39 12 51 24 77 41 86 55 95 92 81 115 88"/>
    <path pathLength="1" d="M30 46C52 29 66 40 77 28M30 51C50 35 73 46 83 33M30 57C49 40 73 53 89 39M31 63C50 48 73 60 91 45"/>
  </svg>;
}

export default function Home() {
  const {content:c} = useLanguage();
  return <main className="home" id="main">
    <Cover/>
    <section className="voice wrap" aria-label={c.editorial.statement}>
      <Vessel/>
      <blockquote>{c.home.statement}<br/><em>{c.home.emphasis}</em></blockquote>
      <Link href="/about/" className="text-link">{c.editorial.story}<ArrowUpRight/></Link>
    </section>
    <section className="selection wrap" id="opere">
      <div className="section-line"><h2>{c.editorial.selected}</h2><Link className="text-link" href="/opere/">{c.editorial.back}<ArrowRight /></Link></div>
      <div className="selected-grid">{c.featuredSlugs.map(slug =>
        <WorkCard key={slug} work={c.works.find(w => w.slug === slug)!} />)}</div>
      <p className="preview-note">{c.editorial.draft}</p>
    </section>
    <section className="atelier">
      <StudioFilm/>
      <div className="atelier-copy">
        <p className="eyebrow">{c.artist.studio} &nbsp; / &nbsp; {c.shortLocation}</p>
        <h2>{c.editorial.studio}</h2>
        <p className="body-copy">{c.process.intro}</p>
        <Link className="text-link" href="/about/#processo">{c.editorial.viewStudio}<ArrowRight /></Link>
      </div>
    </section>
    <section className="stories wrap">
      <div className="section-line"><h2>{c.nav.projects}</h2></div>
      <div className="story-grid">{c.projects.map((p,i)=>
        <Link className="story" key={p.slug} href={"/progetti/#"+p.slug}>
          <Photo item={p.image} sizes="(max-width:720px) 90vw, 45vw"/>
          <div className="story-label"><p className="eyebrow">0{i+1} &nbsp; / &nbsp; {p.subtitle}</p>
            <h3>{p.title}</h3>
            <span className="text-link">{c.editorial.discover}<ArrowUpRight/></span>
          </div>
        </Link>)}
      </div>
    </section>
  </main>;
}
