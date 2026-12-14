"use client";

import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { Photo, Credit, ProcessPhotos } from "@/components/Gallery";
import { ArrowRight } from "lucide-react";

export default function About() {
  const { content: c } = useLanguage();
  const introImage = c.process.images[c.process.images.length - 1];
  return <main id="main">
    <div className="wrap about-page"><div className="bio-grid">
      <div><p className="eyebrow">{c.editorial.about}</p><h1 className="bio-title">{c.artist.name}</h1>
        {c.bio.paragraphs.map(line => <p key={line} className="body-copy">{line}</p>)}
      </div>
      <figure><Photo hero item={introImage} sizes="(max-width: 800px) 90vw, 40vw" /><figcaption><Credit item={introImage} /></figcaption></figure>
    </div>
    <section className="awards"><h2>{c.editorial.awards}</h2><ol>{c.bio.awards.map(award =>
      <li key={award.year}><span className="award-year">{award.year}</span><div><h3>{award.title}</h3><p>{award.event}</p>
        {award.workSlug && <Link className="award-work" href={`/opere/${award.workSlug}/`}>{award.work}</Link>}{award.work && !award.workSlug && <p><em>{award.work}</em></p>}</div></li>)}</ol>
    </section>
    <section id="processo" className="about-process"><div className="studio-intro">
      <div><p className="eyebrow">{c.nav.process}</p><h2>{c.artist.studio}</h2></div><p className="body-copy">{c.process.intro}</p>
    </div><ProcessPhotos complete /></section></div><div className="wrap about-contact"><Link className="text-link" href="/contatti/">{c.editorial.write}<ArrowRight /></Link></div>
  </main>;
}

